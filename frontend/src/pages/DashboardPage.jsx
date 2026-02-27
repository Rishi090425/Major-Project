import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { stockAPI, watchlistAPI } from '../services/api';
import StockCard from '../components/stock/StockCard';
import './DashboardPage.css';

const DashboardPage = () => {
  const [searchSymbol, setSearchSymbol] = useState('');
  const [searchedStocks, setSearchedStocks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!searchSymbol.trim()) {
      setSearchedStocks([]);
      setLoading(false);
      return;
    }

    try {
      const response = await stockAPI.searchStock(searchSymbol);
      setSearchedStocks([response.data]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch stock data');
    } finally {
      setLoading(false);
    }
  };

  const handleStockSelect = (symbol) => {
    navigate(`/stock/${symbol}`);
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        <h1>Stock Market Dashboard</h1>

        <div className="search-section">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search stock symbol (e.g., AAPL, TSLA, GOOGL)"
              value={searchSymbol}
              onChange={(e) => setSearchSymbol(e.target.value.toUpperCase())}
              className="search-input"
            />
            <button type="submit" className="btn-search" disabled={loading}>
              {loading ? 'Searching...' : '🔍 Search'}
            </button>
          </form>

          {error && <div className="error-message">{error}</div>}
        </div>

        <div className="stocks-grid">
          {searchedStocks.length > 0 ? (
            searchedStocks.map((stock) => (
              <StockCard
                key={stock.symbol}
                stock={stock}
                onSelect={handleStockSelect}
              />
            ))
          ) : (
            <p className="no-data">
              {searchSymbol ? 'No stocks found' : 'Search for a stock to get started'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
