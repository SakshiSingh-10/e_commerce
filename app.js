// Main App Logic

const app = {
    currentView: 'home',
    currentParam: null,
    currentSlide: 0,
    currentSort: 'default',
    wishlist: JSON.parse(localStorage.getItem('wishlist') || '[]'),
    sliderInterval: null,

    init() {
        // Init mock data to local storage and force a refresh of old data
        if (!localStorage.getItem('app_version_1.8')) {
            localStorage.clear();
            localStorage.setItem('app_version_1.8', 'true');
            localStorage.setItem('products', JSON.stringify(products));
        } else {
            // Overwrite global products with local storage data for dynamic editing
            const storedProducts = JSON.parse(localStorage.getItem('products'));
            products.length = 0;
            products.push(...storedProducts);
        }

        // Init auth
        auth.init();

        // Init cart
        cart.init();

        // Render initial view
        this.renderCurrentView();

        // Setup event listeners
        this.setupEventListeners();

        // Check theme
        this.initTheme();
    },

    navigate(view, param = null) {
        this.currentView = view;
        this.currentParam = param;

        // Update active state in bottom nav
        document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
            item.classList.remove('active');
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
        this.renderCurrentView();
    },

    renderCurrentView() {
        const main = document.getElementById('main-content');
        if (!main) return;

        switch (this.currentView) {
            case 'home':
                main.innerHTML = Components.HomeView(this.wishlist);
                this.initSlider();
                break;
            case 'categories':
                main.innerHTML = `
                    <div class="section-title">All Categories</div>
                    <div class="categories-grid">
                        ${categories.map(c => Components.CategoryCard(c)).join('')}
                    </div>
                `;
                break;
            case 'category':
                const category = categories.find(c => c.id === this.currentParam);
                let catProducts = products.filter(p => p.categoryId === this.currentParam);
                catProducts = this.applySorting(catProducts);
                main.innerHTML = `
                    <div class="section-title">
                        <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('home')"></i> &nbsp; ${category ? category.name : 'Category'}</span>
                    </div>
                    ${Components.SortingBar(this.currentSort)}
                    <div class="products-grid">
                        ${catProducts.map(p => {
                    const cartItem = cart.items.find(item => item.id === p.id);
                    const isWishlisted = this.wishlist.includes(p.id);
                    return Components.ProductCard(p, cartItem ? cartItem.qty : 0, isWishlisted);
                }).join('')}
                    </div>
                `;
                break;
            case 'product':
                const product = products.find(p => p.id === this.currentParam);
                if (product) {
                    const cartItem = cart.items.find(item => item.id === product.id);
                    main.innerHTML = Components.ProductDetailView(product, cartItem ? cartItem.qty : 0);
                } else {
                    this.navigate('home');
                }
                break;
            case 'search':
                const query = this.currentParam.toLowerCase();
                const searchResults = products.filter(p =>
                    p.name.toLowerCase().includes(query) ||
                    categories.find(c => c.id === p.categoryId)?.name.toLowerCase().includes(query)
                );
                main.innerHTML = `
                    <div class="section-title">
                        <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('home')"></i> &nbsp; Search Results for "${this.currentParam}"</span>
                    </div>
                    ${searchResults.length === 0 ? `
                        <div style="text-align: center; padding: var(--space-6); background: var(--bg-card); border-radius: var(--radius-md);">
                            <i class="fa-solid fa-magnifying-glass" style="font-size: 3rem; color: var(--text-muted); margin-bottom: var(--space-3);"></i>
                            <h3>No items found</h3>
                            <p class="text-secondary" style="margin-bottom: var(--space-3);">Try searching for something else like "Milk" or "Onion"</p>
                        </div>
                    ` : `
                        <div class="products-grid">
                            ${searchResults.map(p => {
                    const cartItem = cart.items.find(item => item.id === p.id);
                    const isWishlisted = this.wishlist.includes(p.id);
                    return Components.ProductCard(p, cartItem ? cartItem.qty : 0, isWishlisted);
                }).join('')}
                        </div>
                    `}
                `;
                break;
            case 'login':
                main.innerHTML = AuthViews.LoginView();
                break;
            case 'signup':
                main.innerHTML = AuthViews.SignupView();
                break;
            case 'profile':
                if (auth.currentUser) {
                    main.innerHTML = AuthViews.ProfileView(auth.currentUser);
                } else {
                    main.innerHTML = `
                        <div class="section-title">My Profile</div>
                        <div style="background: var(--bg-card); padding: 2rem; border-radius: var(--radius-md); text-align: center; box-shadow: var(--shadow-sm); animation: fadeIn 0.4s;">
                            <i class="fa-solid fa-circle-user" style="font-size: 4rem; color: var(--primary); margin-bottom: 1rem;"></i>
                            <h2 style="margin-bottom: 0.5rem;">Guest User</h2>
                            <p class="text-secondary" style="margin-bottom: 2rem;">Login to sync your orders and saved addresses.</p>
                            <button class="btn-primary" style="width: 100%; justify-content: center;" onclick="app.navigate('login')">Login / Sign Up</button>
                        </div>
                    `;
                }
                break;
            case 'checkout':
                if (cart.items.length === 0) {
                    this.navigate('home');
                    return;
                }
                main.innerHTML = `
                    <div class="section-title">
                        <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('home')"></i> &nbsp; Checkout</span>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr; gap: var(--space-4);">
                        <div style="background: var(--bg-card); padding: var(--space-4); border-radius: var(--radius-md); box-shadow: var(--shadow-sm);">
                            <h3 style="margin-bottom: var(--space-3);">Delivery Address</h3>
                            <div style="border: 1px solid var(--primary); padding: var(--space-3); border-radius: var(--radius-md); background: var(--primary-light);">
                                <div style="font-weight: bold; margin-bottom: 4px;"><i class="fa-solid fa-house"></i> Home</div>
                                <div class="text-secondary" style="font-size: 0.85rem;">123 React Street, JavaScript City, Web 404</div>
                            </div>
                        </div>
                        <button class="btn-primary" style="width: 100%; justify-content: center; padding: 1rem; font-size: 1.1rem;" onclick="app.placeOrder()">
                            Place Order - ₹${cart.getTotal()}
                        </button>
                    </div>
                `;
                document.getElementById('cart-sidebar').classList.remove('active');
                document.getElementById('cart-overlay').classList.remove('active');
                break;
            case 'orders':
                if (!auth.currentUser) {
                    this.navigate('login');
                    return;
                }
                const orders = auth.currentUser.orders || [];
                main.innerHTML = `
                    <div class="section-title">
                        <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('profile')"></i> &nbsp; My Orders</span>
                    </div>
                    ${orders.length === 0 ? `
                        <div style="text-align: center; padding: var(--space-6); background: var(--bg-card); border-radius: var(--radius-md);">
                            <i class="fa-solid fa-box-open" style="font-size: 4rem; color: var(--text-muted); margin-bottom: var(--space-3);"></i>
                            <h3>No Orders Yet</h3>
                            <p class="text-secondary" style="margin-bottom: var(--space-4);">Looks like you haven't placed any orders.</p>
                            <button class="btn-primary" onclick="app.navigate('home')">Start Shopping</button>
                        </div>
                    ` : `
                        <div style="display: flex; flex-direction: column; gap: var(--space-4);">
                            ${orders.reverse().map(order => {
                    const orderTime = new Date(order.date).getTime();
                    const diffMinutes = (Date.now() - orderTime) / (1000 * 60);
                    let statusText = 'Processing';
                    let statusColor = '#E65100';
                    let statusBg = '#FFF3E0';

                    if (diffMinutes > 10) {
                        statusText = 'Delivered';
                        statusColor = 'var(--success)';
                        statusBg = 'var(--success-light)';
                    } else if (diffMinutes > 5) {
                        statusText = 'Out for Delivery';
                        statusColor = 'var(--primary)';
                        statusBg = 'var(--primary-light)';
                    } else if (diffMinutes > 2) {
                        statusText = 'Packing';
                        statusColor = '#8A2BE2';
                        statusBg = 'rgba(138, 43, 226, 0.15)';
                    }

                    return `
                                <div style="background: var(--bg-card); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); padding: var(--space-4);">
                                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-3); border-bottom: 1px solid var(--border-color); padding-bottom: var(--space-2);">
                                        <div>
                                            <div style="font-weight: bold; font-size: 1.1rem;">Order #${order.id}</div>
                                            <div class="text-secondary" style="font-size: 0.85rem;">${new Date(order.date).toLocaleString()}</div>
                                        </div>
                                        <div style="background: ${statusBg}; color: ${statusColor}; padding: 4px 8px; border-radius: var(--radius-sm); font-size: 0.8rem; font-weight: 600;">
                                            ${statusText}
                                        </div>
                                    </div>
                                    <div class="order-progress-container" style="margin-bottom: var(--space-4);">
                                        <div class="progress-steps" style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 0.65rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase;">
                                            <span style="${diffMinutes >= 0 ? 'color: var(--primary)' : ''}">Ordered</span>
                                            <span style="${diffMinutes >= 2 ? 'color: var(--primary)' : ''}">Packing</span>
                                            <span style="${diffMinutes >= 5 ? 'color: var(--primary)' : ''}">Shipping</span>
                                            <span style="${diffMinutes >= 10 ? 'color: var(--success)' : ''}">Delivered</span>
                                        </div>
                                        <div class="progress-track" style="height: 6px; background: var(--bg-main); border-radius: 3px; overflow: hidden; position: relative;">
                                            <div class="progress-fill" style="height: 100%; background: ${statusText === 'Delivered' ? 'var(--success)' : 'var(--primary)'}; width: ${Math.min(100, (diffMinutes / 10) * 100)}%; transition: width 1s ease-out;"></div>
                                        </div>
                                    </div>
                                    <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 1.1rem; border-top: 1px dashed var(--border-color); padding-top: var(--space-2);">
                                        <span>Total</span>
                                        <span>₹${order.total}</span>
                                    </div>
                                </div>
                                `;
                }).join('')}
                        </div>
                    `}
                `;
                break;
            case 'about':
                main.innerHTML = Components.AboutUsView();
                break;
            case 'terms':
                main.innerHTML = Components.TermsView();
                break;
            case 'all-products':
                main.innerHTML = `
                    <div class="section-title">
                        <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('home')"></i> &nbsp; All Products</span>
                    </div>
                    ${Components.SortingBar(this.currentSort)}
                    ${this.renderCategorizedProducts()}
                `;
                break;
            case 'wishlist':
                main.innerHTML = Components.WishlistView(this.wishlist);
                break;
            case 'admin':
                main.innerHTML = AdminViews.Dashboard();
                break;
            case 'admin-products':
                main.innerHTML = AdminViews.ProductsList();
                break;
            case 'admin-orders':
                main.innerHTML = AdminViews.OrdersList();
                break;
            case 'admin-users':
                main.innerHTML = AdminViews.UsersList();
                break;
            default:
                main.innerHTML = Components.HomeView(this.wishlist);
                this.initSlider();
        }
    },

    initSlider() {
        const slider = document.getElementById('banner-slider');
        if (!slider) return;
        this.currentSlide = 0;
        if (this.sliderInterval) clearInterval(this.sliderInterval);
        this.sliderInterval = setInterval(() => {
            this.goToSlide((this.currentSlide + 1) % banners.length);
        }, 4000);
    },

    goToSlide(index) {
        const slider = document.getElementById('banner-slider');
        if (!slider) return;
        this.currentSlide = index;
        slider.style.transform = `translateX(-${index * 100}%)`;
    },

    handleSearch(event) {
        const query = event.target.value.trim();
        const suggestionsContainer = document.getElementById('search-suggestions-container');
        if (!suggestionsContainer) {
            const container = document.createElement('div');
            container.id = 'search-suggestions-container';
            event.target.parentElement.appendChild(container);
        }
        if (query.length >= 2) {
            document.getElementById('search-suggestions-container').innerHTML = Components.SearchSuggestions(query);
        } else {
            document.getElementById('search-suggestions-container').innerHTML = '';
        }
    },

    toggleWishlist(productId, element, event) {
        if (event) event.stopPropagation();
        const index = this.wishlist.indexOf(productId);
        if (index > -1) {
            this.wishlist.splice(index, 1);
            this.showToast('Removed from wishlist');
        } else {
            this.wishlist.push(productId);
            this.showToast('Added to wishlist! ❤️');
        }
        localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
        this.renderCurrentView();
    },

    setSort(sortType) {
        this.currentSort = sortType;
        this.renderCurrentView();
    },

    renderCategorizedProducts() {
        return categories.map(category => {
            let catProducts = products.filter(p => p.categoryId === category.id);
            catProducts = this.applySorting(catProducts);
            if (catProducts.length === 0) return '';
            return `
                <div class="section-title" style="margin-top: var(--space-5); color: var(--primary); border-bottom: 2px solid var(--primary-light); padding-bottom: 8px;">
                    <span>${category.name}</span>
                </div>
                <div class="products-grid">
                    ${catProducts.map(p => {
                const cartItem = cart.items.find(item => item.id === p.id);
                const isWishlisted = this.wishlist.includes(p.id);
                return Components.ProductCard(p, cartItem ? cartItem.qty : 0, isWishlisted);
            }).join('')}
                </div>
            `;
        }).join('');
    },

    applySorting(items) {
        const sorted = [...items];
        switch (this.currentSort) {
            case 'price-low': return sorted.sort((a, b) => a.price - b.price);
            case 'price-high': return sorted.sort((a, b) => b.price - a.price);
            case 'fast-delivery': return sorted.sort((a, b) => parseInt(a.time) - parseInt(b.time));
            default: return sorted;
        }
    },

    placeOrder() {
        if (!auth.currentUser) {
            this.showToast('Please login to place an order');
            this.navigate('login');
            return;
        }
        const newOrder = {
            id: Math.floor(100000 + Math.random() * 900000).toString(),
            date: new Date().toISOString(),
            total: cart.getFinalTotal(),
            items: cart.items.map(item => {
                const product = products.find(p => p.id === item.id);
                return { ...product, qty: item.qty };
            })
        };
        auth.currentUser.orders.push(newOrder);
        auth.currentUser.points += Math.floor(newOrder.total * 0.1); // Earn 10% points
        auth.saveUsers();
        cart.items = [];
        cart.pointsApplied = 0;
        cart.save();
        this.showToast('Order placed successfully! 🎉');
        this.navigate('orders');
    },

    setupEventListeners() {
        const cartSidebar = document.getElementById('cart-sidebar');
        const cartOverlay = document.getElementById('cart-overlay');
        const toggleCart = () => {
            cartSidebar.classList.toggle('active');
            cartOverlay.classList.toggle('active');
        };
        document.getElementById('cart-toggle').addEventListener('click', toggleCart);
        document.getElementById('close-cart').addEventListener('click', toggleCart);
        cartOverlay.addEventListener('click', toggleCart);
        document.getElementById('theme-toggle').addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            this.updateThemeIcon(newTheme);
        });
    },

    initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    },

    updateThemeIcon(theme) {
        const icon = document.querySelector('#theme-toggle i');
        if (!icon) return;
        icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    },

    showToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
