# Stock Market Dashboard - MERN Stack Application

A complete full-stack Stock Market Dashboard application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

### Authentication & Authorization
- User Signup/Login with JWT Authentication
- Role-based authorization (User/Admin)
- Password hashing with bcrypt
- Protected routes and middleware

### Stock Management
- Search stocks by symbol (AAPL, TSLA, etc.)
- Display real-time stock prices, high, low, previous close, and % change
- View historical 7/30-day price charts
- External API integration (Alpha Vantage/Finnhub)

### Trading Module
- Users can submit Buy/Sell requests
- Transaction history with status tracking (pending/approved/rejected)
- Admin approval/rejection system
- Real-time transaction updates

### Watchlist
- Add/Remove stocks from watchlist
- View saved stocks on dashboard
- Dynamic watchlist count in Navbar
- Persistent watchlist storage

### Admin Panel
- View all pending transactions
- Approve or reject transactions
- View all users
- Transaction statistics

### UI/UX Features
- Dark/Light mode toggle with ThemeContext
- Responsive design for all devices
- Professional dashboard interface
- Real-time stock data visualization

## Tech Stack

### Backend
- **Node.js & Express.js** - Server framework
- **MongoDB Atlas** - Cloud database (mandatory)
- **JWT** - Token-based authentication
- **bcrypt** - Password hashing
- **Axios** - External API calls
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Fast build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Context API** - State management (AuthContext, ThemeContext)
- **CSS3** - Styling with dark/light mode support

## Project Structure

```
Stock Market Dashboard/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   └── Transaction.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── stockController.js
│   │   ├── transactionController.js
│   │   └── watchlistController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── stockRoutes.js
│   │   ├── transactionRoutes.js
│   │   └── watchlistRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignupPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── StockDetailsPage.jsx
│   │   │   ├── UserPanelPage.jsx
│   │   │   ├── AdminPanelPage.jsx
│   │   │   └── WatchlistPage.jsx
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   └── SignupForm.jsx
│   │   │   ├── stock/
│   │   │   │   ├── StockCard.jsx
│   │   │   │   └── ChartComponent.jsx
│   │   │   ├── trading/
│   │   │   │   └── TransactionTable.jsx
│   │   │   └── common/
│   │   │       ├── Navbar.jsx
│   │   │       └── ProtectedRoute.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── App.css
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   ├── .env
│   └── .env.example
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB Atlas account
- Alpha Vantage API key (or Finnhub)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file with your credentials:**
   ```env
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_jwt_secret_key
   STOCK_API_KEY=your_alpha_vantage_api_key
   STOCK_API_BASE_URL=https://www.alphavantage.co/query
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Application runs on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Stock Data
- `GET /api/stocks/search?symbol=AAPL` - Search stock (Authenticated)
- `GET /api/stocks/historical?symbol=AAPL&interval=30` - Get historical data (Authenticated)

### Transactions (Trading)
- `POST /api/transactions` - Create buy/sell request (Authenticated)
- `GET /api/transactions/user` - Get user's transactions (Authenticated)
- `GET /api/transactions/pending` - Get pending transactions (Admin only)
- `PUT /api/transactions/:id/approve` - Approve transaction (Admin only)
- `PUT /api/transactions/:id/reject` - Reject transaction (Admin only)
- `GET /api/transactions/admin/users` - Get all users (Admin only)

### Watchlist
- `POST /api/watchlist` - Add stock to watchlist (Authenticated)
- `DELETE /api/watchlist` - Remove stock from watchlist (Authenticated)
- `GET /api/watchlist` - Get user's watchlist (Authenticated)

## User Roles

### Regular User
- Search and view stocks
- Buy/Sell stocks (pending admin approval)
- View transaction history
- Add/Remove stocks from watchlist
- Toggle dark/light mode

### Admin
- View all pending transactions
- Approve or reject transactions
- View all users and their watchlists
- Full access to admin dashboard

## Database Schema

### Users Collection
```json
{
  "username": "string",
  "email": "string",
  "password": "hashed_string",
  "role": "user|admin",
  "watchlist": ["AAPL", "TSLA"],
  "createdAt": "date"
}
```

### Transactions Collection
```json
{
  "userId": "ObjectId",
  "symbol": "AAPL",
  "type": "buy|sell",
  "quantity": 10,
  "pricePerShare": 150.25,
  "totalAmount": 1502.50,
  "status": "pending|approved|rejected",
  "comment": "string",
  "createdAt": "date"
}
```

## Security Features

- JWT token-based authentication
- Password encryption with bcrypt
- API key stored in .env (not exposed in frontend)
- Role-based route protection
- CORS configuration
- Request validation and error handling

## Deployment

### Backend Deployment (Render/Railway)
1. Connect repository to Render/Railway
2. Set environment variables in deployment platform
3. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy `dist` folder to Vercel/Netlify
3. Update API URL in environment variables

## Key Contexts

### AuthContext
- Manages user authentication state
- Stores user data and JWT token
- Provides login/logout methods
- Manages watchlist updates

### ThemeContext
- Manages dark/light mode state
- Persists theme preference in localStorage
- Applies theme to entire application

## Important Notes

- **Frontend API Key Security**: Stock API key is ONLY called from backend, never from frontend
- **Password Security**: All passwords are hashed using bcrypt
- **Token Expiry**: JWT tokens expire in 7 days
- **CORS**: Configured to allow frontend to communicate with backend
- **External API**: Uses Alpha Vantage free tier (has rate limits)

## Testing Guide

### Test Admin Features
1. Create an account
2. Manually update role in MongoDB: `role: "admin"`
3. Navigate to `/admin` to see admin panel

### Test Trading
1. Login as regular user
2. Search for stock (e.g., AAPL)
3. Submit buy/sell request
4. Login as admin and approve/reject in admin panel

### Test Watchlist
1. Navigate to stock details
2. Click "Add to Watchlist"
3. View in `/watchlist` page
4. Count updates in navbar

## Troubleshooting

**API Connection Issues**
- Ensure backend server is running
- Check .env file for correct MONGODB_URI and API_KEY
- Verify CORS is properly configured

**Stock API Errors**
- Check API key validity
- Verify Alpha Vantage rate limit (5 calls/min on free tier)
- Use correct stock symbol format (uppercase)

**Theme Not Persisting**
- Clear browser cache
- Check localStorage in browser DevTools
- Verify ThemeContext is wrapping the app

## Learning Outcomes

By building this project, you'll learn:
- Full-stack MERN development
- JWT authentication and authorization
- MongoDB schema design
- React Context API for state management
- HTTP API design (RESTful)
- Error handling and validation
- Responsive design with CSS
- Component composition
- External API integration
- Deployment practices

## Contributing

This is a capstone project. All code should be original and written by the student.

## License

MIT

## Support

For issues or questions, please refer to the documentation or create issues in the repository.

---

**Note**: This application demonstrates professional coding practices, security best practices, and full-stack development skills required for real-world applications.
