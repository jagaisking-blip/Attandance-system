// Chart utilities for Attendance System

// Chart.js configuration and utilities
const CHART_COLORS = {
    primary: '#4f46e5',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    secondary: '#6b7280'
};

const CHART_DEFAULTS = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
            position: 'bottom'
        }
    },
    scales: {
        y: {
            beginAtZero: true,
            grid: {
                color: 'rgba(0,0,0,0.1)'
            }
        },
        x: {
            grid: {
                color: 'rgba(0,0,0,0.1)'
            }
        }
    }
};

// Initialize attendance overview chart
function initializeAttendanceChart(canvas) {
    if (!canvas || typeof Chart === 'undefined') {
        console.warn('Chart.js not loaded or canvas not found');
        return null;
    }
    
    const ctx = canvas.getContext('2d');
    
    // Sample data - replace with actual data from server
    const data = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        datasets: [{
            label: 'Present',
            data: [85, 92, 78, 95, 88, 90],
            backgroundColor: CHART_COLORS.success,
            borderColor: CHART_COLORS.success,
            borderWidth: 2,
            fill: false,
            tension: 0.4
        }, {
            label: 'Absent',
            data: [15, 8, 22, 5, 12, 10],
            backgroundColor: CHART_COLORS.danger,
            borderColor: CHART_COLORS.danger,
            borderWidth: 2,
            fill: false,
            tension: 0.4
        }]
    };
    
    const config = {
        type: 'line',
        data: data,
        options: {
            ...CHART_DEFAULTS,
            plugins: {
                ...CHART_DEFAULTS.plugins,
                title: {
                    display: true,
                    text: 'Weekly Attendance Overview'
                }
            }
        }
    };
    
    return new Chart(ctx, config);
}

// Department-wise attendance chart
function createDepartmentChart(canvas, data) {
    if (!canvas || typeof Chart === 'undefined') return null;
    
    const ctx = canvas.getContext('2d');
    
    const chartData = {
        labels: data.labels || ['Computer Science', 'Electronics', 'Mechanical', 'Civil'],
        datasets: [{
            label: 'Attendance %',
            data: data.values || [85, 92, 78, 88],
            backgroundColor: [
                CHART_COLORS.primary,
                CHART_COLORS.success,
                CHART_COLORS.warning,
                CHART_COLORS.info
            ],
            borderColor: [
                CHART_COLORS.primary,
                CHART_COLORS.success,
                CHART_COLORS.warning,
                CHART_COLORS.info
            ],
            borderWidth: 2
        }]
    };
    
    const config = {
        type: 'doughnut',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Department-wise Attendance'
                }
            }
        }
    };
    
    return new Chart(ctx, config);
}

// Student attendance progress chart
function createStudentProgressChart(canvas, studentData) {
    if (!canvas || typeof Chart === 'undefined') return null;
    
    const ctx = canvas.getContext('2d');
    
    const data = {
        labels: studentData.months || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Attendance %',
            data: studentData.attendance || [88, 92, 85, 95, 89, 91],
            backgroundColor: 'rgba(79, 70, 229, 0.1)',
            borderColor: CHART_COLORS.primary,
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: CHART_COLORS.primary,
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 6
        }]
    };
    
    const config = {
        type: 'line',
        data: data,
        options: {
            ...CHART_DEFAULTS,
            plugins: {
                ...CHART_DEFAULTS.plugins,
                title: {
                    display: true,
                    text: 'Monthly Attendance Progress'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    };
    
    return new Chart(ctx, config);
}

// Class-wise comparison chart
function createClassComparisonChart(canvas, classData) {
    if (!canvas || typeof Chart === 'undefined') return null;
    
    const ctx = canvas.getContext('2d');
    
    const data = {
        labels: classData.classes || ['Class A', 'Class B', 'Class C', 'Class D'],
        datasets: [{
            label: 'Present',
            data: classData.present || [25, 30, 28, 32],
            backgroundColor: CHART_COLORS.success
        }, {
            label: 'Absent',
            data: classData.absent || [5, 2, 7, 3],
            backgroundColor: CHART_COLORS.danger
        }, {
            label: 'Late',
            data: classData.late || [2, 1, 3, 1],
            backgroundColor: CHART_COLORS.warning
        }]
    };
    
    const config = {
        type: 'bar',
        data: data,
        options: {
            ...CHART_DEFAULTS,
            plugins: {
                ...CHART_DEFAULTS.plugins,
                title: {
                    display: true,
                    text: 'Class-wise Attendance Comparison'
                }
            },
            scales: {
                x: {
                    stacked: true
                },
                y: {
                    stacked: true,
                    beginAtZero: true
                }
            }
        }
    };
    
    return new Chart(ctx, config);
}

// Attendance heatmap (using Chart.js matrix)
function createAttendanceHeatmap(canvas, heatmapData) {
    if (!canvas || typeof Chart === 'undefined') return null;
    
    const ctx = canvas.getContext('2d');
    
    // This would require Chart.js matrix plugin
    // For now, we'll create a simplified version
    const data = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
            label: 'Mon',
            data: [90, 85, 92, 88],
            backgroundColor: CHART_COLORS.primary
        }, {
            label: 'Tue',
            data: [88, 90, 85, 92],
            backgroundColor: CHART_COLORS.success
        }, {
            label: 'Wed',
            data: [85, 88, 90, 85],
            backgroundColor: CHART_COLORS.info
        }, {
            label: 'Thu',
            data: [92, 85, 88, 90],
            backgroundColor: CHART_COLORS.warning
        }, {
            label: 'Fri',
            data: [88, 92, 85, 88],
            backgroundColor: CHART_COLORS.secondary
        }]
    };
    
    const config = {
        type: 'bar',
        data: data,
        options: {
            ...CHART_DEFAULTS,
            plugins: {
                ...CHART_DEFAULTS.plugins,
                title: {
                    display: true,
                    text: 'Weekly Attendance Heatmap'
                }
            },
            indexAxis: 'y'
        }
    };
    
    return new Chart(ctx, config);
}

// Real-time attendance chart
function createRealtimeChart(canvas) {
    if (!canvas || typeof Chart === 'undefined') return null;
    
    const ctx = canvas.getContext('2d');
    
    const data = {
        labels: [],
        datasets: [{
            label: 'Attendance Count',
            data: [],
            backgroundColor: 'rgba(79, 70, 229, 0.1)',
            borderColor: CHART_COLORS.primary,
            borderWidth: 2,
            fill: true,
            tension: 0.4
        }]
    };
    
    const config = {
        type: 'line',
        data: data,
        options: {
            ...CHART_DEFAULTS,
            animation: {
                duration: 1000
            },
            plugins: {
                ...CHART_DEFAULTS.plugins,
                title: {
                    display: true,
                    text: 'Real-time Attendance'
                }
            },
            scales: {
                x: {
                    type: 'time',
                    time: {
                        unit: 'minute'
                    }
                }
            }
        }
    };
    
    const chart = new Chart(ctx, config);
    
    // Update function for real-time data
    chart.updateRealtime = function(newData) {
        const now = new Date();
        this.data.labels.push(now);
        this.data.datasets[0].data.push(newData);
        
        // Keep only last 20 points
        if (this.data.labels.length > 20) {
            this.data.labels.shift();
            this.data.datasets[0].data.shift();
        }
        
        this.update('none');
    };
    
    return chart;
}

// Pie chart for attendance status distribution
function createStatusDistributionChart(canvas, statusData) {
    if (!canvas || typeof Chart === 'undefined') return null;
    
    const ctx = canvas.getContext('2d');
    
    const data = {
        labels: ['Present', 'Absent', 'Late', 'Excused'],
        datasets: [{
            data: statusData || [75, 15, 8, 2],
            backgroundColor: [
                CHART_COLORS.success,
                CHART_COLORS.danger,
                CHART_COLORS.warning,
                CHART_COLORS.info
            ],
            borderColor: '#fff',
            borderWidth: 2
        }]
    };
    
    const config = {
        type: 'pie',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Attendance Status Distribution'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((value / total) * 100);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    };
    
    return new Chart(ctx, config);
}

// Attendance trend analysis
function createTrendChart(canvas, trendData) {
    if (!canvas || typeof Chart === 'undefined') return null;
    
    const ctx = canvas.getContext('2d');
    
    const data = {
        labels: trendData.dates || ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
        datasets: [{
            label: 'Actual Attendance',
            data: trendData.actual || [85, 88, 82, 90, 87],
            backgroundColor: 'transparent',
            borderColor: CHART_COLORS.primary,
            borderWidth: 3,
            pointBackgroundColor: CHART_COLORS.primary,
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 6
        }, {
            label: 'Trend Line',
            data: trendData.trend || [85, 86, 87, 88, 89],
            backgroundColor: 'transparent',
            borderColor: CHART_COLORS.success,
            borderWidth: 2,
            borderDash: [5, 5],
            pointRadius: 0
        }]
    };
    
    const config = {
        type: 'line',
        data: data,
        options: {
            ...CHART_DEFAULTS,
            plugins: {
                ...CHART_DEFAULTS.plugins,
                title: {
                    display: true,
                    text: 'Attendance Trend Analysis'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    };
    
    return new Chart(ctx, config);
}

// Update chart theme for dark mode
function updateChartTheme(chart, isDark = false) {
    if (!chart) return;
    
    const textColor = isDark ? '#f9fafb' : '#374151';
    const gridColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
    
    chart.options.plugins.legend.labels.color = textColor;
    chart.options.plugins.title.color = textColor;
    
    if (chart.options.scales) {
        if (chart.options.scales.x) {
            chart.options.scales.x.ticks.color = textColor;
            chart.options.scales.x.grid.color = gridColor;
        }
        if (chart.options.scales.y) {
            chart.options.scales.y.ticks.color = textColor;
            chart.options.scales.y.grid.color = gridColor;
        }
    }
    
    chart.update('none');
}

// Export chart utilities
window.ChartUtils = {
    initializeAttendanceChart,
    createDepartmentChart,
    createStudentProgressChart,
    createClassComparisonChart,
    createAttendanceHeatmap,
    createRealtimeChart,
    createStatusDistributionChart,
    createTrendChart,
    updateChartTheme,
    CHART_COLORS,
    CHART_DEFAULTS
};

// CDN fallback for Chart.js
function loadChartJS() {
    if (typeof Chart === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
        script.onload = function() {
            console.log('Chart.js loaded successfully');
        };
        document.head.appendChild(script);
    }
}

// Auto-load Chart.js if not present
document.addEventListener('DOMContentLoaded', function() {
    loadChartJS();
});