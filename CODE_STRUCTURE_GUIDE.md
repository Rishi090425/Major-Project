# Code Structure & Learning Guide

This guide explains the architecture and key concepts in the Stock Market Dashboard project.

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React + Vite)              │
│  ┌─────────────────────────────────────────────────┐   │
│  │  React Components (Pages, Components)           │   │
│  │  ├── AuthContext (User State)                   │   │
│  │  ├── ThemeContext (Dark/Light Mode)             │   │
│  │  └── API Service Layer                          │   │
│  └─────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP/REST API
┌────────────────────▼────────────────────────────────────┐
│                 Backend (Express.js)                    │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Routes → Controllers → Models                  │   │
│  │  ├── Auth Routes (Signup, Login)                │   │
│  │  ├── Stock Routes (Search, Historical)          │   │
│  │  ├── Transaction Routes (CRUD)                  │   │
│  │  └── Watchlist Routes (Add, Remove)             │   │
│  │                                                 │   │
│  │  Middleware:                                    │   │
│  │  ├── Auth Middleware (JWT Verification)         │   │
│  │  └── Admin Middleware (Role Check)              │   │
│  └─────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────┘
                     │ MongoDB Driver
┌────────────────────▼────────────────────────────────────┐
│              MongoDB Atlas (Cloud Database)             │
│  ├── Users Collection                                   │
│  └── Transactions Collection                            │
└─────────────────────────────────────────────────────────┘

                     │ HTTP Request
┌────────────────────▼────────────────────────────────────┐
│          External Stock API (Alpha Vantage)             │
│  └── Returns real-time stock quotes and history        │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Backend File Structure Explained

### `server.js` - Entry Point
```javascript
// This is where Express server starts
// What happens here:
1. Load environment variables (.env)
2. Connect to MongoDB
3. Setup middleware (CORS, JSON parsing)
4. Register all routes
5. Start listening on PORT 5000
```

### `config/db.js` - Database Connection
```javascript
// Purpose: Establish connection to MongoDB Atlas
// Key function: connectDB()
// Ran once when server starts
// If connection fails, server exits with error code 1
```

### `models/User.js` - User Schema
```javascript
// Purpose: Define what a User looks like in database
// Fields:
{
  username: String (unique, 3 char min)
  email: String (unique)
  password: String (auto-hashed before save)
  role: String (user OR admin)
  watchlist: [String] (array of stock symbols)
  timestamps: (createdAt, updatedAt auto-added)
}

// Methods:
- comparePassword(passwordToCheck) → Boolean
  Used during login to verify password

// Hooks:
- pre('save'): Auto-hashes password before saving
```

### `models/Transaction.js` - Transaction Schema
```javascript
// Purpose: Define what a Transaction looks like
// Fields:
{
  userId: ObjectId (reference to User)
  symbol: String (stock symbol like AAPL)
  type: String (buy OR sell)
  quantity: Number (how many shares)
  pricePerShare: Number (price at time of transaction)
  totalAmount: Number (quantity * pricePerShare)
  status: String (pending, approved, OR rejected)
  comment: String (admin notes)
  timestamps: (createdAt, updatedAt)
}

// No methods - just data storage
```

### `middleware/authMiddleware.js` - JWT Verification
```javascript
// Purpose: Verify JWT token in request headers
// What it does:
1. Gets token from "Authorization: Bearer {token}"
2. Uses jwt.verify() to decode token
3. Checks if token is valid and not expired
4. If valid: stores user data in req.user and calls next()
5. If invalid: returns 401 Unauthorized

// Used on all protected routes
```

### `middleware/adminMiddleware.js` - Role Check
```javascript
// Purpose: Ensure only admins can access certain routes
// What it does:
1. Checks if req.user.role === 'admin'
2. If yes: calls next()
3. If no: returns 403 Forbidden

// Used AFTER authMiddleware on admin routes
// Order matters: authMiddleware → adminMiddleware
```

### `controllers/authController.js` - Authentication Logic
```javascript
// signup(req, res):
  1. Validate input fields
  2. Check if user already exists
  3. Create new user (password auto-hashed by model)
  4. Generate JWT token
  5. Return token + user data

// login(req, res):
  1. Find user by email
  2. Compare submitted password with stored hash
  3. Generate JWT token
  4. Return token + user data
```

### `controllers/stockController.js` - Stock API Integration
```javascript
// searchStock(req, res):
  1. Get stock symbol from query params
  2. Call Alpha Vantage API
  3. Parse response
  4. Return formatted stock data

// getHistoricalData(req, res):
  1. Get symbol and interval from query params
  2. Call Alpha Vantage API (TIME_SERIES_DAILY)
  3. Extract last N days of data
  4. Format for charting
  5. Return reversed data (oldest first)

// Important: API calls happen on BACKEND only
//            Frontend never calls external APIs directly
```

### `controllers/transactionController.js` - Trading Logic
```javascript
// createTransaction(req, res):
  1. Validate transaction data
  2. Calculate totalAmount
  3. Create transaction with status: "pending"
  4. Save to database
  5. Return transaction

// getAllPendingTransactions(req, res): [ADMIN ONLY]
  1. Find all transactions with status: "pending"
  2. Populate user info (username, email)
  3. Sort by newest first
  4. Return list

// approveTransaction(req, res): [ADMIN ONLY]
  1. Find transaction by ID
  2. Update status to "approved"
  3. Add comment
  4. Return updated transaction

// rejectTransaction(req, res): [ADMIN ONLY]
  Similar to approve but status = "rejected"

// getAllUsers(req, res): [ADMIN ONLY]
  1. Find all users with role: "user"
  2. Exclude passwords
  3. Return list
```

### `controllers/watchlistController.js` - Watchlist Operations
```javascript
// addToWatchlist(req, res):
  1. Get user ID from JWT token
  2. Find user
  3. Check if symbol already in watchlist
  4. If not: add to array
  5. Save user
  6. Return updated watchlist

// removeFromWatchlist(req, res):
  1. Get user ID from JWT token
  2. Find user
  3. Filter out the symbol
  4. Save user
  5. Return updated watchlist

// getWatchlist(req, res):
  1. Find user
  2. Return watchlist array
```

### `routes/` - API Endpoints
```javascript
// Each file maps HTTP methods to controllers

Example: authRoutes.js
  POST /api/auth/signup → authController.signup
  POST /api/auth/login → authController.login

Example: stockRoutes.js (all protected)
  GET /api/stocks/search → authMiddleware → stockController.searchStock
  GET /api/stocks/historical → authMiddleware → stockController.getHistoricalData

Example: transactionRoutes.js
  POST /api/transactions → authMiddleware → transactionController.createTransaction
  GET /api/transactions/pending → authMiddleware → adminMiddleware → getAllPending
```

---

## 🎨 Frontend File Structure Explained

### `context/AuthContext.jsx` - Authentication State
```javascript
// Purpose: Store GLOBAL user authentication state
// State variables:
- user: Current logged-in user object
- token: JWT token (stored in localStorage)
- loading: Whether app is still loading

// Methods:
- login(userData, token): Save user and token
- logout(): Clear user and token
- updateWatchlist(watchlist): Update user's watchlist

// Why needed:
- Any component can access user info without prop drilling
- One source of truth for authentication
- Persists across page refreshes
```

### `context/ThemeContext.jsx` - Dark/Light Mode
```javascript
// Purpose: Store GLOBAL theme preference
// State variables:
- isDarkMode: Boolean

// Methods:
- toggleTheme(): Switch between dark and light

// Why needed:
- All components automatically update styling
- Preference persists in localStorage
- Single theme object for entire app
```

### `pages/DashboardPage.jsx` - Main Dashboard
```javascript
// Purpose: Main page for searching and viewing stocks
// What happens:
1. User enters stock symbol
2. Call stockAPI.searchStock(symbol)
3. Display stock card with price, change, etc.
4. User can click card to go to details page

// Key component: StockCard
```

### `pages/StockDetailsPage.jsx` - Stock Detail View
```javascript
// Purpose: Show full stock details with chart and trading
// Features:
1. Display detailed stock information
2. Show price chart (historical data)
3. Add/Remove from watchlist
4. Submit buy/sell request

// What happens when buying:
1. User enters quantity and price
2. Calculate total amount (qty * price)
3. Submit transaction request
4. Backend stores as "pending"
5. Admin approves later
```

### `pages/UserPanelPage.jsx` - User's Transactions
```javascript
// Purpose: Show user their transaction history
// Shows:
- All user's past transactions
- Status of each (pending/approved/rejected)
- Filter by status

// Why separate from dashboard:
- Dashboard = search/browse
- UserPanel = view own trades
```

### `pages/AdminPanelPage.jsx` - Admin Control Center
```javascript
// Purpose: Admin controls all transactions and users
// Two tabs:
1. Pending Transactions
   - Shows all user requests
   - Admin can approve/reject
   - Shows user who made request

2. Users List
   - Shows all registered users
   - Shows their watchlist sizes
   - Shows join date

// Only accessible if role === "admin"
```

### `pages/WatchlistPage.jsx` - Saved Stocks
```javascript
// Purpose: Display user's saved stocks
// Features:
1. Fetch data for each stock in watchlist
2. Display as cards (like dashboard)
3. Can remove stocks
4. Can click to go to details

// User flow:
1. Search stock on dashboard
2. Click "Add to Watchlist"
3. See in /watchlist page
```

### `components/common/Navbar.jsx` - Navigation Bar
```javascript
// Displays:
- Logo (clickable home link)
- Welcome message with username
- Navigation links (Dashboard, Trading, Admin)
- Watchlist count in Navbar
- Dark/Light mode toggle
- Logout button

// Shows different items based on:
- Is user logged in? (token exists)
- What role is user? (admin vs user)
- Theme preference
```

### `components/common/ProtectedRoute.jsx` - Route Guard
```javascript
// Purpose: Only allow authenticated users to access routes
// What it does:
1. Check if token exists
2. If no token: redirect to /login
3. If adminOnly=true and not admin: redirect to /dashboard
4. Otherwise: show the route

// Used like:
<ProtectedRoute adminOnly={true}>
  <AdminPanelPage />
</ProtectedRoute>
```

### `components/stock/StockCard.jsx` - Stock Display Card
```javascript
// Purpose: Show single stock in card format
// Displays:
- Symbol (AAPL)
- Current price
- Change percentage with color (green/red)
- High/Low/Previous Close
- "View Details" button

// Used in:
- DashboardPage
- WatchlistPage
- StockDetailsPage
```

### `components/stock/ChartComponent.jsx` - Price Chart
```javascript
// Purpose: Display stock price history as chart
// Uses: HTML Canvas for drawing
// Shows: Line chart of prices over time
// Data: Points for each day with price

// How it works:
1. Gets array of daily prices
2. Calculates min/max for scaling
3. Draws X and Y axes
4. Draws line connecting price points
5. Adds date labels
```

### `components/trading/TransactionTable.jsx` - Transactions List
```javascript
// Purpose: Display transactions in table format
// Shows:
- Symbol
- Buy/Sell type
- Quantity
- Price/Share
- Total
- Status (with color coding)
- Date

// Special for admin:
- Username and email
- Action buttons (Approve/Reject)
```

### `services/api.js` - API Communication Layer
```javascript
// Purpose: Handle ALL backend API calls
// Key features:
1. Axios instance with baseURL
2. Request interceptor: Automatically adds JWT token
3. Organized by feature (authAPI, stockAPI, etc.)
4. No API calls anywhere else in app

// Example:
export const authAPI = {
  signup: (userData) => api.post('/auth/signup', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

// Used like:
const response = await authAPI.login({ email, password });
```

---

## 🔐 Security Flow Diagram

### Signup/Login Flow
```
User submits form with password
        ↓
POST /api/auth/signup
        ↓
Backend receives password
        ↓
bcrypt.hash(password, salt) - converts to unreadable hash
        ↓
Hash stored in MongoDB (never real password)
        ↓
Generate JWT token { userId, username, role }
        ↓
Send token to frontend (NOT password)
        ↓
Frontend stores in localStorage
        ↓
All future requests: Authorization: Bearer {token}
        ↓
Backend verifies token with jwt.verify()
```

### Authentication Flow
```
Protected Route accessed
        ↓
ProtectedRoute component checks:
  - Token exists in localStorage? 
  - User data exists?
        ↓
If yes: Render component
If no: Redirect to /login
        ↓
Component loads, needs API data
        ↓
Call API with token in header
        ↓
Backend authMiddleware:
  - Extract token from header
  - Verify with jwt.verify()
  - Decode to get userId, role
        ↓
Store in req.user
        ↓
Route handler executes
```

### Admin Authorization Flow
```
User accesses /admin
        ↓
ProtectedRoute checks:
  - Token exists?
  - adminOnly={true}?
        ↓
Checks user.role
        ↓
If role === "admin": Show admin page
If role === "user": Redirect to /dashboard
If no token: Redirect to /login
        ↓
Backend also protects routes:
        ↓
GET /api/transactions/pending comes in
        ↓
authMiddleware validates token
        ↓
adminMiddleware checks if role === "admin"
        ↓
If both pass: Execute controller
If fail: Return 403 Forbidden
```

---

## 🔄 Data Flow Example: Adding Stock to Watchlist

### User Perspective:
```
User clicks ♡ button on stock
        ↓
handleAddToWatchlist() called
        ↓
calls watchlistAPI.addToWatchlist(symbol)
        ↓
Button changes to ♥ (In Watchlist)
```

### Code Perspective:
```
Frontend (StockDetailsPage.jsx):
  watchlistAPI.addToWatchlist(symbol)
        ↓
Frontend (services/api.js):
  POST /watchlist with { symbol }
  Automatically adds: Authorization: Bearer {token}
        ↓
Backend (routes/watchlistRoutes.jsx):
  POST /watchlist → authMiddleware → addToWatchlist
        ↓
Backend (middleware/authMiddleware.js):
  jwt.verify(token) → req.user = decoded data
  next()
        ↓
Backend (controllers/watchlistController.js):
  findById(req.user.id) → Get user
  watchlist.push(symbol) → Add to array
  user.save() → Save to MongoDB
  return { watchlist: [...], message: "..." }
        ↓
Frontend receives { watchlist: [symbols] }
        ↓
updateWatchlist(watchlist) → Update AuthContext
        ↓
All components using useAuth() re-render
        ↓
Navbar shows updated count: {watchlist.length}
```

---

## 🧠 Key Concepts You Should Understand

### 1. JWT (JSON Web Tokens)
```javascript
// Structure: Header.Payload.Signature
// When encoded: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

// Payload contains:
{
  id: "mongoDbUserId",
  username: "johndoe",
  role: "user",
  iat: 1705755600,      // issued at
  exp: 1706360400       // expires at (7 days later)
}

// How it works:
1. Nobody can forge tokens (uses secret key)
2. Expiration automatically enforced
3. Contains user info (no need to query DB each time)
4. Stateless (server doesn't need to store tokens)
```

### 2. Bcrypt Password Hashing
```javascript
// One-way function
// Original password: "password123"
// After hash: "$2b$10$abcdefg..."

// Why safe:
- Can't reverse hash to get original password
- Different hash for same password (salt)
- Takes time to compute (slows down attacks)

// Comparison:
- During login: bcrypt.compare(submitted, stored)
- This returns true/false without revealing password
```

### 3. React Context API
```javascript
// Problem it solves:
Without Context:
  Navbar → Dashboard → StockCard → ??? (need user data)
  Props need to pass through all levels

With Context:
  Anywhere inside <AuthProvider>:
    const { user } = useAuth()
  Instantly have user data!

// This is called "Lifting State Up"
```

### 4. Middleware Pattern
```javascript
// Middleware is like a security checkpoint
Request comes in
  ↓
authMiddleware: "Are you authenticated?"
  ↓
adminMiddleware (if needed): "Are you admin?"
  ↓
Your route handler: "Execute logic"
  ↓
Response sent back

// Multiple middleware can chain
// Order matters!
```

### 5. External API Integration
```javascript
// Frontend tries to call stock API directly: ❌
// Why not? API key would be exposed in frontend code

// Correct way: Backend calls it: ✅
Frontend → Backend → External API
         ← Backend ←
         ↓
       Frontend

// Benefits:
- API key hidden in .env on backend
- Can rate limit
- Can cache responses
- Can add authentication layer
```

---

## 🧪 How to Debug

### Backend Debugging

**1. Check MongoDB Connection**
```javascript
// Look for in console:
console.log('MongoDB connected successfully');

// If not showing: Check MONGODB_URI in .env
```

**2. Check API Response**
```javascript
// Use terminal/console:
curl -X GET http://localhost:5000/api/health
```

**3. Check Routes are Registered**
```javascript
// Add to server.js temporarily:
app.get('/routes', (req, res) => {
  // Shows all registered routes
});
```

### Frontend Debugging

**1. Check Token Storage**
```javascript
// In browser console:
localStorage.getItem('token')
// Should show JWT token if logged in
// Should be empty if logged out
```

**2. Check Network Requests**
```
Open DevTools → Network tab
Make API call
See request headers (check Authorization)
See response status (200, 401, 500, etc.)
```

**3. Check State**
```javascript
// Add to component:
const { user, token } = useAuth();
console.log('User:', user);
console.log('Token:', token);
```

**4. Check Error Boundaries**
```javascript
// If component crashes:
Open DevTools → Console tab
Look for error messages
```

---

## 📚 Learning Path

### Day 1: Understand Backend
1. Read `server.js` - How server starts
2. Read `config/db.js` - How database connects
3. Read `models/User.js` - Data structure
4. Run server and test `/api/health`

### Day 2: Understand Authentication
1. Study `authMiddleware.js` - JWT verification
2. Study `authController.js` - Login/Signup logic
3. Test routes with curl or Postman
4. See how password gets hashed

### Day 3: Understand Routes & Controllers
1. Study how routes map to controllers
2. Understand request/response flow
3. See how data goes Database → Backend → Frontend

### Day 4: Understand Frontend Structure
1. Run frontend, see it connects to backend
2. Study `App.jsx` - Route setup
3. Study `AuthContext.jsx` - State management
4. Test signup/login flow

### Day 5: Understand Components
1. Study page components (Dashboard, etc.)
2. See how components use `useAuth()`
3. Trace data flow from user action → API call → state update

### Day 6: Debug & Test
1. Test all features manually
2. Add console.logs to understand flow
3. Check browser DevTools network tab
4. Verify data in MongoDB

### Day 7: Polish & Review
1. Test edge cases (invalid passwords, etc.)
2. Check error messages
3. Test role-based features
4. Ensure dark mode works everywhere

---

## ✅ Project Completion Checklist

- [ ] Backend runs without errors
- [ ] Frontend connects to backend
- [ ] Can signup and login
- [ ] Can search stocks
- [ ] Can see stock details and charts
- [ ] Can submit buy/sell requests
- [ ] Can add/remove from watchlist
- [ ] Can toggle dark mode
- [ ] Admin can approve transactions
- [ ] Admin can view users
- [ ] All error messages work
- [ ] No API keys in frontend
- [ ] Code is readable and commented
- [ ] Understand every line of code

---

Good luck with your capstone! Remember: **Understanding > Copy-Paste** 📚
