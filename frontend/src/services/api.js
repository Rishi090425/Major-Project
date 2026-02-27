import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth API calls
export const authAPI = {
  signup: (userData) => api.post('/auth/signup', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

// Stock API calls
export const stockAPI = {
  searchStock: (symbol) => api.get(`/stocks/search?symbol=${symbol}`),
  getHistoricalData: (symbol, interval = 30) =>
    api.get(`/stocks/historical?symbol=${symbol}&interval=${interval}`),
};

// Transaction API calls
export const transactionAPI = {
  createTransaction: (transactionData) => api.post('/transactions', transactionData),
  getUserTransactions: () => api.get('/transactions/user'),
  getAllPendingTransactions: () => api.get('/transactions/pending'),
  approveTransaction: (transactionId, comment) =>
    api.put(`/transactions/${transactionId}/approve`, { comment }),
  rejectTransaction: (transactionId, comment) =>
    api.put(`/transactions/${transactionId}/reject`, { comment }),
  getAllUsers: () => api.get('/transactions/admin/users'),
};

// Watchlist API calls
export const watchlistAPI = {
  addToWatchlist: (symbol) => api.post('/watchlist', { symbol }),
  removeFromWatchlist: (symbol) => api.delete('/watchlist', { data: { symbol } }),
  getWatchlist: () => api.get('/watchlist'),
};

export default api;
