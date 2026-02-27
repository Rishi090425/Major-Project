# Stock Market Dashboard - API Documentation

## Base URL
```
http://localhost:5000/api
```

---

## Authentication Endpoints

### POST /auth/signup
**Description:** Register a new user account

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Error Response (409):**
```json
{
  "message": "User with this email or username already exists"
}
```

---

### POST /auth/login
**Description:** Authenticate user and get JWT token

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com",
    "role": "user",
    "watchlist": ["AAPL", "GOOGL"]
  }
}
```

**Error Response (401):**
```json
{
  "message": "Invalid email or password"
}
```

---

## Stock Endpoints

### GET /stocks/search
**Description:** Get current stock quote data

**Query Parameters:**
- `symbol` (required): Stock symbol (e.g., AAPL)

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
```

**Example Request:**
```
GET /api/stocks/search?symbol=AAPL
```

**Response (200):**
```json
{
  "symbol": "AAPL",
  "price": 175.25,
  "change": 2.50,
  "changePercent": 1.44,
  "high": 176.80,
  "low": 174.10,
  "previousClose": 172.75,
  "volume": "45632100"
}
```

**Error Response (404):**
```json
{
  "message": "Stock not found"
}
```

---

### GET /stocks/historical
**Description:** Get historical stock data for charting

**Query Parameters:**
- `symbol` (required): Stock symbol
- `interval` (optional): Number of days (default: 30)

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
```

**Example Request:**
```
GET /api/stocks/historical?symbol=AAPL&interval=7
```

**Response (200):**
```json
{
  "symbol": "AAPL",
  "data": [
    {
      "date": "2024-01-15",
      "close": 174.25,
      "high": 175.80,
      "low": 173.10
    },
    {
      "date": "2024-01-16",
      "close": 175.50,
      "high": 176.20,
      "low": 174.90
    }
  ]
}
```

---

## Transaction Endpoints

### POST /transactions
**Description:** Submit a buy or sell request

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
Content-Type: application/json
```

**Request Body:**
```json
{
  "symbol": "AAPL",
  "type": "buy",
  "quantity": 10,
  "pricePerShare": 175.25
}
```

**Response (201):**
```json
{
  "message": "Transaction request submitted successfully",
  "transaction": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "symbol": "AAPL",
    "type": "buy",
    "quantity": 10,
    "pricePerShare": 175.25,
    "totalAmount": 1752.50,
    "status": "pending",
    "createdAt": "2024-01-20T10:30:00Z"
  }
}
```

---

### GET /transactions/user
**Description:** Get current user's transaction history

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
```

**Response (200):**
```json
{
  "message": "User transactions retrieved successfully",
  "transactions": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "userId": "507f1f77bcf86cd799439011",
      "symbol": "AAPL",
      "type": "buy",
      "quantity": 10,
      "pricePerShare": 175.25,
      "totalAmount": 1752.50,
      "status": "pending",
      "createdAt": "2024-01-20T10:30:00Z"
    }
  ]
}
```

---

### GET /transactions/pending
**Description:** Get all pending transactions (Admin Only)

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
```

**Requirements:**
- User must have `role: "admin"`

**Response (200):**
```json
{
  "message": "Pending transactions retrieved successfully",
  "transactions": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "userId": {
        "_id": "507f1f77bcf86cd799439011",
        "username": "johndoe",
        "email": "john@example.com"
      },
      "symbol": "AAPL",
      "type": "buy",
      "quantity": 10,
      "pricePerShare": 175.25,
      "totalAmount": 1752.50,
      "status": "pending",
      "createdAt": "2024-01-20T10:30:00Z"
    }
  ]
}
```

---

### PUT /transactions/:transactionId/approve
**Description:** Approve a pending transaction (Admin Only)

**Path Parameters:**
- `transactionId`: Transaction ID

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
Content-Type: application/json
```

**Request Body:**
```json
{
  "comment": "Approved by admin"
}
```

**Response (200):**
```json
{
  "message": "Transaction approved successfully",
  "transaction": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "approved",
    "comment": "Approved by admin"
  }
}
```

---

### PUT /transactions/:transactionId/reject
**Description:** Reject a pending transaction (Admin Only)

**Path Parameters:**
- `transactionId`: Transaction ID

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
Content-Type: application/json
```

**Request Body:**
```json
{
  "comment": "Insufficient funds"
}
```

**Response (200):**
```json
{
  "message": "Transaction rejected successfully",
  "transaction": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "rejected",
    "comment": "Insufficient funds"
  }
}
```

---

### GET /transactions/admin/users
**Description:** Get all users (Admin Only)

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
```

**Response (200):**
```json
{
  "message": "Users retrieved successfully",
  "users": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "user",
      "watchlist": ["AAPL", "GOOGL"],
      "createdAt": "2024-01-15T08:00:00Z"
    }
  ]
}
```

---

## Watchlist Endpoints

### POST /watchlist
**Description:** Add stock to user's watchlist

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
Content-Type: application/json
```

**Request Body:**
```json
{
  "symbol": "AAPL"
}
```

**Response (200):**
```json
{
  "message": "Stock added to watchlist successfully",
  "watchlist": ["AAPL", "GOOGL", "TSLA"]
}
```

**Error Response (400):**
```json
{
  "message": "Stock already in watchlist"
}
```

---

### DELETE /watchlist
**Description:** Remove stock from watchlist

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
Content-Type: application/json
```

**Request Body:**
```json
{
  "symbol": "AAPL"
}
```

**Response (200):**
```json
{
  "message": "Stock removed from watchlist successfully",
  "watchlist": ["GOOGL", "TSLA"]
}
```

---

### GET /watchlist
**Description:** Get user's watchlist

**Headers:**
```
Authorization: Bearer {JWT_TOKEN}
```

**Response (200):**
```json
{
  "message": "Watchlist retrieved successfully",
  "watchlist": ["AAPL", "GOOGL", "TSLA"]
}
```

---

## Health Check

### GET /health
**Description:** Check if server is running

**Response (200):**
```json
{
  "message": "Server is running"
}
```

---

## Authentication

All protected endpoints require JWT token in header format:
```
Authorization: Bearer {JWT_TOKEN}
```

The token is obtained from:
- `/auth/signup` endpoint
- `/auth/login` endpoint

Token expiry: **7 days**

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "message": "No token provided"
}
```

### 403 Forbidden
```json
{
  "message": "Admin access required"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 409 Conflict
```json
{
  "message": "Conflict - resource already exists"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error",
  "error": "Error details"
}
```

---

## Rate Limiting

External Stock API (Alpha Vantage):
- **Free tier**: 5 calls per minute
- Wait time between requests if limit reached

---

## Testing Endpoints with cURL

### Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Search Stock
```bash
curl -X GET "http://localhost:5000/api/stocks/search?symbol=AAPL" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Transaction
```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "symbol": "AAPL",
    "type": "buy",
    "quantity": 10,
    "pricePerShare": 175.25
  }'
```

---

## Frontend Integration Example

```javascript
import { authAPI, stockAPI, transactionAPI } from './services/api';

// Login
const loginResponse = await authAPI.login({
  email: 'john@example.com',
  password: 'password123'
});

// Store token
localStorage.setItem('token', loginResponse.data.token);

// Search stock (token is automatically added by interceptor)
const stockData = await stockAPI.searchStock('AAPL');

// Create transaction
const transaction = await transactionAPI.createTransaction({
  symbol: 'AAPL',
  type: 'buy',
  quantity: 10,
  pricePerShare: 175.25
});
```

---

## Notes

- All timestamps are in ISO 8601 format (UTC)
- Stock symbols should be uppercase
- Prices are in USD
- Quantities must be positive integers
- Frontend must never expose API keys to browser
- All API calls from frontend go through backend
