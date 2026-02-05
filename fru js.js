document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('nav');
    const dropdowns = document.querySelectorAll('.dropdown');
    const searchBar = document.querySelector('.search-bar');
    const searchSuggestions = document.querySelector('.search-suggestions');

    // Toggle mobile menu
    navToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        navToggle.textContent = nav.classList.contains('active') ? '×' : '☰';
    });

    // Handle dropdowns in mobile view
    if (window.innerWidth <= 768) {
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.nextElementSibling && link.nextElementSibling.classList.contains('dropdown-menu')) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const dropdownMenu = link.nextElementSibling;
                    const arrow = link.querySelector('.dropdown-arrow');
                    
                    // Close other dropdowns
                    document.querySelectorAll('.dropdown-menu').forEach(menu => {
                        if (menu !== dropdownMenu) {
                            menu.classList.remove('show');
                            const otherArrow = menu.previousElementSibling.querySelector('.dropdown-arrow');
                            if (otherArrow) otherArrow.classList.remove('active');
                        }
                    });

                    dropdownMenu.classList.toggle('show');
                    arrow.classList.toggle('active');
                });
            }
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !navToggle.contains(e.target) && window.innerWidth <= 768) {
            nav.classList.remove('active');
            navToggle.textContent = '☰';
        }
    });

    // Previous JavaScript code for search functionality remains the same
    searchSuggestions.addEventListener('click', (e) => {
        if (e.target.classList.contains('suggestion-item')) {
            searchBar.value = e.target.textContent;
            searchSuggestions.style.display = 'none';
        }
    });

    document.addEventListener('click', (e) => {
        if (!searchBar.contains(e.target) && !searchSuggestions.contains(e.target)) {
            searchSuggestions.style.display = 'none';
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768 && !searchBar.value) {
            searchBar.style.width = '90%';
        } else if (!searchBar.value) {
            searchBar.style.width = '60%';
        }
    });
});