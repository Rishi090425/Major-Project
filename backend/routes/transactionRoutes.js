const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const {
  createTransaction,
  getUserTransactions,
  getAllPendingTransactions,
  approveTransaction,
  rejectTransaction,
  getAllUsers,
} = require('../controllers/transactionController');

const router = express.Router();

/**
 * @route   POST /api/transactions
 * @desc    User creates a buy/sell request
 * @access  Private (Authenticated User)
 */
router.post('/', authMiddleware, createTransaction);

/**
 * @route   GET /api/transactions/user
 * @desc    Get user's transaction history
 * @access  Private (Authenticated User)
 */
router.get('/user', authMiddleware, getUserTransactions);

/**
 * @route   GET /api/transactions/pending
 * @desc    Get all pending transactions (Admin only)
 * @access  Private (Admin)
 */
router.get('/pending', authMiddleware, adminMiddleware, getAllPendingTransactions);

/**
 * @route   PUT /api/transactions/:transactionId/approve
 * @desc    Admin approves a transaction
 * @access  Private (Admin)
 */
router.put('/:transactionId/approve', authMiddleware, adminMiddleware, approveTransaction);

/**
 * @route   PUT /api/transactions/:transactionId/reject
 * @desc    Admin rejects a transaction
 * @access  Private (Admin)
 */
router.put('/:transactionId/reject', authMiddleware, adminMiddleware, rejectTransaction);

/**
 * @route   GET /api/transactions/admin/users
 * @desc    Get all users (Admin only)
 * @access  Private (Admin)
 */
router.get('/admin/users', authMiddleware, adminMiddleware, getAllUsers);

module.exports = router;
