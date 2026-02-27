const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { addToWatchlist, removeFromWatchlist, getWatchlist } = require('../controllers/watchlistController');

const router = express.Router();

/**
 * @route   POST /api/watchlist
 * @desc    Add stock to watchlist
 * @access  Private (Authenticated)
 */
router.post('/', authMiddleware, addToWatchlist);

/**
 * @route   DELETE /api/watchlist
 * @desc    Remove stock from watchlist
 * @access  Private (Authenticated)
 */
router.delete('/', authMiddleware, removeFromWatchlist);

/**
 * @route   GET /api/watchlist
 * @desc    Get user's watchlist
 * @access  Private (Authenticated)
 */
router.get('/', authMiddleware, getWatchlist);

module.exports = router;
