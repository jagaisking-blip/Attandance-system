<?php
require_once '../includes/auth_check.php';
checkAuth('teacher');
$page_title = 'Mark Attendance';
include '../includes/header.php';
include '../includes/sidebar.php';
?>
<div class="main-content">
    <div class="content-header">
        <div class="container-fluid">
            <h1 class="page-title">
                <i class="fas fa-check-circle"></i>
                Mark Attendance
            </h1>
        </div>
    </div>
    <div class="content-body">
        <div class="container-fluid">
            <div class="card">
                <div class="card-body">
                    <p>Mark attendance functionality will be implemented here.</p>
                </div>
            </div>
        </div>
    </div>
</div>
<?php include '../includes/footer.php'; ?>