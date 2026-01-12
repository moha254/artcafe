// Interactive features for Jifora Restaurant Menu

document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.menu-section');
    
    // Smooth scrolling and active state management
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Smooth scroll to target section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for sticky nav
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active navigation on scroll
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    
    // Search functionality
    function createSearchBar() {
        const nav = document.querySelector('.navigation .container');
        const searchBar = document.createElement('div');
        searchBar.className = 'search-container';
        searchBar.innerHTML = `
            <input type="text" id="menu-search" placeholder="Search menu items..." />
            <button id="search-clear" class="search-clear-btn" style="display: none;">×</button>
        `;
        
        // Add search styles
        const style = document.createElement('style');
        style.textContent = `
            .search-container {
                position: relative;
                margin-top: 1rem;
                max-width: 400px;
                margin-left: auto;
                margin-right: auto;
            }
            
            #menu-search {
                width: 100%;
                padding: 0.75rem 2.5rem 0.75rem 1rem;
                border: 2px solid #e0e0e0;
                border-radius: 25px;
                font-size: 0.9rem;
                font-family: 'Inter', sans-serif;
                transition: all 0.3s ease;
            }
            
            #menu-search:focus {
                outline: none;
                border-color: #d4af37;
                box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
            }
            
            .search-clear-btn {
                position: absolute;
                right: 10px;
                top: 50%;
                transform: translateY(-50%);
                background: #d4af37;
                color: white;
                border: none;
                border-radius: 50%;
                width: 20px;
                height: 20px;
                cursor: pointer;
                font-size: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.3s ease;
            }
            
            .search-clear-btn:hover {
                background: #b8941f;
            }
            
            .menu-item.hidden {
                display: none;
            }
            
            .no-results {
                text-align: center;
                padding: 2rem;
                color: #666;
                font-style: italic;
            }
        `;
        document.head.appendChild(style);
        
        nav.appendChild(searchBar);
        
        // Search functionality
        const searchInput = document.getElementById('menu-search');
        const clearBtn = document.getElementById('search-clear');
        const menuItems = document.querySelectorAll('.menu-item');
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            let hasResults = false;
            
            menuItems.forEach(item => {
                const itemName = item.querySelector('.item-name').textContent.toLowerCase();
                const itemDescription = item.querySelector('.item-description').textContent.toLowerCase();
                
                if (itemName.includes(searchTerm) || itemDescription.includes(searchTerm)) {
                    item.classList.remove('hidden');
                    hasResults = true;
                } else {
                    item.classList.add('hidden');
                }
            });
            
            // Show/hide clear button
            clearBtn.style.display = searchTerm ? 'block' : 'none';
            
            // Show no results message
            let noResultsMsg = document.querySelector('.no-results');
            if (!hasResults && searchTerm) {
                if (!noResultsMsg) {
                    noResultsMsg = document.createElement('div');
                    noResultsMsg.className = 'no-results';
                    noResultsMsg.textContent = 'No menu items found matching your search.';
                    document.querySelector('.main-content .container').appendChild(noResultsMsg);
                }
            } else if (noResultsMsg) {
                noResultsMsg.remove();
            }
            
            // Hide empty sections
            sections.forEach(section => {
                const visibleItems = section.querySelectorAll('.menu-item:not(.hidden)');
                if (visibleItems.length === 0) {
                    section.style.display = 'none';
                } else {
                    section.style.display = 'block';
                }
            });
        });
        
        clearBtn.addEventListener('click', function() {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
            searchInput.focus();
        });
    }
    
    // Initialize search bar
    createSearchBar();
    
    // Add hover effects to menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Print functionality
    function addPrintButton() {
        const header = document.querySelector('.header .container');
        const printBtn = document.createElement('button');
        printBtn.textContent = 'Print ArtCaffe Menu';
        printBtn.className = 'print-btn';
        
        const printStyle = document.createElement('style');
        printStyle.textContent = `
            .print-btn {
                background: linear-gradient(135deg, #d4af37, #b8941f);
                color: white;
                border: none;
                padding: 0.75rem 1.5rem;
                border-radius: 25px;
                font-size: 0.9rem;
                font-weight: 500;
                cursor: pointer;
                margin-top: 1rem;
                transition: all 0.3s ease;
                box-shadow: 0 2px 10px rgba(212, 175, 55, 0.3);
            }
            
            .print-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 20px rgba(212, 175, 55, 0.4);
            }
            
            @media print {
                .print-btn {
                    display: none;
                }
            }
        `;
        document.head.appendChild(printStyle);
        
        printBtn.addEventListener('click', function() {
            window.print();
        });
        
        header.appendChild(printBtn);
    }
    
    addPrintButton();
    
    // Accessibility improvements
    function improveAccessibility() {
        // Add ARIA labels
        const nav = document.querySelector('.navigation');
        nav.setAttribute('role', 'navigation');
        nav.setAttribute('aria-label', 'Menu categories');
        
        // Add keyboard navigation for menu items
        menuItems.forEach((item, index) => {
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'article');
            item.setAttribute('aria-label', `Menu item: ${item.querySelector('.item-name').textContent}, Price: ${item.querySelector('.item-price').textContent}`);
            
            item.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Simulate hover effect
                    this.style.transform = 'translateY(-5px) scale(1.02)';
                    this.style.boxShadow = '0 8px 25px rgba(212, 175, 55, 0.2)';
                    setTimeout(() => {
                        this.style.transform = 'translateY(0) scale(1)';
                        this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
                    }, 200);
                }
            });
        });
    }
    
    improveAccessibility();
    
    // Performance optimization - Lazy loading animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe menu sections for animation
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});
