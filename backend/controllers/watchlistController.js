const User = require('../models/User');

// Add stock to watchlist
const addToWatchlist = async (req, res) => {
  try {
    const { symbol } = req.body;
    const userId = req.user.id;

    if (!symbol) {
      return res.status(400).json({ message: 'Stock symbol is required' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const symbolUpper = symbol.toUpperCase();

    if (user.watchlist.includes(symbolUpper)) {
      return res.status(400).json({ message: 'Stock already in watchlist' });
    }

    user.watchlist.push(symbolUpper);
    await user.save();

    res.status(200).json({
      message: 'Stock added to watchlist successfully',
      watchlist: user.watchlist,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add to watchlist', error: error.message });
  }
};

// Remove stock from watchlist
const removeFromWatchlist = async (req, res) => {
  try {
    const { symbol } = req.body;
    const userId = req.user.id;

    if (!symbol) {
      return res.status(400).json({ message: 'Stock symbol is required' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const symbolUpper = symbol.toUpperCase();
    user.watchlist = user.watchlist.filter((s) => s !== symbolUpper);
    await user.save();

    res.status(200).json({
      message: 'Stock removed from watchlist successfully',
      watchlist: user.watchlist,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove from watchlist', error: error.message });
  }
};

// Get user's watchlist
const getWatchlist = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select('watchlist');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      message: 'Watchlist retrieved successfully',
      watchlist: user.watchlist,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch watchlist', error: error.message });
  }
};

module.exports = { addToWatchlist, removeFromWatchlist, getWatchlist };
