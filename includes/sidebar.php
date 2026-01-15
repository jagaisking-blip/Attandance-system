<?php
$current_page = basename($_SERVER['PHP_SELF']);
$role = $_SESSION['role'];
?>
<nav id="sidebar" class="sidebar">
    <div class="sidebar-header">
        <div class="sidebar-brand">
            <i class="fas fa-graduation-cap"></i>
            <span>Attendance System</span>
        </div>
        <button class="btn-toggle-sidebar d-lg-none" onclick="toggleSidebar()">
            <i class="fas fa-times"></i>
        </button>
    </div>
    
    <div class="sidebar-content">
        <div class="user-info">
            <div class="avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="user-details">
                <h6><?php echo ucfirst($_SESSION['role']); ?></h6>
                <small><?php echo $_SESSION['username']; ?></small>
            </div>
        </div>
        
        <ul class="nav-menu">
            <?php if($role == 'admin'): ?>
                <li class="nav-item">
                    <a href="dashboard.php" class="nav-link <?php echo $current_page == 'dashboard.php' ? 'active' : ''; ?>">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>Dashboard</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="students.php" class="nav-link <?php echo $current_page == 'students.php' ? 'active' : ''; ?>">
                        <i class="fas fa-user-graduate"></i>
                        <span>Students</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="teachers.php" class="nav-link <?php echo $current_page == 'teachers.php' ? 'active' : ''; ?>">
                        <i class="fas fa-chalkboard-teacher"></i>
                        <span>Teachers</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="departments.php" class="nav-link <?php echo $current_page == 'departments.php' ? 'active' : ''; ?>">
                        <i class="fas fa-building"></i>
                        <span>Departments</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="classes.php" class="nav-link <?php echo $current_page == 'classes.php' ? 'active' : ''; ?>">
                        <i class="fas fa-users"></i>
                        <span>Classes</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="attendance_report.php" class="nav-link <?php echo $current_page == 'attendance_report.php' ? 'active' : ''; ?>">
                        <i class="fas fa-chart-bar"></i>
                        <span>Reports</span>
                    </a>
                </li>
            <?php elseif($role == 'teacher'): ?>
                <li class="nav-item">
                    <a href="dashboard.php" class="nav-link <?php echo $current_page == 'dashboard.php' ? 'active' : ''; ?>">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>Dashboard</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="mark_attendance.php" class="nav-link <?php echo $current_page == 'mark_attendance.php' ? 'active' : ''; ?>">
                        <i class="fas fa-check-circle"></i>
                        <span>Mark Attendance</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="attendance_history.php" class="nav-link <?php echo $current_page == 'attendance_history.php' ? 'active' : ''; ?>">
                        <i class="fas fa-history"></i>
                        <span>Attendance History</span>
                    </a>
                </li>
            <?php elseif($role == 'student'): ?>
                <li class="nav-item">
                    <a href="profile.php" class="nav-link <?php echo $current_page == 'profile.php' ? 'active' : ''; ?>">
                        <i class="fas fa-user"></i>
                        <span>Profile</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="attendance_view.php" class="nav-link <?php echo $current_page == 'attendance_view.php' ? 'active' : ''; ?>">
                        <i class="fas fa-calendar-check"></i>
                        <span>My Attendance</span>
                    </a>
                </li>
            <?php endif; ?>
        </ul>
        
        <div class="sidebar-footer">
            <div class="theme-toggle">
                <button class="btn btn-sm btn-outline-secondary" onclick="toggleTheme()">
                    <i class="fas fa-moon" id="theme-icon"></i>
                </button>
            </div>
            <a href="../logout.php" class="btn btn-danger btn-sm">
                <i class="fas fa-sign-out-alt"></i>
                <span>Logout</span>
            </a>
        </div>
    </div>
</nav>