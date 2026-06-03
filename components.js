// Components for rendering UI

const Components = {
    // Render a single category card
    CategoryCard: (category) => `
        <div class="category-card" onclick="app.navigate('category', '${category.id}')">
            <img src="${category.image}" alt="${category.name}" class="category-img">
            <div class="category-name">${category.name}</div>
        </div>
    `,

    // Render a single product card
    ProductCard: (product, cartQty = 0, isWishlisted = false) => `
        <div class="product-card">
            <div class="wishlist-icon ${isWishlisted ? 'active' : ''}" onclick="app.toggleWishlist('${product.id}', this, event)">
                <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </div>
            ${product.discount ? `<div class="product-badge">${product.discount}</div>` : ''}
            <img src="${product.image}" alt="${product.name}" class="product-img cursor-pointer" onclick="app.navigate('product', '${product.id}')">
            <div class="product-time"><i class="fa-regular fa-clock"></i> ${product.time}</div>
            <div class="product-name cursor-pointer" onclick="app.navigate('product', '${product.id}')">${product.name}</div>
            <div class="product-weight">${product.weight}</div>
            <div class="product-bottom">
                <div class="product-price-container">
                    <span class="product-price">₹${product.price}</span>
                    ${product.mrp > product.price ? `<span class="product-mrp">₹${product.mrp}</span>` : ''}
                </div>
                ${cartQty === 0
            ? `<button class="add-btn" onclick="cart.addItem('${product.id}')">ADD</button>`
            : `<div class="qty-control">
                        <button class="qty-btn" onclick="cart.updateItem('${product.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                        <span class="qty-count">${cartQty}</span>
                        <button class="qty-btn" onclick="cart.updateItem('${product.id}', 1)"><i class="fa-solid fa-plus"></i></button>
                       </div>`
        }
            </div>
        </div>
    `,

    // Render Home View
    HomeView: (wishlist = []) => `
        <div class="user-welcome-section" style="margin-bottom: var(--space-4); animation: fadeIn 0.6s;">
            <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-primary);">Hello, ${(typeof auth !== 'undefined' && auth.currentUser) ? auth.currentUser.name : 'User'}! 👋</h1>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">What would you like to order today?</p>
        </div>
        <div class="banner-container">
            <div class="slider-track" id="banner-slider">
                ${banners.map(b => `
                    <div class="slide">
                        <img src="${b.image}" alt="${b.title}" class="banner-img">
                        <div class="banner-overlay">
                            <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 8px;">${b.title}</h2>
                            <p style="font-size: 1rem; opacity: 0.9; margin-bottom: 16px;">${b.subtitle}</p>
                            <button class="btn-primary" style="width: max-content; padding: 0.5rem 1.5rem;" onclick="${b.action}">${b.btnText}</button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="slider-dots">
                ${banners.map((_, i) => `<div class="dot ${i === 0 ? 'active' : ''}" onclick="app.goToSlide(${i})"></div>`).join('')}
            </div>
        </div>
        
        <div class="section-title">
            <span>Explore Categories</span>
        </div>
        <div class="categories-grid">
            ${categories.map(c => Components.CategoryCard(c)).join('')}
        </div>

        ${categories.map(category => {
        const catProducts = products.filter(p => p.categoryId === category.id);
        if (catProducts.length === 0) return '';

        return `
                <div class="section-title" style="margin-top: var(--space-5);">
                    <span>${category.name}</span>
                    <span class="view-all cursor-pointer" onclick="app.navigate('category', '${category.id}')">See All <i class="fa-solid fa-chevron-right"></i></span>
                </div>
                <div class="products-grid">
                    ${catProducts.slice(0, 4).map(p => {
            const cartItem = cart.items.find(item => item.id === p.id);
            const isWishlisted = wishlist.includes(p.id);
            return Components.ProductCard(p, cartItem ? cartItem.qty : 0, isWishlisted);
        }).join('')}
                </div>
            `;
    }).join('')}
    `,

    // About Us View
    AboutUsView: () => `
        <div class="section-title">
            <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('home')"></i> &nbsp; About Us</span>
        </div>
        <div style="background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); padding: var(--space-5); max-width: 800px; margin: 0 auto; line-height: 1.6;">
            <div style="text-align: center; margin-bottom: var(--space-4);">
                <i class="fa-solid fa-leaf text-primary" style="font-size: 3rem; margin-bottom: var(--space-2);"></i>
                <h1 style="color: var(--primary);">ZepGrocery</h1>
                <p class="text-secondary">Groceries delivered in 10 minutes.</p>
            </div>
            
            <h3 style="margin-bottom: var(--space-2);">Our Mission</h3>
            <p class="text-secondary" style="margin-bottom: var(--space-4);">
                At ZepGrocery, our mission is to revolutionize the way people shop for their daily needs. We believe that buying groceries should be fast, seamless, and absolutely hassle-free. By leveraging cutting-edge technology and a hyper-local delivery network, we ensure your essentials reach your doorstep in just 10 minutes.
            </p>

            <h3 style="margin-bottom: var(--space-2);">Why Choose Us?</h3>
            <ul style="padding-left: var(--space-4); margin-bottom: var(--space-4);">
                <li style="margin-bottom: 8px;"><strong>Lightning Fast Delivery:</strong> We value your time. Order now, get it in 10 minutes.</li>
                <li style="margin-bottom: 8px;"><strong>Freshness Guaranteed:</strong> We source the freshest fruits, vegetables, and daily essentials locally.</li>
                <li style="margin-bottom: 8px;"><strong>Wide Assortment:</strong> From daily dairy to exotic snacks, we have everything you need.</li>
            </ul>

            <div style="background: var(--bg-main); padding: var(--space-4); border-radius: var(--radius-md); text-align: center; margin-top: var(--space-5);">
                <h4 style="margin-bottom: var(--space-2);">Contact Us</h4>
                <p class="text-secondary" style="font-size: 0.9rem;">Email: support@zepgrocery.com <br> Phone: +1 800 123 4567</p>
            </div>
        </div>
    `,

    // Wishlist View
    WishlistView: (wishlist) => {
        const wishlistedProducts = products.filter(p => wishlist.includes(p.id));
        return `
            <div class="section-title">
                <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('home')"></i> &nbsp; My Wishlist ❤️</span>
            </div>
            ${wishlistedProducts.length === 0 ? `
                <div style="text-align: center; padding: 4rem 2rem; background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); animation: fadeIn 0.4s;">
                    <i class="fa-solid fa-heart-circle-xmark" style="font-size: 4rem; color: var(--text-muted); opacity: 0.3; margin-bottom: 1.5rem;"></i>
                    <h2 style="margin-bottom: 0.5rem;">Your Wishlist is Empty</h2>
                    <p class="text-secondary" style="margin-bottom: 2rem;">Save items you like to find them easily later!</p>
                    <button class="btn-primary" style="margin: 0 auto;" onclick="app.navigate('all-products')">Explore Products</button>
                </div>
            ` : `
                <div class="products-grid">
                    ${wishlistedProducts.map(p => {
            const cartItem = cart.items.find(item => item.id === p.id);
            return Components.ProductCard(p, cartItem ? cartItem.qty : 0, true);
        }).join('')}
                </div>
            `}
        `;
    },

    // Sorting Bar Component
    SortingBar: (currentSort = 'default') => `
        <div class="sorting-bar" style="display: flex; gap: var(--space-3); margin-bottom: var(--space-4); overflow-x: auto; padding-bottom: 5px; scrollbar-width: none;">
            <button class="chip ${currentSort === 'default' ? 'active' : ''}" onclick="app.setSort('default')">Popular</button>
            <button class="chip ${currentSort === 'price-low' ? 'active' : ''}" onclick="app.setSort('price-low')">Price: Low to High</button>
            <button class="chip ${currentSort === 'price-high' ? 'active' : ''}" onclick="app.setSort('price-high')">Price: High to Low</button>
            <button class="chip ${currentSort === 'fast-delivery' ? 'active' : ''}" onclick="app.setSort('fast-delivery')">Fastest Delivery</button>
        </div>
    `,

    // Search Suggestions Dropdown
    SearchSuggestions: (query) => {
        if (!query || query.length < 2) return '';
        const matches = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5);
        if (matches.length === 0) return '';
        return `
            <div class="search-suggestions">
                ${matches.map(p => `
                    <div class="suggestion-item" onclick="app.navigate('product', '${p.id}')">
                        <img src="${p.image}" alt="${p.name}">
                        <span>${p.name}</span>
                    </div>
                `).join('')}
                <div class="suggestion-footer" onclick="app.navigate('search', '${query}')">See all results for "${query}"</div>
            </div>
        `;
    },

    // Render Cart Item
    CartItem: (product, qty) => `
        <div class="cart-item">
            <img src="${product.image}" alt="${product.name}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-name">${product.name}</div>
                <div class="product-weight" style="margin-bottom: 4px;">${product.weight}</div>
                <div class="cart-item-price">₹${product.price * qty}</div>
            </div>
            <div class="qty-control">
                <button class="qty-btn" onclick="cart.updateItem('${product.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                <span class="qty-count">${qty}</span>
                <button class="qty-btn" onclick="cart.updateItem('${product.id}', 1)"><i class="fa-solid fa-plus"></i></button>
            </div>
        </div>
    `,

    // Product Detail View
    ProductDetailView: (product, cartQty) => `
        <div class="section-title">
            <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('home')"></i> &nbsp; Product Details</span>
        </div>
        <div style="background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); overflow: hidden; display: flex; flex-direction: column; md:flex-direction: row; max-width: 800px; margin: 0 auto;">
            <div style="padding: var(--space-5); text-align: center; background: var(--bg-main); border-bottom: 1px solid var(--border-color); flex: 1;">
                <img src="${product.image}" alt="${product.name}" style="height: 300px; object-fit: contain; margin: 0 auto;">
            </div>
            <div style="padding: var(--space-5); flex: 1;">
                <div class="product-time" style="margin-bottom: var(--space-3);"><i class="fa-regular fa-clock"></i> ${product.time}</div>
                <h1 style="font-size: 1.5rem; margin-bottom: var(--space-2);">${product.name}</h1>
                <div class="text-secondary" style="margin-bottom: var(--space-4);">${product.weight}</div>
                
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-5); padding-bottom: var(--space-4); border-bottom: 1px solid var(--border-color);">
                    <div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--text-primary);">₹${product.price}</div>
                        ${product.mrp > product.price ? `<div class="product-mrp">MRP ₹${product.mrp}</div> <div class="text-success" style="font-size: 0.85rem; font-weight: 600; margin-top: 4px;">Save ₹${product.mrp - product.price}</div>` : ''}
                    </div>
                    <div>
                        ${cartQty === 0
            ? `<button class="btn-primary" style="padding: 0.8rem 2rem; font-size: 1.1rem;" onclick="cart.addItem('${product.id}')">Add to Cart</button>`
            : `<div class="qty-control" style="font-size: 1.2rem;">
                                <button class="qty-btn" style="width: 40px; height: 45px;" onclick="cart.updateItem('${product.id}', -1)"><i class="fa-solid fa-minus"></i></button>
                                <span class="qty-count" style="padding: 0 15px;">${cartQty}</span>
                                <button class="qty-btn" style="width: 40px; height: 45px;" onclick="cart.updateItem('${product.id}', 1)"><i class="fa-solid fa-plus"></i></button>
                               </div>`
        }
                    </div>
                </div>

                <div style="margin-bottom: var(--space-4);">
                    <h3 style="margin-bottom: var(--space-2); font-size: 1rem;">Product Details</h3>
                    <p class="text-secondary" style="font-size: 0.9rem; line-height: 1.6;">
                        High quality ${product.name} sourced locally and delivered fresh to your doorstep in ${product.time}. 
                        Best before 3 days from delivery. Keep refrigerated.
                    </p>
                </div>
            </div>
        </div>
    `,

    // Terms & Policy View
    TermsView: () => `
        <div class="section-title">
            <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('home')"></i> &nbsp; Terms & Policy</span>
        </div>
        <div style="background: var(--bg-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); padding: var(--space-5); max-width: 800px; margin: 0 auto; line-height: 1.6;">
            <div style="margin-bottom: var(--space-4);">
                <h3 style="color: var(--primary); margin-bottom: var(--space-2);">1. Delivery Guarantee</h3>
                <p class="text-secondary">We strive to deliver all orders within 10 minutes. However, during peak hours or extreme weather, delivery may take up to 20-30 minutes. You will be notified of any delays.</p>
            </div>

            <div style="margin-bottom: var(--space-4);">
                <h3 style="color: var(--primary); margin-bottom: var(--space-2);">2. Cancellation Policy</h3>
                <p class="text-secondary">Orders can be cancelled within 1 minute of placement for a full refund. Once the order is "Packing" or "Out for Delivery," cancellations are not permitted.</p>
            </div>

            <div style="margin-bottom: var(--space-4);">
                <h3 style="color: var(--primary); margin-bottom: var(--space-2);">3. Returns & Refunds</h3>
                <p class="text-secondary">Fresh products (fruits, vegetables, dairy) can only be returned at the time of delivery if they are damaged. For other items, please contact support within 24 hours.</p>
            </div>

            <div style="margin-bottom: var(--space-4);">
                <h3 style="color: var(--primary); margin-bottom: var(--space-2);">4. Privacy Policy</h3>
                <p class="text-secondary">Your data is safe with us. We only use your location and contact details to ensure a smooth delivery experience. We never sell your data to third parties.</p>
            </div>

            <div style="background: var(--bg-main); padding: var(--space-4); border-radius: var(--radius-md); text-align: center; margin-top: var(--space-5);">
                <p class="text-secondary" style="font-size: 0.85rem;">Last Updated: April 2026</p>
            </div>
        </div>
    `
};
