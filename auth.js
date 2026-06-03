// Mock Authentication System using LocalStorage

const auth = {
    currentUser: null,

    init() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }
        this.updateAuthUI();
    },

    login(email, password) {
        // Mock login
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.updateAuthUI();
            app.showToast('Login successful!');
            app.navigate('home');
            return true;
        } else {
            app.showToast('Invalid email or password');
            return false;
        }
    },

    signup(name, email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        if (users.find(u => u.email === email)) {
            app.showToast('Email already exists');
            return false;
        }

        const newUser = {
            id: 'u_' + Date.now(),
            name,
            email,
            password,
            addresses: [],
            orders: [],
            points: 100 // Welcome points
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Auto login
        this.currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        
        this.updateAuthUI();
        app.showToast('Account created successfully!');
        app.navigate('home');
        return true;
    },

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateAuthUI();
        app.showToast('Logged out successfully');
        app.navigate('home');
    },

    updateAuthUI() {
        // Update user profile button icon or text if needed
        const profileBtn = document.getElementById('user-profile-btn');
        const nameDisplay = document.getElementById('header-user-name');
        
        if (profileBtn) {
            if (this.currentUser) {
                profileBtn.innerHTML = '<i class="fa-solid fa-user-check" style="color: var(--primary);"></i>';
                if (nameDisplay) nameDisplay.textContent = this.currentUser.name;
            } else {
                profileBtn.innerHTML = '<i class="fa-solid fa-user"></i>';
                if (nameDisplay) nameDisplay.textContent = '';
            }
        }
    },

    saveUsers() {
        if (this.currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            
            // Also update in the main users list
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const index = users.findIndex(u => u.id === this.currentUser.id);
            if (index > -1) {
                users[index] = this.currentUser;
                localStorage.setItem('users', JSON.stringify(users));
            }
        }
    }
};

// Expose Auth Views for App.js
const AuthViews = {
    LoginView: () => `
        <div class="auth-container" style="max-width: 400px; margin: 0 auto; background: var(--bg-card); padding: var(--space-5); border-radius: var(--radius-lg); box-shadow: var(--shadow-md);">
            <div style="text-align: center; margin-bottom: var(--space-4);">
                <h2 style="color: var(--primary); margin-bottom: var(--space-2);">Welcome Back</h2>
                <p class="text-secondary">Login to your ZepGrocery account</p>
            </div>
            <form id="login-form" onsubmit="event.preventDefault(); auth.login(document.getElementById('email').value, document.getElementById('password').value);">
                <div style="margin-bottom: var(--space-3);">
                    <label style="display: block; margin-bottom: var(--space-1); font-weight: 500; font-size: 0.9rem;">Email Address</label>
                    <input type="email" id="email" required style="width: 100%; padding: 0.8rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-main); color: var(--text-primary); outline: none;">
                </div>
                <div style="margin-bottom: var(--space-4);">
                    <label style="display: block; margin-bottom: var(--space-1); font-weight: 500; font-size: 0.9rem;">Password</label>
                    <input type="password" id="password" required style="width: 100%; padding: 0.8rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-main); color: var(--text-primary); outline: none;">
                </div>
                <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; padding: 1rem; font-size: 1.1rem; margin-bottom: var(--space-3);">Login</button>
            </form>
            <div style="text-align: center; font-size: 0.9rem; color: var(--text-secondary);">
                Don't have an account? <span class="text-primary cursor-pointer" style="font-weight: 600;" onclick="app.navigate('signup')">Sign Up</span>
            </div>
        </div>
    `,

    SignupView: () => `
        <div class="auth-container" style="max-width: 400px; margin: 0 auto; background: var(--bg-card); padding: var(--space-5); border-radius: var(--radius-lg); box-shadow: var(--shadow-md);">
            <div style="text-align: center; margin-bottom: var(--space-4);">
                <h2 style="color: var(--primary); margin-bottom: var(--space-2);">Create Account</h2>
                <p class="text-secondary">Join ZepGrocery today</p>
            </div>
            <form id="signup-form" onsubmit="event.preventDefault(); auth.signup(document.getElementById('name').value, document.getElementById('email').value, document.getElementById('password').value);">
                <div style="margin-bottom: var(--space-3);">
                    <label style="display: block; margin-bottom: var(--space-1); font-weight: 500; font-size: 0.9rem;">Full Name</label>
                    <input type="text" id="name" required style="width: 100%; padding: 0.8rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-main); color: var(--text-primary); outline: none;">
                </div>
                <div style="margin-bottom: var(--space-3);">
                    <label style="display: block; margin-bottom: var(--space-1); font-weight: 500; font-size: 0.9rem;">Email Address</label>
                    <input type="email" id="email" required style="width: 100%; padding: 0.8rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-main); color: var(--text-primary); outline: none;">
                </div>
                <div style="margin-bottom: var(--space-4);">
                    <label style="display: block; margin-bottom: var(--space-1); font-weight: 500; font-size: 0.9rem;">Password</label>
                    <input type="password" id="password" required minlength="6" style="width: 100%; padding: 0.8rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-main); color: var(--text-primary); outline: none;">
                </div>
                <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; padding: 1rem; font-size: 1.1rem; margin-bottom: var(--space-3);">Sign Up</button>
            </form>
            <div style="text-align: center; font-size: 0.9rem; color: var(--text-secondary);">
                Already have an account? <span class="text-primary cursor-pointer" style="font-weight: 600;" onclick="app.navigate('login')">Login</span>
            </div>
        </div>
    `,

    ProfileView: (user) => `
        <div class="section-title">My Profile</div>
        <div style="display: grid; grid-template-columns: 1fr; gap: var(--space-4);">
            <div style="background: var(--bg-card); padding: var(--space-4); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); display: flex; align-items: center; gap: var(--space-4);">
                <div style="width: 80px; height: 80px; background: var(--primary-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--primary); font-size: 2.5rem; font-weight: 700;">
                    ${user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h2 style="margin-bottom: 4px;">${user.name}</h2>
                    <p class="text-secondary">${user.email}</p>
                </div>
                <div style="margin-left: auto; text-align: right;">
                    <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase;">ZepPoints</div>
                    <div style="font-size: 1.5rem; font-weight: 800; color: var(--primary);"><i class="fa-solid fa-coins"></i> ${user.points || 0}</div>
                </div>
            </div>

            <div style="background: var(--bg-card); padding: var(--space-4); border-radius: var(--radius-md); box-shadow: var(--shadow-sm);">
                <h3 style="margin-bottom: var(--space-3); display: flex; justify-content: space-between; align-items: center;">
                    Saved Addresses
                    <button class="btn-icon" style="background: var(--primary-light); color: var(--primary);"><i class="fa-solid fa-plus"></i></button>
                </h3>
                <div style="border: 1px solid var(--border-color); padding: var(--space-3); border-radius: var(--radius-md);">
                    <div style="font-weight: bold; margin-bottom: 4px;"><i class="fa-solid fa-house"></i> Home</div>
                    <div class="text-secondary" style="font-size: 0.85rem; margin-bottom: var(--space-2);">123 React Street, JavaScript City, Web 404</div>
                    <div style="display: flex; gap: var(--space-2);">
                        <span class="text-primary cursor-pointer" style="font-size: 0.85rem; font-weight: 600;">Edit</span>
                        <span class="text-primary cursor-pointer" style="font-size: 0.85rem; font-weight: 600;">Delete</span>
                    </div>
                </div>
            </div>

            <div style="background: var(--bg-card); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); overflow: hidden;">
                <div class="cursor-pointer" style="padding: var(--space-4); border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;" onclick="app.navigate('admin')">
                    <div style="font-weight: 600;"><i class="fa-solid fa-shield-halved" style="width: 24px; color: var(--text-secondary);"></i> Admin Dashboard</div>
                    <i class="fa-solid fa-chevron-right text-secondary"></i>
                </div>
                <div class="cursor-pointer" style="padding: var(--space-4); border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;" onclick="app.navigate('orders')">
                    <div style="font-weight: 600;"><i class="fa-solid fa-box-open" style="width: 24px; color: var(--text-secondary);"></i> My Orders</div>
                    <i class="fa-solid fa-chevron-right text-secondary"></i>
                </div>
                <div class="cursor-pointer" style="padding: var(--space-4); display: flex; justify-content: space-between; align-items: center;" onclick="auth.logout()">
                    <div style="font-weight: 600; color: #E53935;"><i class="fa-solid fa-right-from-bracket" style="width: 24px;"></i> Logout</div>
                </div>
            </div>
        </div>
    `
};
