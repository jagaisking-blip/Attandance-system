<?php
require_once '../includes/auth_check.php';
checkAuth('admin');

require_once '../config/db.php';

$page_title = 'Manage Students';

// Handle AJAX requests
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action'])) {
    header('Content-Type: application/json');
    
    $database = new Database();
    $db = $database->getConnection();
    
    switch ($_POST['action']) {
        case 'get_students':
            try {
                $query = "SELECT s.*, c.name as class_name, d.name as department_name, u.username 
                         FROM students s 
                         LEFT JOIN classes c ON s.class_id = c.id 
                         LEFT JOIN departments d ON c.department_id = d.id
                         LEFT JOIN users u ON s.user_id = u.id
                         ORDER BY s.created_at DESC";
                $stmt = $db->prepare($query);
                $stmt->execute();
                $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
                
                echo json_encode(['success' => true, 'data' => $students]);
            } catch (Exception $e) {
                echo json_encode(['success' => false, 'message' => 'Error fetching students']);
            }
            break;
            
        case 'add_student':
            try {
                $db->beginTransaction();
                
                // Create user account
                $username = $_POST['student_id'];
                $password = password_hash('password', PASSWORD_DEFAULT);
                
                $user_query = "INSERT INTO users (username, password, role) VALUES (?, ?, 'student')";
                $user_stmt = $db->prepare($user_query);
                $user_stmt->execute([$username, $password]);
                $user_id = $db->lastInsertId();
                
                // Insert student
                $student_query = "INSERT INTO students (user_id, student_id, first_name, last_name, email, phone, 
                                 date_of_birth, gender, address, parent_name, parent_phone, class_id) 
                                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
                $student_stmt = $db->prepare($student_query);
                $student_stmt->execute([
                    $user_id, $_POST['student_id'], $_POST['first_name'], $_POST['last_name'],
                    $_POST['email'], $_POST['phone'], $_POST['date_of_birth'], $_POST['gender'],
                    $_POST['address'], $_POST['parent_name'], $_POST['parent_phone'], $_POST['class_id']
                ]);
                
                $db->commit();
                echo json_encode(['success' => true, 'message' => 'Student added successfully']);
            } catch (Exception $e) {
                $db->rollback();
                echo json_encode(['success' => false, 'message' => 'Error adding student: ' . $e->getMessage()]);
            }
            break;
            
        case 'update_student':
            try {
                $query = "UPDATE students SET first_name = ?, last_name = ?, email = ?, phone = ?, 
                         date_of_birth = ?, gender = ?, address = ?, parent_name = ?, parent_phone = ?, 
                         class_id = ? WHERE id = ?";
                $stmt = $db->prepare($query);
                $stmt->execute([
                    $_POST['first_name'], $_POST['last_name'], $_POST['email'], $_POST['phone'],
                    $_POST['date_of_birth'], $_POST['gender'], $_POST['address'], $_POST['parent_name'],
                    $_POST['parent_phone'], $_POST['class_id'], $_POST['student_id']
                ]);
                
                echo json_encode(['success' => true, 'message' => 'Student updated successfully']);
            } catch (Exception $e) {
                echo json_encode(['success' => false, 'message' => 'Error updating student']);
            }
            break;
            
        case 'delete_student':
            try {
                $db->beginTransaction();
                
                // Get user_id
                $get_user = $db->prepare("SELECT user_id FROM students WHERE id = ?");
                $get_user->execute([$_POST['student_id']]);
                $user_id = $get_user->fetchColumn();
                
                // Delete student
                $delete_student = $db->prepare("DELETE FROM students WHERE id = ?");
                $delete_student->execute([$_POST['student_id']]);
                
                // Delete user
                if ($user_id) {
                    $delete_user = $db->prepare("DELETE FROM users WHERE id = ?");
                    $delete_user->execute([$user_id]);
                }
                
                $db->commit();
                echo json_encode(['success' => true, 'message' => 'Student deleted successfully']);
            } catch (Exception $e) {
                $db->rollback();
                echo json_encode(['success' => false, 'message' => 'Error deleting student']);
            }
            break;
            
        case 'get_classes':
            try {
                $query = "SELECT c.*, d.name as department_name FROM classes c 
                         LEFT JOIN departments d ON c.department_id = d.id";
                $stmt = $db->prepare($query);
                $stmt->execute();
                $classes = $stmt->fetchAll(PDO::FETCH_ASSOC);
                
                echo json_encode(['success' => true, 'data' => $classes]);
            } catch (Exception $e) {
                echo json_encode(['success' => false, 'message' => 'Error fetching classes']);
            }
            break;
    }
    exit();
}

include '../includes/header.php';
include '../includes/sidebar.php';
?>

<div class="main-content">
    <div class="content-header">
        <div class="container-fluid">
            <div class="row mb-4">
                <div class="col-sm-6">
                    <h1 class="page-title">
                        <i class="fas fa-user-graduate"></i>
                        Manage Students
                    </h1>
                </div>
                <div class="col-sm-6">
                    <div class="breadcrumb-wrapper">
                        <nav aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><a href="dashboard.php">Dashboard</a></li>
                                <li class="breadcrumb-item active">Students</li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="content-body">
        <div class="container-fluid">
            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <div class="d-flex justify-content-between align-items-center">
                                <h5 class="card-title">Student List</h5>
                                <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addStudentModal">
                                    <i class="fas fa-plus"></i> Add Student
                                </button>
                            </div>
                        </div>
                        <div class="card-body">
                            <div class="table-responsive">
                                <table class="table table-hover" id="studentsTable">
                                    <thead>
                                        <tr>
                                            <th>Student ID</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Class</th>
                                            <th>Department</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <!-- Data will be loaded via AJAX -->
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Add Student Modal -->
<div class="modal fade" id="addStudentModal" tabindex="-1">
    <div class="modal-dialog modal-lg">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">Add Student</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <form id="addStudentForm">
                <div class="modal-body">
                    <input type="hidden" name="action" value="add_student">
                    <div class="row">
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Student ID</label>
                                <input type="text" class="form-control" name="student_id" required>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Class</label>
                                <select class="form-control" name="class_id" required>
                                    <option value="">Select Class</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">First Name</label>
                                <input type="text" class="form-control" name="first_name" required>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Last Name</label>
                                <input type="text" class="form-control" name="last_name" required>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Email</label>
                                <input type="email" class="form-control" name="email" required>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Phone</label>
                                <input type="tel" class="form-control" name="phone">
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Date of Birth</label>
                                <input type="date" class="form-control" name="date_of_birth">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Gender</label>
                                <select class="form-control" name="gender">
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Address</label>
                        <textarea class="form-control" name="address" rows="2"></textarea>
                    </div>
                    <div class="row">
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Parent Name</label>
                                <input type="text" class="form-control" name="parent_name">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="mb-3">
                                <label class="form-label">Parent Phone</label>
                                <input type="tel" class="form-control" name="parent_phone">
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary">Add Student</button>
                </div>
            </form>
        </div>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    loadStudents();
    loadClasses();
    
    // Add student form
    document.getElementById('addStudentForm').addEventListener('submit', function(e) {
        e.preventDefault();
        submitForm(this, 'Student added successfully', function() {
            bootstrap.Modal.getInstance(document.getElementById('addStudentModal')).hide();
            this.reset();
            loadStudents();
        });
    });
});

async function loadStudents() {
    try {
        const formData = new FormData();
        formData.append('action', 'get_students');
        
        const response = await fetch('students.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
            const tbody = document.querySelector('#studentsTable tbody');
            tbody.innerHTML = '';
            
            result.data.forEach(student => {
                const row = tbody.insertRow();
                row.innerHTML = `
                    <td>${student.student_id}</td>
                    <td>${student.first_name} ${student.last_name}</td>
                    <td>${student.email}</td>
                    <td>${student.class_name || 'N/A'}</td>
                    <td>${student.department_name || 'N/A'}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary" onclick="editStudent(${student.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteStudent(${student.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                `;
            });
        }
    } catch (error) {
        showToast('Error', 'Failed to load students', 'error');
    }
}

async function loadClasses() {
    try {
        const formData = new FormData();
        formData.append('action', 'get_classes');
        
        const response = await fetch('students.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
            const select = document.querySelector('select[name="class_id"]');
            select.innerHTML = '<option value="">Select Class</option>';
            
            result.data.forEach(cls => {
                select.innerHTML += `<option value="${cls.id}">${cls.name} (${cls.department_name})</option>`;
            });
        }
    } catch (error) {
        console.error('Failed to load classes');
    }
}

async function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        try {
            const formData = new FormData();
            formData.append('action', 'delete_student');
            formData.append('student_id', id);
            
            const response = await fetch('students.php', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (result.success) {
                showToast('Success', result.message, 'success');
                loadStudents();
            } else {
                showToast('Error', result.message, 'error');
            }
        } catch (error) {
            showToast('Error', 'Failed to delete student', 'error');
        }
    }
}
</script>

<?php include '../includes/footer.php'; ?>