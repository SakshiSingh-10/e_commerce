// Admin Panel Logic

const AdminViews = {
    Dashboard: () => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        let totalSales = 0;
        let totalOrders = 0;
        users.forEach(u => {
            if (u.orders) {
                totalOrders += u.orders.length;
                u.orders.forEach(o => totalSales += o.total);
            }
        });

        return `
            <div class="section-title">
                <span>Admin Dashboard 🚀</span>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--space-4); margin-bottom: var(--space-6);">
                <div style="background: linear-gradient(135deg, var(--primary), #8A2BE2); color: white; padding: var(--space-5); border-radius: var(--radius-lg); box-shadow: var(--shadow-md);">
                    <div style="opacity: 0.8; font-size: 0.9rem; margin-bottom: 8px;">Total Revenue</div>
                    <div style="font-size: 2rem; font-weight: 800;">₹${totalSales.toLocaleString()}</div>
                    <div style="margin-top: 10px; font-size: 0.8rem; background: rgba(255,255,255,0.2); width: max-content; padding: 2px 10px; border-radius: 20px;">+12% from last month</div>
                </div>
                <div style="background: white; padding: var(--space-5); border-radius: var(--radius-lg); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);">
                    <div style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 8px;">Total Orders</div>
                    <div style="font-size: 2rem; font-weight: 800; color: var(--text-primary);">${totalOrders}</div>
                    <div style="color: var(--success); font-size: 0.8rem; font-weight: 600; margin-top: 10px;"><i class="fa-solid fa-arrow-up"></i> 8 new today</div>
                </div>
                <div style="background: white; padding: var(--space-5); border-radius: var(--radius-lg); border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);">
                    <div style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 8px;">Total Customers</div>
                    <div style="font-size: 2rem; font-weight: 800; color: var(--text-primary);">${users.length}</div>
                    <div style="color: var(--primary); font-size: 0.8rem; font-weight: 600; margin-top: 10px;"><i class="fa-solid fa-user-plus"></i> 2 new today</div>
                </div>
            </div>

            <h3 style="margin-bottom: var(--space-4);">Quick Management</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-4);">
                <div class="admin-card" onclick="app.navigate('admin-products')">
                    <i class="fa-solid fa-box-open" style="color: var(--primary);"></i>
                    <h4>Products</h4>
                    <p>${products.length} Items</p>
                </div>
                <div class="admin-card" onclick="app.navigate('admin-orders')">
                    <i class="fa-solid fa-receipt" style="color: var(--accent);"></i>
                    <h4>Orders</h4>
                    <p>Process Delivery</p>
                </div>
                <div class="admin-card" onclick="app.navigate('admin-users')">
                    <i class="fa-solid fa-user-gear" style="color: var(--success);"></i>
                    <h4>Users</h4>
                    <p>Permissions</p>
                </div>
            </div>
        `;
    },

    ProductsList: () => `
        <div class="section-title">
            <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('admin')"></i> &nbsp; Manage Products</span>
            <button class="btn-primary" style="font-size: 0.85rem; padding: 0.4rem 0.8rem;" onclick="admin.showAddProduct()">+ Add Product</button>
        </div>
        <div style="background: var(--bg-card); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; text-align: left;">
                <thead>
                    <tr style="border-bottom: 1px solid var(--border-color); background: var(--bg-main);">
                        <th style="padding: var(--space-3);">Image</th>
                        <th style="padding: var(--space-3);">Name</th>
                        <th style="padding: var(--space-3);">Price</th>
                        <th style="padding: var(--space-3);">Stock</th>
                        <th style="padding: var(--space-3);">Action</th>
                    </tr>
                </thead>
                <tbody>
                    ${products.map(p => `
                        <tr style="border-bottom: 1px solid var(--border-color);">
                            <td style="padding: var(--space-2) var(--space-3);">
                                <img src="${p.image}" style="width: 40px; height: 40px; object-fit: contain; border-radius: var(--radius-sm);">
                            </td>
                            <td style="padding: var(--space-2) var(--space-3); font-weight: 500;">${p.name}</td>
                            <td style="padding: var(--space-2) var(--space-3);">₹${p.price} <del class="text-muted" style="font-size: 0.8rem;">₹${p.mrp}</del></td>
                            <td style="padding: var(--space-2) var(--space-3);"><span class="text-success">In Stock</span></td>
                            <td style="padding: var(--space-2) var(--space-3);">
                                <button class="btn-icon" style="width: 32px; height: 32px;" onclick="admin.deleteProduct('${p.id}')"><i class="fa-solid fa-trash" style="color: #E53935; font-size: 0.9rem;"></i></button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `,

    OrdersList: () => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        let allOrders = [];
        users.forEach(u => {
            if (u.orders) {
                u.orders.forEach(o => allOrders.push({ ...o, userName: u.name, userEmail: u.email }));
            }
        });
        allOrders.sort((a, b) => new Date(b.date) - new Date(a.date));

        return `
            <div class="section-title">
                <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('admin')"></i> &nbsp; Manage Orders</span>
            </div>
            ${allOrders.length === 0 ? '<p class="text-secondary text-center">No orders found.</p>' : `
                <div style="display: flex; flex-direction: column; gap: var(--space-3);">
                    ${allOrders.map(o => {
                        const orderTime = new Date(o.date).getTime();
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
                            <div style="background: var(--bg-card); padding: var(--space-4); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); display: flex; justify-content: space-between; align-items: center; border-left: 4px solid ${statusColor};">
                                <div>
                                    <div style="font-weight: 600; margin-bottom: 4px;">Order #${o.id}</div>
                                    <div class="text-secondary" style="font-size: 0.85rem; margin-bottom: 4px;"><i class="fa-solid fa-user"></i> ${o.userName}</div>
                                    <div class="text-secondary" style="font-size: 0.8rem;">${new Date(o.date).toLocaleString()}</div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-weight: 700; font-size: 1.1rem; margin-bottom: 4px;">₹${o.total}</div>
                                    <span style="background: ${statusBg}; color: ${statusColor}; padding: 2px 8px; border-radius: var(--radius-sm); font-size: 0.75rem; font-weight: 600;">${statusText}</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `}
        `;
    },

    UsersList: () => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        return `
            <div class="section-title">
                <span><i class="fa-solid fa-arrow-left cursor-pointer" onclick="app.navigate('admin')"></i> &nbsp; Manage Users</span>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: var(--space-4);">
                ${users.map(u => `
                    <div style="background: var(--bg-card); padding: var(--space-4); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); display: flex; align-items: center; gap: var(--space-3);">
                        <div style="width: 50px; height: 50px; background: var(--primary-light); color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold;">
                            ${u.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <div style="font-weight: 600;">${u.name}</div>
                            <div class="text-secondary" style="font-size: 0.85rem;">${u.email}</div>
                            <div style="font-size: 0.75rem; color: var(--primary); margin-top: 4px;">${u.orders ? u.orders.length : 0} Orders</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
};

const admin = {
    deleteProduct(id) {
        if (confirm('Are you sure you want to delete this product?')) {
            const index = products.findIndex(p => p.id === id);
            if (index > -1) {
                products.splice(index, 1);
                localStorage.setItem('products', JSON.stringify(products));
                app.showToast('Product deleted');
                app.renderCurrentView(); // Re-render the list
            }
        }
    },
    
    showAddProduct() {
        const name = prompt('Product Name:');
        if (!name) return;
        const price = prompt('Price (₹):');
        if (!price) return;
        const image = prompt('Image URL (leave blank for default):') || 'https://cdn-icons-png.flaticon.com/512/869/869636.png';
        
        const newProduct = {
            id: 'p' + Date.now(),
            categoryId: 'c1', // default
            name,
            weight: '1 pc',
            price: parseInt(price),
            mrp: parseInt(price) + 10,
            image,
            time: '10 MINS',
            discount: ''
        };
        
        products.push(newProduct);
        localStorage.setItem('products', JSON.stringify(products));
        app.showToast('Product added successfully');
        app.renderCurrentView();
    }
};
