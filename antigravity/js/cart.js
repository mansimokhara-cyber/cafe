/**
 * ============================================
 * BLOOM CAFÉ - Cart System
 * Shopping cart with add/remove/quantity controls
 * ============================================
 */

const Cart = (() => {
    // Private state
    let items = [];
    let isOpen = false;

    // DOM Elements (cached after init)
    let cartSidebar, cartOverlay, cartBody, cartItems, cartEmpty,
        cartFooter, cartCount, totalPrice;

    /**
     * Initialize the cart system
     */
    function init() {
        cartSidebar = document.getElementById('cartSidebar');
        cartOverlay = document.getElementById('cartOverlay');
        cartItems = document.getElementById('cartItems');
        cartEmpty = document.getElementById('cartEmpty');
        cartFooter = document.getElementById('cartFooter');
        cartCount = document.getElementById('cartCount');
        totalPrice = document.getElementById('totalPrice');

        // Load cart from session storage
        const saved = sessionStorage.getItem('bloomcafe_cart');
        if (saved) {
            try {
                items = JSON.parse(saved);
            } catch (e) {
                items = [];
            }
        }

        // Bind events
        document.getElementById('cartBtn').addEventListener('click', toggle);
        document.getElementById('cartClose').addEventListener('click', close);
        document.getElementById('cartShopBtn').addEventListener('click', close);
        cartOverlay.addEventListener('click', close);

        // Checkout button
        document.getElementById('checkoutBtn').addEventListener('click', openCheckout);

        render();
    }

    /**
     * Toggle cart open/closed
     */
    function toggle() {
        isOpen ? close() : open();
    }

    /**
     * Open the cart sidebar
     */
    function open() {
        isOpen = true;
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.classList.add('scroll-locked');
    }

    /**
     * Close the cart sidebar
     */
    function close() {
        isOpen = false;
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.classList.remove('scroll-locked');
    }

    /**
     * Add an item to the cart
     * @param {number} itemId - The menu item ID
     */
    function addItem(itemId) {
        const menuItem = MENU_DATA.find(m => m.id === itemId);
        if (!menuItem) return;

        const existing = items.find(i => i.id === itemId);
        if (existing) {
            existing.qty += 1;
        } else {
            items.push({
                id: menuItem.id,
                name: menuItem.name,
                price: menuItem.price,
                image: menuItem.image,
                qty: 1
            });
        }

        save();
        render();
        bumpCartIcon();
        showToast(`${menuItem.name} added to cart!`, 'success');
    }

    /**
     * Remove an item from the cart
     * @param {number} itemId - The item ID to remove
     */
    function removeItem(itemId) {
        items = items.filter(i => i.id !== itemId);
        save();
        render();
    }

    /**
     * Update item quantity
     * @param {number} itemId - Item ID
     * @param {number} delta - Change amount (+1 or -1)
     */
    function updateQty(itemId, delta) {
        const item = items.find(i => i.id === itemId);
        if (!item) return;

        item.qty += delta;
        if (item.qty <= 0) {
            removeItem(itemId);
            return;
        }

        save();
        render();
    }

    /**
     * Get total price
     * @returns {number}
     */
    function getTotal() {
        return items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    }

    /**
     * Get total item count
     * @returns {number}
     */
    function getCount() {
        return items.reduce((sum, item) => sum + item.qty, 0);
    }

    /**
     * Get all items
     * @returns {Array}
     */
    function getItems() {
        return [...items];
    }

    /**
     * Clear the cart
     */
    function clear() {
        items = [];
        save();
        render();
    }

    /**
     * Save to sessionStorage
     */
    function save() {
        sessionStorage.setItem('bloomcafe_cart', JSON.stringify(items));
    }

    /**
     * Animate the cart icon
     */
    function bumpCartIcon() {
        cartCount.classList.remove('bump');
        // Trigger reflow
        void cartCount.offsetWidth;
        cartCount.classList.add('bump');
    }

    /**
     * Render the cart UI
     */
    function render() {
        const count = getCount();
        const total = getTotal();

        // Update count badge
        cartCount.textContent = count;

        // Show/hide empty state
        if (count === 0) {
            cartEmpty.style.display = 'flex';
            cartItems.style.display = 'none';
            cartFooter.style.display = 'none';
        } else {
            cartEmpty.style.display = 'none';
            cartItems.style.display = 'flex';
            cartFooter.style.display = 'block';
        }

        // Update total
        totalPrice.textContent = `$${total.toFixed(2)}`;

        // Render items
        cartItems.innerHTML = items.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <img class="cart-item-img" src="${item.image}" alt="${item.name}" loading="lazy">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="Cart.updateQty(${item.id}, -1)" aria-label="Decrease quantity">−</button>
                        <span class="cart-item-qty">${item.qty}</span>
                        <button class="qty-btn" onclick="Cart.updateQty(${item.id}, 1)" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <div class="cart-item-remove">
                    <button onclick="Cart.removeItem(${item.id})" aria-label="Remove item">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            </div>
        `).join('');

        // Re-render lucide icons in cart
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    /**
     * Open checkout modal
     */
    function openCheckout() {
        if (items.length === 0) return;
        close(); // Close cart sidebar

        const overlay = document.getElementById('checkoutOverlay');
        const summary = document.getElementById('checkoutSummary');

        // Render summary
        let summaryHTML = '<h4>Order Summary</h4>';
        items.forEach(item => {
            summaryHTML += `
                <div class="checkout-summary-item">
                    <span class="item-name">
                        <span class="item-qty">x${item.qty}</span>
                        ${item.name}
                    </span>
                    <span class="item-price">$${(item.price * item.qty).toFixed(2)}</span>
                </div>
            `;
        });
        summaryHTML += `
            <div class="checkout-summary-total">
                <span>Total</span>
                <span class="total-amount">$${getTotal().toFixed(2)}</span>
            </div>
        `;
        summary.innerHTML = summaryHTML;

        overlay.classList.add('active');
        document.body.classList.add('scroll-locked');

        // Re-render icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // Public API
    return {
        init,
        open,
        close,
        toggle,
        addItem,
        removeItem,
        updateQty,
        getTotal,
        getCount,
        getItems,
        clear,
        openCheckout
    };
})();
