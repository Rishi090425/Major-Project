import { useState, useEffect } from 'react';
import { transactionAPI } from '../services/api';
import TransactionTable from '../components/trading/TransactionTable';
import './AdminPanelPage.css';

const AdminPanelPage = () => {
  const [pendingTransactions, setPendingTransactions] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('transactions');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');

    try {
      const [transactionsResponse, usersResponse] = await Promise.all([
        transactionAPI.getAllPendingTransactions(),
        transactionAPI.getAllUsers(),
      ]);

      setPendingTransactions(transactionsResponse.data.transactions);
      setAllUsers(usersResponse.data.users);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveTransaction = async (transactionId) => {
    try {
      await transactionAPI.approveTransaction(transactionId, 'Approved by admin');
      setPendingTransactions(pendingTransactions.filter((t) => t._id !== transactionId));
      alert('Transaction approved successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to approve transaction');
    }
  };

  const handleRejectTransaction = async (transactionId) => {
    try {
      await transactionAPI.rejectTransaction(transactionId, 'Rejected by admin');
      setPendingTransactions(pendingTransactions.filter((t) => t._id !== transactionId));
      alert('Transaction rejected successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to reject transaction');
    }
  };

  return (
    <div className="admin-panel-page">
      <div className="panel-container">
        <h1>Admin Panel</h1>

        <div className="admin-tabs">
          <button
            className={`tab-btn ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            Pending Transactions ({pendingTransactions.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Users ({allUsers.length})
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <p className="loading">Loading admin data...</p>
        ) : (
          <>
            {activeTab === 'transactions' && (
              <div className="tab-content">
                <h2>Pending Transaction Approvals</h2>
                <TransactionTable
                  transactions={pendingTransactions}
                  onAction={(transactionId, action) => {
                    if (action === 'approve') {
                      handleApproveTransaction(transactionId);
                    } else if (action === 'reject') {
                      handleRejectTransaction(transactionId);
                    }
                  }}
                  isAdmin={true}
                />
              </div>
            )}

            {activeTab === 'users' && (
              <div className="tab-content">
                <h2>All Users</h2>
                <div className="users-table-container">
                  <table className="users-table">
                    <thead>
                      <tr>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Watchlist Size</th>
                        <th>Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allUsers.map((user) => (
                        <tr key={user._id}>
                          <td className="username">{user.username}</td>
                          <td>{user.email}</td>
                          <td className="watchlist-size">
                            {user.watchlist ? user.watchlist.length : 0}
                          </td>
                          <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}

        <button onClick={fetchData} className="btn-refresh">
          🔄 Refresh
        </button>
      </div>
    </div>
  );
};

export default AdminPanelPage;
