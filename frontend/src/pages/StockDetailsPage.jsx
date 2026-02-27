import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { stockAPI, watchlistAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ChartComponent from '../components/stock/ChartComponent';
import './StockDetailsPage.css';

const StockDetailsPage = () => {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const { user, updateWatchlist } = useAuth();
  const [stockData, setStockData] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [inWatchlist, setInWatchlist] = useState(false);

  // Form states
  const [quantity, setQuantity] = useState('');
  const [pricePerShare, setPricePerShare] = useState('');
  const [transactionType, setTransactionType] = useState('buy');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchStockData();
    checkWatchlist();
  }, [symbol, user]);

  const fetchStockData = async () => {
    setLoading(true);
    setError('');

    try {
      const stockResponse = await stockAPI.searchStock(symbol);
      setStockData(stockResponse.data);
      setPricePerShare(stockResponse.data.price);

      const historicalResponse = await stockAPI.getHistoricalData(symbol);
      setHistoricalData(historicalResponse.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch stock data');
    } finally {
      setLoading(false);
    }
  };

  const checkWatchlist = async () => {
    try {
      const response = await watchlistAPI.getWatchlist();
      setInWatchlist(response.data.watchlist.includes(symbol.toUpperCase()));
    } catch (err) {
      console.error('Failed to fetch watchlist:', err);
    }
  };

  const handleAddToWatchlist = async () => {
    try {
      const response = await watchlistAPI.addToWatchlist(symbol);
      setInWatchlist(true);
      updateWatchlist(response.data.watchlist);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add to watchlist');
    }
  };

  const handleRemoveFromWatchlist = async () => {
    try {
      const response = await watchlistAPI.removeFromWatchlist(symbol);
      setInWatchlist(false);
      updateWatchlist(response.data.watchlist);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to remove from watchlist');
    }
  };

  const handleSubmitTransaction = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // In a real application, this would call the transaction API
      const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          symbol: symbol.toUpperCase(),
          type: transactionType,
          quantity: parseInt(quantity),
          pricePerShare: parseFloat(pricePerShare),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit transaction');
      }

      alert(`${transactionType.toUpperCase()} request submitted successfully!`);
      setQuantity('');
      navigate('/trading');
    } catch (err) {
      alert(err.message || 'Failed to submit transaction');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="stock-details-page">Loading...</div>;
  }

  if (error) {
    return (
      <div className="stock-details-page">
        <div className="error-message">{error}</div>
        <button onClick={() => navigate('/dashboard')} className="btn-back">
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (!stockData) {
    return (
      <div className="stock-details-page">
        <p>Stock not found</p>
        <button onClick={() => navigate('/dashboard')} className="btn-back">
          Back to Dashboard
        </button>
      </div>
    );
  }

  const totalAmount = quantity && pricePerShare ? (quantity * pricePerShare).toFixed(2) : '0.00';
  const changeColor = stockData.change >= 0 ? 'green' : 'red';

  return (
    <div className="stock-details-page">
      <div className="details-container">
        <button onClick={() => navigate('/dashboard')} className="btn-back">
          ← Back to Dashboard
        </button>

        <div className="stock-header">
          <div>
            <h1>{stockData.symbol}</h1>
            <div className={`stock-price-info ${changeColor}`}>
              <span className="price">${stockData.price.toFixed(2)}</span>
              <span className="change">
                {stockData.change >= 0 ? '📈' : '📉'} {stockData.change.toFixed(2)} ({stockData.changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>

          <div className="watchlist-btn-container">
            {inWatchlist ? (
              <button onClick={handleRemoveFromWatchlist} className="btn-watchlist active">
                ♥ In Watchlist
              </button>
            ) : (
              <button onClick={handleAddToWatchlist} className="btn-watchlist">
                ♡ Add to Watchlist
              </button>
            )}
          </div>
        </div>

        <div className="stock-info-grid">
          <div className="info-card">
            <span className="label">High</span>
            <span className="value">${stockData.high.toFixed(2)}</span>
          </div>
          <div className="info-card">
            <span className="label">Low</span>
            <span className="value">${stockData.low.toFixed(2)}</span>
          </div>
          <div className="info-card">
            <span className="label">Previous Close</span>
            <span className="value">${stockData.previousClose.toFixed(2)}</span>
          </div>
          <div className="info-card">
            <span className="label">Volume</span>
            <span className="value">{stockData.volume}</span>
          </div>
        </div>

        {historicalData.length > 0 && (
          <ChartComponent data={historicalData} symbol={stockData.symbol} />
        )}

        <div className="transaction-form-container">
          <h2>Buy/Sell {stockData.symbol}</h2>
          <form onSubmit={handleSubmitTransaction} className="transaction-form">
            <div className="form-group">
              <label htmlFor="type">Transaction Type</label>
              <select
                id="type"
                value={transactionType}
                onChange={(e) => setTransactionType(e.target.value)}
                className="form-control"
              >
                <option value="buy">Buy</option>
                <option value="sell">Sell</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="quantity">Quantity</label>
              <input
                type="number"
                id="quantity"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="form-control"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">Price per Share ($)</label>
              <input
                type="number"
                id="price"
                step="0.01"
                value={pricePerShare}
                onChange={(e) => setPricePerShare(e.target.value)}
                className="form-control"
                required
              />
            </div>

            <div className="total-amount">
              <span className="label">Total Amount</span>
              <span className="amount">${totalAmount}</span>
            </div>

            <button type="submit" className="btn-submit" disabled={submitting}>
              {submitting ? 'Submitting...' : `Submit ${transactionType.toUpperCase()} Request`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StockDetailsPage;
