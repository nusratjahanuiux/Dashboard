document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation Logic ---
    const navItems = document.querySelectorAll('.nav-links li');
    const views = document.querySelectorAll('.view-section');
    const mobileToggle = document.getElementById('mobile-toggle');
    const sidebar = document.querySelector('.sidebar');

    const closeMobileMenu = () => {
        sidebar?.classList.remove('active');
        document.body.classList.remove('nav-open');
        mobileToggle?.setAttribute('aria-expanded', 'false');
    };

    mobileToggle?.setAttribute('aria-label', 'Open navigation menu');
    mobileToggle?.setAttribute('aria-expanded', 'false');

    mobileToggle?.addEventListener('click', () => {
        const isOpen = sidebar?.classList.toggle('active');
        document.body.classList.toggle('nav-open', Boolean(isOpen));
        mobileToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
    });

    document.addEventListener('click', (event) => {
        if (!document.body.classList.contains('nav-open')) return;
        if (sidebar?.contains(event.target) || mobileToggle?.contains(event.target)) return;

        closeMobileMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 980) closeMobileMenu();
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            item.classList.add('active');

            // Hide all views
            views.forEach(view => view.classList.remove('active'));

            // Show targeted view if it exists
            const targetId = item.getAttribute('data-target');
            const targetView = document.getElementById(targetId);
            if (targetView) {
                targetView.classList.add('active');
            }

            closeMobileMenu();
        });
    });

    // --- Chart.js Configuration ---
    // Global defaults for dark theme
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    const isMobileChart = () => window.innerWidth <= 520;

    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        resizeDelay: 150,
        layout: {
            padding: {
                top: 8,
                right: 8,
                bottom: 0,
                left: 0
            }
        },
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                titleColor: '#fff',
                bodyColor: '#cbd5e1',
                padding: 12,
                cornerRadius: 8,
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 1
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
                ticks: {
                    maxTicksLimit: 5,
                    callback: (value) => Number(value) >= 1000 ? `${Number(value) / 1000}k` : value
                }
            },
            x: {
                grid: { display: false, drawBorder: false },
                ticks: {
                    maxRotation: 0,
                    autoSkip: true,
                    maxTicksLimit: isMobileChart() ? 6 : 12
                }
            }
        }
    };

    // 1. Revenue Line Chart
    const ctxRevenue = document.getElementById('revenueChart').getContext('2d');

    // Create gradient for the line chart fill
    const gradientBlue = ctxRevenue.createLinearGradient(0, 0, 0, 400);
    gradientBlue.addColorStop(0, 'rgba(59, 130, 246, 0.5)');
    gradientBlue.addColorStop(1, 'rgba(59, 130, 246, 0.0)');

    const revenueChart = new Chart(ctxRevenue, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Monthly Revenue ($)',
                data: [420000, 450000, 490000, 480000, 520000, 580000, 610000, 640000, 700000, 750000, 810000, 845200],
                borderColor: '#3b82f6',
                backgroundColor: gradientBlue,
                borderWidth: isMobileChart() ? 2 : 3,
                pointBackgroundColor: '#0b1121',
                pointBorderColor: '#3b82f6',
                pointBorderWidth: 2,
                pointRadius: isMobileChart() ? 2 : 4,
                pointHoverRadius: isMobileChart() ? 4 : 6,
                fill: true,
                tension: 0.4 // Smooth curves
            }]
        },
        options: commonOptions
    });







    // 2. Sales Bar Chart (Plans)
    const ctxSales = document.getElementById('salesChart').getContext('2d');

    const salesChart = new Chart(ctxSales, {
        type: 'bar',
        data: {
            labels: ['Enterprise', 'Pro', 'Basic'],
            datasets: [{
                label: 'Subscribers',
                data: [3200, 5500, 2500],
                backgroundColor: [
                    'rgba(139, 92, 246, 0.8)', // Purple
                    'rgba(59, 130, 246, 0.8)', // Blue
                    'rgba(148, 163, 184, 0.8)' // Gray
                ],
                borderRadius: 6,
                borderWidth: 0,
                maxBarThickness: 40,
                barPercentage: 0.72,
                categoryPercentage: 0.72
            }]
        },
        options: {
            ...commonOptions,
            indexAxis: isMobileChart() ? 'y' : 'x',
            layout: {
                padding: {
                    top: 12,
                    right: isMobileChart() ? 8 : 12,
                    bottom: 0,
                    left: 0
                }
            },
            scales: isMobileChart()
                ? {
                    x: {
                        display: false,
                        beginAtZero: true
                    },
                    y: {
                        grid: { display: false },
                        ticks: {
                            autoSkip: false,
                            padding: 8
                        }
                    }
                }
                : {
                    y: { display: false }, // Hide Y axis for cleaner look on small chart
                    x: {
                        offset: true,
                        grid: { display: false },
                        ticks: {
                            maxRotation: 0,
                            autoSkip: false,
                            padding: 8
                        }
                    }
                }
        }
    });

    window.addEventListener('resize', () => {
        revenueChart.resize();
        salesChart.resize();
    });

});
