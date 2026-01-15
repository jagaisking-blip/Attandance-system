
ONLINE STUDENT ATTENDANCE AND BIODATA MANAGEMENT SYSTEM
======================================================

INSTALLATION INSTRUCTIONS:
=========================

1. XAMPP Setup:
   - Download and install XAMPP from https://www.apachefriends.org/
   - Start Apache and MySQL services from XAMPP Control Panel

2. Extract Project:
   - Extract the attendance-system.zip file
   - Copy the 'attendance-system' folder to your XAMPP htdocs directory
   - Path should be: C:\xampp\htdocs\attendance-system

3. Database Setup:
   - Open phpMyAdmin (http://localhost/phpmyadmin)
   - Create a new database named 'attendance_system'
   - Import the SQL file: database/attendance_system.sql
   - Click on 'Import' tab and select the SQL file

4. Configuration:
   - Open config/db.php
   - Update database credentials if needed (default: root/no password)

5. Access the System:
   - URL: http://localhost/attendance-system
   - You will be redirected to login page

DEMO CREDENTIALS:
================

Admin Login:
- Username: admin
- Password: password

Teacher Login:
- Username: teacher1
- Password: password

Student Login:
- Username: student1
- Password: password

FEATURES:
=========

Admin Panel:
- Dashboard with statistics
- Student management (CRUD)
- Teacher management
- Department management
- Class management
- Attendance reports
- Dark/Light mode toggle

Teacher Panel:
- Dashboard
- Mark attendance
- View attendance history
- Student profiles

Student Panel:
- View profile
- View attendance records
- Attendance percentage

TECHNOLOGY STACK:
================

Backend: Core PHP (No frameworks)
Database: MySQL
Frontend: HTML5, CSS3, Bootstrap 5, Vanilla JavaScript
AJAX: Fetch API for dynamic interactions
UI: Bootstrap 5 + Custom CSS with animations

FOLDER STRUCTURE:
================

/attendance-system
├── /admin          - Admin panel pages
├── /teacher        - Teacher panel pages
├── /student        - Student panel pages
├── /includes       - Common includes (header, sidebar, footer)
├── /config         - Configuration files
├── /assets         - CSS, JS, images
│   ├── /css        - Stylesheets
│   ├── /js         - JavaScript files
│   ├── /images     - Static images
│   └── /uploads    - User uploaded files
├── /database       - SQL database file
├── index.php       - Main entry point
├── login.php       - Login page
└── logout.php      - Logout handler

TROUBLESHOOTING:
===============

1. If pages don't load:
   - Check if Apache is running
   - Verify the URL path
   - Check file permissions

2. Database errors:
   - Ensure MySQL is running
   - Check database credentials in config/db.php
   - Verify database import was successful

3. Login issues:
   - Use the exact demo credentials provided
   - Check if sessions are working
   - Clear browser cookies/cache

SECURITY FEATURES:
=================

- Password hashing using password_hash()
- Session-based authentication
- Role-based access control
- SQL injection protection with prepared statements
- CSRF protection for forms
- Input validation and sanitization

BROWSER COMPATIBILITY:
=====================

- Chrome (Recommended)
- Firefox
- Safari
- Edge
- Internet Explorer 11+

SUPPORT:
=======

This is a college mini project demonstration.
For educational purposes only.

Version: 1.0
Created: 2024
