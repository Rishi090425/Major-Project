import { useState, useEffect } from 'react';
import { transactionAPI } from '../services/api';
import TransactionTable from '../components/trading/TransactionTable';
import './UserPanelPage.css';

const UserPanelPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchUserTransactions();
  }, []);

  const fetchUserTransactions = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await transactionAPI.getUserTransactions();
      setTransactions(response.data.transactions);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  const filteredTransactions = filter === 'all'
    ? transactions
    : transactions.filter((t) => t.status === filter);

  return (
    <div className="user-panel-page">
      <div className="panel-container">
        <h1>My Trading Activity</h1>

        <div className="filter-section">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({transactions.length})
          </button>
          <button
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending ({transactions.filter((t) => t.status === 'pending').length})
          </button>
          <button
            className={`filter-btn ${filter === 'approved' ? 'active' : ''}`}
            onClick={() => setFilter('approved')}
          >
            Approved ({transactions.filter((t) => t.status === 'approved').length})
          </button>
          <button
            className={`filter-btn ${filter === 'rejected' ? 'active' : ''}`}
            onClick={() => setFilter('rejected')}
          >
            Rejected ({transactions.filter((t) => t.status === 'rejected').length})
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <p className="loading">Loading transactions...</p>
        ) : (
          <TransactionTable transactions={filteredTransactions} isAdmin={false} />
        )}

        <button onClick={fetchUserTransactions} className="btn-refresh">
          🔄 Refresh
        </button>
      </div>
    </div>
  );
};

export default UserPanelPage;
