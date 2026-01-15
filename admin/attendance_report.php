<?php
require_once '../includes/auth_check.php';
checkAuth('admin');
$page_title = 'Attendance Reports';
include '../includes/header.php';
include '../includes/sidebar.php';
?>
<div class="main-content">
    <div class="content-header">
        <div class="container-fluid">
            <h1 class="page-title">
                <i class="fas fa-chart-bar"></i>
                Attendance Reports
            </h1>
        </div>
    </div>
    <div class="content-body">
        <div class="container-fluid">
            <div class="card">
                <div class="card-body">
                    <p>Attendance reports functionality will be implemented here.</p>
                </div>
            </div>
        </div>
    </div>
</div>
<?php include '../includes/footer.php'; ?>