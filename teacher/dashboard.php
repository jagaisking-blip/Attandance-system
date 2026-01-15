<?php
require_once '../includes/auth_check.php';
checkAuth('teacher');
$page_title = 'Teacher Dashboard';
include '../includes/header.php';
include '../includes/sidebar.php';
?>
<div class="main-content">
    <div class="content-header">
        <div class="container-fluid">
            <h1 class="page-title">
                <i class="fas fa-tachometer-alt"></i>
                Teacher Dashboard
            </h1>
        </div>
    </div>
    <div class="content-body">
        <div class="container-fluid">
            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <div class="card-body">
                            <h5>Welcome, Teacher!</h5>
                            <p>Teacher dashboard functionality will be implemented here.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<?php include '../includes/footer.php'; ?>