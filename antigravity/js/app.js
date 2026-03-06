/**
 * ============================================
 * BLOOM CAFÉ - Main Application
 * Initializes all modules, handles navigation,
 * menu rendering, search, filters, and UI interactions
 * ============================================
 */

// ============================================
// GLOBAL UTILITIES
// ============================================

/**
 * Show a toast notification
 * @param {string} message - Toast message
 * @param {string} type - 'success' | 'error' | 'info'
 */
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const iconMap = {
        success: 'check-circle',
        error: 'alert-circle',
        info: 'info'
    };

    toast.innerHTML = `
        <i data-lucide="${iconMap[type] || 'info'}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Render icon
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.classList.add('toast-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * Create a menu card HTML string
 * @param {object} item - Menu item data
 * @returns {string}
 */
function createMenuCardHTML(item) {
    // Build badges
    let badgesHTML = '';
    if (item.isHealthy) {
        badgesHTML += `<span class="card-badge healthy"><i data-lucide="leaf"></i> Healthy</span>`;
    }
    item.tags.forEach(tag => {
        if (tag !== 'healthy' && TAG_CONFIG[tag]) {
            badgesHTML += `<span class="card-badge ${TAG_CONFIG[tag].class}">${TAG_CONFIG[tag].label}</span>`;
        }
    });

    return `
        <div class="menu-card" data-id="${item.id}" data-category="${item.category}" data-calories="${item.calories}">
            <div class="card-image-wrap">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <div class="card-badges">${badgesHTML}</div>
            </div>
            <div class="card-body">
                <div class="card-top-row">
                    <span class="card-category-tag">${CATEGORIES[item.category]?.label || item.category}</span>
                    <span class="card-calories-tag">
                        <i data-lucide="flame"></i>
                        ${item.calories} cal
                    </span>
                </div>
                <h3 class="card-name">${item.name}</h3>
                <p class="card-desc">${item.description}</p>
                <div class="nutrition-bar">
                    <span class="nutrition-tag"><span>P</span> ${item.protein}g</span>
                    <span class="nutrition-tag"><span>C</span> ${item.carbs}g</span>
                    <span class="nutrition-tag"><span>F</span> ${item.fat}g</span>
                </div>
                <div class="card-bottom">
                    <span class="card-price">$${item.price.toFixed(2)}</span>
                    <button class="card-add-btn" onclick="Cart.addItem(${item.id})" aria-label="Add ${item.name} to cart">
                        <i data-lucide="plus"></i>
                        Add
                    </button>
                </div>
            </div>
        </div>
    `;
}


// ============================================
// APP INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Initialize modules
    Cart.init();
    HealthEngine.init();

    // ============================================
    // NAVBAR - Scroll behavior & mobile toggle
    // ============================================
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');

    // Scrolled state
    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', updateNavbar);
    updateNavbar();

    // Mobile toggle
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinkItems.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    function updateActiveNav() {
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[data-section="${id}"]`);
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    navLinkItems.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav);

    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    const backToTop = document.getElementById('backToTop');
    function updateBackToTop() {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    window.addEventListener('scroll', updateBackToTop);
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ============================================
    // HERO STATS - Animated counter
    // ============================================
    function animateCounters() {
        document.querySelectorAll('.stat-number').forEach(counter => {
            const target = parseFloat(counter.dataset.count);
            const isDecimal = target % 1 !== 0;
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
            }, 16);
        });
    }

    // Trigger counters when hero section is in viewport
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const heroSection = document.getElementById('home');
    if (heroSection) heroObserver.observe(heroSection);

    // ============================================
    // FEATURED ITEMS
    // ============================================
    const featuredGrid = document.getElementById('featuredGrid');
    const featuredItems = MENU_DATA.filter(item => item.isFeatured);

    featuredGrid.innerHTML = featuredItems.map(item => `
        <div class="featured-card reveal">
            <div class="card-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                ${item.isHealthy ? `
                    <span class="healthy-badge">
                        <i data-lucide="leaf"></i> Healthy Choice
                    </span>
                ` : ''}
            </div>
            <div class="card-info">
                <div class="card-meta">
                    <span class="card-category">${CATEGORIES[item.category]?.label || item.category}</span>
                    <span class="card-calories"><i data-lucide="flame"></i> ${item.calories} cal</span>
                </div>
                <h3>${item.name}</h3>
                <p class="card-description">${item.description}</p>
                <div class="card-footer">
                    <span class="card-price">$${item.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="Cart.addItem(${item.id})" aria-label="Add ${item.name} to cart">
                        <i data-lucide="plus"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // ============================================
    // MENU RENDERING & FILTERING
    // ============================================
    const menuGrid = document.getElementById('menuGrid');
    const menuSearch = document.getElementById('menuSearch');
    const searchClear = document.getElementById('searchClear');
    const categoryTabs = document.querySelectorAll('.cat-tab');
    const calorieBtns = document.querySelectorAll('.cal-btn');
    const noResults = document.getElementById('noResults');
    const resultCount = document.getElementById('resultCount');

    let activeCategory = 'all';
    let activeCalorieMax = 'all';
    let searchQuery = '';

    /**
     * Filter and render menu items
     */
    function renderMenu() {
        let filtered = MENU_DATA.filter(item => {
            // Category filter
            if (activeCategory !== 'all' && item.category !== activeCategory) return false;

            // Calorie filter
            if (activeCalorieMax !== 'all' && item.calories > parseInt(activeCalorieMax)) return false;

            // Search filter
            if (searchQuery) {
                const q = searchQuery.toLowerCase();
                return (
                    item.name.toLowerCase().includes(q) ||
                    item.description.toLowerCase().includes(q) ||
                    item.category.toLowerCase().includes(q) ||
                    item.tags.some(t => t.toLowerCase().includes(q))
                );
            }

            return true;
        });

        // Show/hide no results
        if (filtered.length === 0) {
            menuGrid.style.display = 'none';
            noResults.style.display = 'block';
        } else {
            menuGrid.style.display = 'grid';
            noResults.style.display = 'none';
        }

        // Update result count
        if (searchQuery || activeCategory !== 'all' || activeCalorieMax !== 'all') {
            resultCount.textContent = `Showing ${filtered.length} of ${MENU_DATA.length} items`;
        } else {
            resultCount.textContent = `Showing all ${MENU_DATA.length} items`;
        }

        // Render cards
        menuGrid.innerHTML = filtered.map(item => createMenuCardHTML(item)).join('');

        // Re-render icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        // Animate cards in with stagger
        setTimeout(() => {
            menuGrid.querySelectorAll('.menu-card').forEach((card, i) => {
                setTimeout(() => card.classList.add('visible'), i * 60);
            });
        }, 50);
    }

    // Category tab clicks
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeCategory = tab.dataset.category;
            renderMenu();
        });
    });

    // Calorie filter clicks
    calorieBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            calorieBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCalorieMax = btn.dataset.max;
            renderMenu();
        });
    });

    // Search input
    menuSearch.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim();
        searchClear.classList.toggle('visible', searchQuery.length > 0);
        renderMenu();
    });

    // Search clear
    searchClear.addEventListener('click', () => {
        menuSearch.value = '';
        searchQuery = '';
        searchClear.classList.remove('visible');
        renderMenu();
        menuSearch.focus();
    });

    // Initial render
    renderMenu();

    // ============================================
    // FOOTER CATEGORY LINKS
    // ============================================
    document.querySelectorAll('[data-filter]').forEach(link => {
        link.addEventListener('click', (e) => {
            const category = link.dataset.filter;
            // Update active category
            activeCategory = category;
            categoryTabs.forEach(t => {
                t.classList.toggle('active', t.dataset.category === category);
            });
            renderMenu();
        });
    });

    // ============================================
    // CHECKOUT FORM
    // ============================================
    const checkoutOverlay = document.getElementById('checkoutOverlay');
    const checkoutClose = document.getElementById('checkoutClose');
    const checkoutForm = document.getElementById('checkoutForm');
    const successOverlay = document.getElementById('successOverlay');
    const successClose = document.getElementById('successClose');

    // Close checkout
    checkoutClose.addEventListener('click', () => {
        checkoutOverlay.classList.remove('active');
        document.body.classList.remove('scroll-locked');
    });

    checkoutOverlay.addEventListener('click', (e) => {
        if (e.target === checkoutOverlay) {
            checkoutOverlay.classList.remove('active');
            document.body.classList.remove('scroll-locked');
        }
    });

    // Submit checkout
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('custName').value.trim();
        const phone = document.getElementById('custPhone').value.trim();
        const address = document.getElementById('custAddress').value.trim();

        if (!name || !phone || !address) {
            showToast('Please fill in all required fields', 'error');
            return;
        }

        // Generate order ID
        const orderId = 'BLC-' + Date.now().toString(36).toUpperCase();

        // Close checkout, show success
        checkoutOverlay.classList.remove('active');

        document.getElementById('successOrderId').textContent = `Order #${orderId}`;
        successOverlay.classList.add('active');

        // Re-render icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        // Clear cart
        Cart.clear();
        checkoutForm.reset();
    });

    // Close success modal
    successClose.addEventListener('click', () => {
        successOverlay.classList.remove('active');
        document.body.classList.remove('scroll-locked');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    successOverlay.addEventListener('click', (e) => {
        if (e.target === successOverlay) {
            successOverlay.classList.remove('active');
            document.body.classList.remove('scroll-locked');
        }
    });

    // ============================================
    // NEWSLETTER FORM (demo)
    // ============================================
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thanks for subscribing! 🌿', 'success');
        e.target.reset();
    });

    // ============================================
    // SCROLL REVEAL OBSERVER
    // ============================================
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Observe all reveal elements
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Re-render all Lucide icons one final time
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    console.log('🌿 Bloom Café loaded successfully!');
});
