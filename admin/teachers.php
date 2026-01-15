<?php
require_once '../includes/auth_check.php';
checkAuth('admin');
$page_title = 'Manage Teachers';
include '../includes/header.php';
include '../includes/sidebar.php';
?>
<div class="main-content">
    <div class="content-header">
        <div class="container-fluid">
            <h1 class="page-title">
                <i class="fas fa-chalkboard-teacher"></i>
                Manage Teachers
            </h1>
        </div>
    </div>
    <div class="content-body">
        <div class="container-fluid">
            <div class="card">
                <div class="card-body">
                    <p>Teacher management functionality will be implemented here.</p>
                </div>
            </div>
        </div>
    </div>
</div>
<?php include '../includes/footer.php'; ?>