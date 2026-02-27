const express = require('express');
const { searchStock, getHistoricalData } = require('../controllers/stockController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * @route   GET /api/stocks/search
 * @desc    Search stock by symbol
 * @query   symbol - Stock symbol (e.g., AAPL)
 * @access  Private (Authenticated)
 */
router.get('/search', authMiddleware, searchStock);

/**
 * @route   GET /api/stocks/historical
 * @desc    Get historical data for chart
 * @query   symbol - Stock symbol (e.g., AAPL)
 * @query   interval - Number of days (default: 30)
 * @access  Private (Authenticated)
 */
router.get('/historical', authMiddleware, getHistoricalData);

module.exports = router;
