import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { stockAPI, watchlistAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import StockCard from '../components/stock/StockCard';
import './WatchlistPage.css';

const WatchlistPage = () => {
  const { user, updateWatchlist } = useAuth();
  const navigate = useNavigate();
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWatchlistStocks();
  }, [user]);

  const fetchWatchlistStocks = async () => {
    if (!user?.watchlist || user.watchlist.length === 0) {
      setStocks([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    const fetchedStocks = [];
    const failedSymbols = [];

    for (const symbol of user.watchlist) {
      try {
        const response = await stockAPI.searchStock(symbol);
        fetchedStocks.push(response.data);
      } catch (err) {
        failedSymbols.push(symbol);
      }
    }

    if (failedSymbols.length > 0) {
      setError(`Failed to fetch data for: ${failedSymbols.join(', ')}`);
    }

    setStocks(fetchedStocks);
    setLoading(false);
  };

  const handleRemoveFromWatchlist = async (symbol) => {
    try {
      const response = await watchlistAPI.removeFromWatchlist(symbol);
      updateWatchlist(response.data.watchlist);
      setStocks(stocks.filter((s) => s.symbol !== symbol));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to remove from watchlist');
    }
  };

  const handleStockSelect = (symbol) => {
    navigate(`/stock/${symbol}`);
  };

  return (
    <div className="watchlist-page">
      <div className="watchlist-container">
        <h1>📌 My Watchlist</h1>

        {error && <div className="warning-message">{error}</div>}

        {loading ? (
          <p className="loading">Loading watchlist...</p>
        ) : stocks.length > 0 ? (
          <div className="stocks-grid">
            {stocks.map((stock) => (
              <div key={stock.symbol} className="watchlist-item">
                <StockCard stock={stock} onSelect={handleStockSelect} />
                <button
                  className="btn-remove"
                  onClick={() => handleRemoveFromWatchlist(stock.symbol)}
                >
                  ✕ Remove
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-watchlist">
            <p>Your watchlist is empty</p>
            <button
              className="btn-add-stocks"
              onClick={() => navigate('/dashboard')}
            >
              Start Adding Stocks
            </button>
          </div>
        )}

        <button onClick={fetchWatchlistStocks} className="btn-refresh">
          🔄 Refresh
        </button>
      </div>
    </div>
  );
};

export default WatchlistPage;
