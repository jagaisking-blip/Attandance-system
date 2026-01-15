<?php
require_once '../config/constants.php';

function checkAuth($required_role = null) {
    if (!isset($_SESSION['user_id'])) {
        header('Location: ../login.php');
        exit();
    }
    
    if ($required_role && $_SESSION['role'] !== $required_role) {
        header('Location: ../login.php');
        exit();
    }
    
    return true;
}

function isLoggedIn() {
    return isset($_SESSION['user_id']);
}

function getUserRole() {
    return $_SESSION['role'] ?? null;
}
?>