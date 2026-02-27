const Transaction = require('../models/Transaction');
const User = require('../models/User');

// User: Create buy/sell request
const createTransaction = async (req, res) => {
  try {
    const { symbol, type, quantity, pricePerShare } = req.body;
    const userId = req.user.id;

    // Validation
    if (!symbol || !type || !quantity || !pricePerShare) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!['buy', 'sell'].includes(type)) {
      return res.status(400).json({ message: 'Type must be buy or sell' });
    }

    const totalAmount = quantity * pricePerShare;

    const transaction = new Transaction({
      userId,
      symbol: symbol.toUpperCase(),
      type,
      quantity,
      pricePerShare,
      totalAmount,
    });

    await transaction.save();

    res.status(201).json({
      message: 'Transaction request submitted successfully',
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create transaction', error: error.message });
  }
};

// User: Get their transaction history
const getUserTransactions = async (req, res) => {
  try {
    const userId = req.user.id;

    const transactions = await Transaction.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      message: 'User transactions retrieved successfully',
      transactions,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch transactions', error: error.message });
  }
};

// Admin: Get all pending transactions
const getAllPendingTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ status: 'pending' })
      .populate('userId', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Pending transactions retrieved successfully',
      transactions,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch pending transactions', error: error.message });
  }
};

// Admin: Approve transaction
const approveTransaction = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const { comment } = req.body;

    const transaction = await Transaction.findByIdAndUpdate(
      transactionId,
      { status: 'approved', comment: comment || '' },
      { new: true }
    );

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.status(200).json({
      message: 'Transaction approved successfully',
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to approve transaction', error: error.message });
  }
};

// Admin: Reject transaction
const rejectTransaction = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const { comment } = req.body;

    const transaction = await Transaction.findByIdAndUpdate(
      transactionId,
      { status: 'rejected', comment: comment || '' },
      { new: true }
    );

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    res.status(200).json({
      message: 'Transaction rejected successfully',
      transaction,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to reject transaction', error: error.message });
  }
};

// Admin: Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password');

    res.status(200).json({
      message: 'Users retrieved successfully',
      users,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
};

module.exports = {
  createTransaction,
  getUserTransactions,
  getAllPendingTransactions,
  approveTransaction,
  rejectTransaction,
  getAllUsers,
};
