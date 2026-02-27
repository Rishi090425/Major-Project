# Stock Market Dashboard - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Prerequisites Setup

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get your connection string

2. **Get Stock API Key**
   - Visit https://www.alphavantage.co (or Finnhub)
   - Sign up for free
   - Copy your API key

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file and add:
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
STOCK_API_KEY=your_alpha_vantage_api_key
STOCK_API_BASE_URL=https://www.alphavantage.co/query
PORT=5000
NODE_ENV=development

# Start backend server
npm run dev
```

**Server should run on:** `http://localhost:5000`

### Step 3: Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

**Application should open at:** `http://localhost:3000`

### Step 4: Test the Application

1. **Create Account**
   - Go to http://localhost:3000/signup
   - Sign up with any credentials

2. **Test User Features**
   - Search for stock: "AAPL"
   - View stock details
   - Add to Watchlist
   - Submit Buy/Sell Request

3. **Test Admin Features**
   - In MongoDB, update your user role from "user" to "admin"
   - Navigate to http://localhost:3000/admin
   - View pending transactions
   - Approve/reject transactions

---

## 📁 File Structure Overview

### Backend Files You Need to Understand:

- **server.js** - Main entry point, sets up Express server
- **config/db.js** - MongoDB connection
- **models/User.js** - User schema with password hashing
- **models/Transaction.js** - Transaction schema
- **controllers/** - Business logic for each feature
- **routes/** - API endpoints
- **middleware/** - Auth & Admin validation

### Frontend Files You Need to Understand:

- **context/AuthContext.jsx** - User authentication state
- **context/ThemeContext.jsx** - Dark/Light mode state
- **pages/** - Page components (Dashboard, Trading, etc.)
- **components/** - Reusable UI components
- **services/api.js** - All API calls to backend

---

## 🔑 Key Concepts Covered

### Backend Concepts:
- ✅ JWT Token Generation & Validation
- ✅ Password Hashing with bcrypt
- ✅ MongoDB Schema Design
- ✅ Role-Based Authorization (Middleware)
- ✅ External API Integration
- ✅ Error Handling
- ✅ CORS Configuration

### Frontend Concepts:
- ✅ React Context API (2 contexts as required)
- ✅ Protected Routes
- ✅ Form Handling & Validation
- ✅ API Error Handling
- ✅ Local Storage for Persistence
- ✅ Responsive Design
- ✅ Dark/Light Mode Toggle

---

## 🎯 Important Testing Scenarios

### Scenario 1: Signup & Login
```
1. Signup page → Create account
2. Auto-login on signup
3. Dashboard loads
4. Logout → Redirect to login
```

### Scenario 2: Stock Trading
```
1. Search stock (AAPL)
2. View stock details
3. Submit buy request (quantity=10, price=$150)
4. Check transaction history (status: pending)
```

### Scenario 3: Admin Approval
```
1. Login as admin (role:"admin" in DB)
2. Go to /admin panel
3. See pending transactions
4. Click Approve/Reject
5. Verify user sees updated status
```

### Scenario 4: Watchlist
```
1. Add stock to watchlist (♡ button)
2. Navbar shows count
3. Go to /watchlist page
4. Remove stock
5. Count updates in navbar
```

---

## 🛠️ Debugging Tips

### Backend Not Working?
```bash
# Check if MongoDB is connected
# Look for: "MongoDB connected successfully" in console

# Check if API key is valid
# Try the API key in browser: https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=AAPL&apikey=YOUR_KEY
```

### Frontend Not Connecting to Backend?
```javascript
// Check Network tab in DevTools
// API calls should go to http://localhost:5000/api
// Check .env file: VITE_API_URL=http://localhost:5000/api
```

### Stocks Not Loading?
```
1. Check stock symbol is uppercase (AAPL, not aapl)
2. Check API key rate limit (5 calls/min)
3. Wait a minute and try again
4. Try different stock symbol
```

---

## 📝 Code You Should Understand

### How JWT Authentication Works (Backend)
```javascript
// Login endpoint generates token:
const token = jwt.sign(
  { id: user._id, username: user.username, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// Frontend stores it:
localStorage.setItem('token', token);

// Every request sends it:
headers.Authorization = `Bearer ${token}`;

// Backend validates it:
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

### How Context API Works (Frontend)
```javascript
// Create context in AuthContext.jsx
const AuthContext = createContext();

// Wrap app with provider
<AuthProvider>
  <App />
</AuthProvider>

// Use anywhere with hook
const { user, token, login, logout } = useAuth();
```

### How Protected Routes Work
```javascript
// Check token before rendering
<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>

// If no token → redirects to /login
// If admin route but user role → redirects to /dashboard
```

---

## 🚀 What's Next After Building?

1. **Test Everything Thoroughly**
   - All signup/login flows
   - All transaction states
   - Admin approval system
   - Dark mode toggle
   - Mobile responsiveness

2. **Deploy (Optional for Learning)**
   - Backend on Render/Railway
   - Frontend on Vercel/Netlify
   - Update API URL in production

3. **Enhancements You Could Add**
   - Email verification
   - Transaction history charts
   - User profile page
   - Stock favorites/recommendations
   - Real-time notifications

---

## ❓ Common Questions

**Q: Can I use different API?**
A: Yes! Any stock API works (Finnhub, IEX Cloud, etc.). Just update controllers.

**Q: Can I change the database?**
A: Not for this project - MongoDB Atlas is required per specifications.

**Q: How do I make an admin account?**
A: Create user, then in MongoDB change `role` field to "admin".

**Q: How do I test without real money?**
A: Everything is mock - no real transactions. Admin just approves/rejects requests.

**Q: Are the API keys exposed to frontend?**
A: No! All API calls go through backend. Frontend never sees API keys.

---

## 📚 Learning Resources

- JWT Explanation: https://jwt.io/
- MongoDB Atlas: https://docs.atlas.mongodb.com/
- React Context: https://react.dev/reference/react/useContext
- Express.js: https://expressjs.com/
- Vite: https://vitejs.dev/

---

## ✅ Checklist Before Submission

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can signup and login
- [ ] Can search stocks
- [ ] Can submit buy/sell requests
- [ ] Admin can approve/reject
- [ ] Watchlist functionality works
- [ ] Dark mode toggles properly
- [ ] All routes are protected
- [ ] Error messages display correctly
- [ ] Code is well-commented
- [ ] No API keys exposed in frontend
- [ ] Database has test data
- [ ] Can explain every file

---

Good luck with your capstone project! Remember: **Write your own code and understand every line.** 🎓
