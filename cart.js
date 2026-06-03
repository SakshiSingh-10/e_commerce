// Cart state management

const cart = {
    items: [], // Array of { id, qty }
    appliedCoupon: null,
    discountAmount: 0,
    pointsApplied: 0,
    
    // Available Mock Coupons
    coupons: {
        'WELCOME50': { type: 'fixed', value: 50, minTotal: 200 },
        'SAVE20': { type: 'percent', value: 20, maxDiscount: 100, minTotal: 300 },
        'ZEPTO100': { type: 'fixed', value: 100, minTotal: 500 }
    },
    
    init() {
        // Load cart from local storage
        this.items = JSON.parse(localStorage.getItem('cart') || '[]');
        this.render();
    },
    
    addItem(productId) {
        const existing = this.items.find(item => item.id === productId);
        if (existing) {
            existing.qty += 1;
        } else {
            this.items.push({ id: productId, qty: 1 });
        }
        app.showToast('Item added to cart');
        this.validateCoupon();
        this.save();
        this.render();
        app.renderCurrentView();
    },
    
    updateItem(productId, change) {
        const itemIndex = this.items.findIndex(item => item.id === productId);
        if (itemIndex > -1) {
            this.items[itemIndex].qty += change;
            if (this.items[itemIndex].qty <= 0) {
                this.items.splice(itemIndex, 1);
            }
            this.validateCoupon();
            this.save();
            this.render();
            app.renderCurrentView();
        }
    },
    
    applyCoupon(code) {
        if (!code) return;
        code = code.toUpperCase();
        
        const total = this.getTotal();
        const coupon = this.coupons[code];
        const msgEl = document.getElementById('coupon-message');
        
        if (!coupon) {
            this.showCouponMessage('Invalid coupon code', 'error');
            return;
        }
        
        if (total < coupon.minTotal) {
            this.showCouponMessage(`Minimum order value should be ₹${coupon.minTotal}`, 'error');
            return;
        }
        
        this.appliedCoupon = code;
        this.validateCoupon();
        this.showCouponMessage(`Coupon '${code}' applied successfully!`, 'success');
        this.render();
        app.renderCurrentView(); // Re-render if in checkout view
    },
    
    showCouponMessage(msg, type) {
        const msgEl = document.getElementById('coupon-message');
        msgEl.textContent = msg;
        msgEl.style.display = 'block';
        msgEl.style.color = type === 'success' ? 'var(--success)' : '#E53935';
    },
    
    validateCoupon() {
        if (!this.appliedCoupon) {
            this.discountAmount = 0;
            return;
        }
        
        const total = this.getTotal();
        const coupon = this.coupons[this.appliedCoupon];
        
        if (total < coupon.minTotal) {
            this.appliedCoupon = null;
            this.discountAmount = 0;
            this.showCouponMessage('Coupon removed: min cart value not met.', 'error');
            return;
        }
        
        if (coupon.type === 'fixed') {
            this.discountAmount = coupon.value;
        } else if (coupon.type === 'percent') {
            let discount = (total * coupon.value) / 100;
            if (discount > coupon.maxDiscount) discount = coupon.maxDiscount;
            this.discountAmount = discount;
        }
    },
    
    getTotal() {
        return this.items.reduce((total, item) => {
            const product = products.find(p => p.id === item.id);
            return total + (product ? product.price * item.qty : 0);
        }, 0);
    },
    
    getFinalTotal() {
        return Math.max(0, this.getTotal() - this.discountAmount - this.pointsApplied);
    },

    redeemPoints() {
        if (!auth.currentUser) {
            app.showToast('Login to use ZepPoints');
            return;
        }
        if (auth.currentUser.points <= 0) {
            app.showToast('You have 0 points');
            return;
        }
        
        // 1 point = ₹1 discount (up to 50% of order value)
        const maxRedeemable = Math.floor(this.getTotal() * 0.5);
        const pointsToUse = Math.min(auth.currentUser.points, maxRedeemable);
        
        this.pointsApplied = pointsToUse;
        app.showToast(`Applied ₹${pointsToUse} discount from ZepPoints! 🪙`);
        this.render();
    },
    
    getCount() {
        return this.items.reduce((total, item) => total + item.qty, 0);
    },
    
    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    },
    
    render() {
        const count = this.getCount();
        const itemTotal = this.getTotal();
        const finalTotal = this.getFinalTotal();
        
        // Update header badges
        document.querySelectorAll('.cart-count, .cart-badge').forEach(el => {
            el.textContent = count;
            // Hide badge if 0
            if (el.classList.contains('cart-badge')) {
                el.style.display = count > 0 ? 'flex' : 'none';
            }
        });
        
        // Update header total
        document.querySelector('.cart-total').textContent = `₹${finalTotal}`;
        
        // Update sidebar cart items
        const container = document.getElementById('cart-items-container');
        if (count === 0) {
            container.innerHTML = `
                <div class="empty-cart-message">
                    <i class="fa-solid fa-basket-shopping" style="font-size: 3rem; opacity: 0.3; margin-bottom: 1rem; display: block;"></i>
                    <p>Your cart is empty</p>
                    <button class="btn-primary" style="margin-top: 1rem;" onclick="document.getElementById('close-cart').click()">Start Shopping</button>
                </div>
            `;
            document.querySelector('.cart-footer').style.display = 'none';
            this.appliedCoupon = null;
            this.discountAmount = 0;
            this.pointsApplied = 0;
        } else {
            document.querySelector('.cart-footer').style.display = 'block';
            container.innerHTML = this.items.map(item => {
                const product = products.find(p => p.id === item.id);
                return Components.CartItem(product, item.qty);
            }).join('');
        }
        
        // Update bill details
        document.getElementById('cart-item-total').textContent = `₹${itemTotal}`;
        
        const discountRow = document.getElementById('cart-discount-row');
        if (this.discountAmount > 0) {
            discountRow.style.display = 'flex';
            document.getElementById('cart-discount-amount').textContent = `-₹${this.discountAmount}`;
        } else {
            discountRow.style.display = 'none';
        }

        const pointsRow = document.getElementById('cart-points-row');
        if (this.pointsApplied > 0) {
            pointsRow.style.display = 'flex';
            document.getElementById('cart-points-amount').textContent = `-₹${this.pointsApplied}`;
        } else {
            pointsRow.style.display = 'none';
        }
        
        document.getElementById('cart-final-total').textContent = `₹${finalTotal}`;
    }
};
