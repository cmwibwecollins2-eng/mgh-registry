// Basic JavaScript for HRMS
console.log('HRMS JavaScript loaded');

document.addEventListener('DOMContentLoaded', function() {
  // Sidebar toggle functionality for mobile
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebarOverlay = document.getElementById('sidebarOverlay');

  if (sidebarToggle && sidebar && sidebarOverlay) {
    // Toggle sidebar
    sidebarToggle.addEventListener('click', function() {
      sidebar.classList.toggle('active');
      sidebarOverlay.classList.toggle('active');
    });

    // Close sidebar when overlay is clicked
    sidebarOverlay.addEventListener('click', function() {
      sidebar.classList.remove('active');
      sidebarOverlay.classList.remove('active');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
          sidebar.classList.remove('active');
          sidebarOverlay.classList.remove('active');
        }
      }
    });
  }

  // Set active nav item based on current URL
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll('.nav-item');
  
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPath || (currentPath.startsWith(href) && href !== '/')) {
      item.classList.add('active');
    }
  });

  // Confirm delete actions
  const deleteButtons = document.querySelectorAll('button[type="submit"]');
  deleteButtons.forEach(button => {
    const form = button.closest('form');
    if (form && form.action.includes('_method=DELETE')) {
      button.addEventListener('click', function(e) {
        if (!confirm('Are you sure you want to delete this item?')) {
          e.preventDefault();
        }
      });
    }
  });
});
