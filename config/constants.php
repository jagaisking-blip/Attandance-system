<?php
define('BASE_URL', 'http://localhost/attendance-system/');
define('UPLOAD_PATH', 'assets/uploads/student_photos/');
define('MAX_FILE_SIZE', 5242880); // 5MB

// Session configuration
ini_set('session.cookie_httponly', 1);
ini_set('session.use_only_cookies', 1);
ini_set('session.cookie_secure', 0); // Set to 1 for HTTPS

if (session_status() == PHP_SESSION_NONE) {
    session_start();
}
?>