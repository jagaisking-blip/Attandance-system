<?php
require_once '../includes/auth_check.php';
checkAuth('admin');

require_once '../config/db.php';

$page_title = 'Admin Dashboard';

// Get statistics
try {
    $database = new Database();
    $db = $database->getConnection();
    
    // Count students
    $stmt = $db->query("SELECT COUNT(*) as count FROM students");
    $student_count = $stmt->fetch()['count'];
    
    // Count teachers
    $stmt = $db->query("SELECT COUNT(*) as count FROM teachers");
    $teacher_count = $stmt->fetch()['count'];
    
    // Count departments
    $stmt = $db->query("SELECT COUNT(*) as count FROM departments");
    $department_count = $stmt->fetch()['count'];
    
    // Count classes
    $stmt = $db->query("SELECT COUNT(*) as count FROM classes");
    $class_count = $stmt->fetch()['count'];
    
    // Today's attendance
    $stmt = $db->prepare("SELECT COUNT(*) as count FROM attendance WHERE date = ?");
    $stmt->execute([date('Y-m-d')]);
    $today_attendance = $stmt->fetch()['count'];
    
} catch (Exception $e) {
    $student_count = $teacher_count = $department_count = $class_count = $today_attendance = 0;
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
                        <i class="fas fa-tachometer-alt"></i>
                        Dashboard
                    </h1>
                </div>
                <div class="col-sm-6">
                    <div class="breadcrumb-wrapper">
                        <nav aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active">Dashboard</li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="content-body">
        <div class="container-fluid">
            <!-- Statistics Cards -->
            <div class="row">
                <div class="col-lg-3 col-md-6 mb-4">
                    <div class="stats-card card-primary">
                        <div class="stats-icon">
                            <i class="fas fa-user-graduate"></i>
                        </div>
                        <div class="stats-content">
                            <h3 class="stats-number counter" data-target="<?php echo $student_count; ?>">0</h3>
                            <p class="stats-label">Students</p>
                        </div>
                    </div>
                </div>
                
                <div class="col-lg-3 col-md-6 mb-4">
                    <div class="stats-card card-success">
                        <div class="stats-icon">
                            <i class="fas fa-chalkboard-teacher"></i>
                        </div>
                        <div class="stats-content">
                            <h3 class="stats-number counter" data-target="<?php echo $teacher_count; ?>">0</h3>
                            <p class="stats-label">Teachers</p>
                        </div>
                    </div>
                </div>
                
                <div class="col-lg-3 col-md-6 mb-4">
                    <div class="stats-card card-warning">
                        <div class="stats-icon">
                            <i class="fas fa-building"></i>
                        </div>
                        <div class="stats-content">
                            <h3 class="stats-number counter" data-target="<?php echo $department_count; ?>">0</h3>
                            <p class="stats-label">Departments</p>
                        </div>
                    </div>
                </div>
                
                <div class="col-lg-3 col-md-6 mb-4">
                    <div class="stats-card card-info">
                        <div class="stats-icon">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="stats-content">
                            <h3 class="stats-number counter" data-target="<?php echo $class_count; ?>">0</h3>
                            <p class="stats-label">Classes</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Charts and Recent Activity -->
            <div class="row">
                <div class="col-lg-8 mb-4">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="card-title">
                                <i class="fas fa-chart-line me-2"></i>
                                Attendance Overview
                            </h5>
                        </div>
                        <div class="card-body">
                            <canvas id="attendanceChart" height="100"></canvas>
                        </div>
                    </div>
                </div>
                
                <div class="col-lg-4 mb-4">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="card-title">
                                <i class="fas fa-calendar-day me-2"></i>
                                Today's Summary
                            </h5>
                        </div>
                        <div class="card-body">
                            <div class="today-stats">
                                <div class="today-stat-item">
                                    <i class="fas fa-check-circle text-success"></i>
                                    <span>Classes Conducted: <?php echo $today_attendance; ?></span>
                                </div>
                                <div class="today-stat-item">
                                    <i class="fas fa-calendar text-primary"></i>
                                    <span>Date: <?php echo date('M d, Y'); ?></span>
                                </div>
                                <div class="today-stat-item">
                                    <i class="fas fa-clock text-warning"></i>
                                    <span>Time: <span id="currentTime"></span></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-header">
                            <h5 class="card-title">
                                <i class="fas fa-bolt me-2"></i>
                                Quick Actions
                            </h5>
                        </div>
                        <div class="card-body">
                            <div class="row">
                                <div class="col-lg-3 col-md-6 mb-3">
                                    <a href="students.php" class="quick-action-card">
                                        <i class="fas fa-plus-circle"></i>
                                        <span>Add Student</span>
                                    </a>
                                </div>
                                <div class="col-lg-3 col-md-6 mb-3">
                                    <a href="teachers.php" class="quick-action-card">
                                        <i class="fas fa-user-plus"></i>
                                        <span>Add Teacher</span>
                                    </a>
                                </div>
                                <div class="col-lg-3 col-md-6 mb-3">
                                    <a href="departments.php" class="quick-action-card">
                                        <i class="fas fa-building"></i>
                                        <span>Manage Departments</span>
                                    </a>
                                </div>
                                <div class="col-lg-3 col-md-6 mb-3">
                                    <a href="attendance_report.php" class="quick-action-card">
                                        <i class="fas fa-chart-bar"></i>
                                        <span>View Reports</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<script>
    // Update current time
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        document.getElementById('currentTime').textContent = timeString;
    }
    
    updateTime();
    setInterval(updateTime, 1000);
    
    // Initialize chart
    document.addEventListener('DOMContentLoaded', function() {
        const ctx = document.getElementById('attendanceChart');
        if (ctx) {
            initializeAttendanceChart(ctx);
        }
        
        // Start counter animations
        animateCounters();
    });
</script>

<?php include '../includes/footer.php'; ?>