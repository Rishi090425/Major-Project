import './StockCard.css';

const StockCard = ({ stock, onSelect }) => {
  const changeColor = stock.change >= 0 ? 'green' : 'red';

  return (
    <div className={`stock-card ${changeColor}`} onClick={() => onSelect(stock.symbol)}>
      <div className="stock-header">
        <h3>{stock.symbol}</h3>
        <span className={`stock-change ${changeColor}`}>
          {stock.change >= 0 ? '📈' : '📉'} {stock.changePercent}%
        </span>
      </div>

      <div className="stock-price">
        <span className="price">${stock.price.toFixed(2)}</span>
      </div>

      <div className="stock-details">
        <div className="detail">
          <span className="label">High:</span>
          <span className="value">${stock.high.toFixed(2)}</span>
        </div>
        <div className="detail">
          <span className="label">Low:</span>
          <span className="value">${stock.low.toFixed(2)}</span>
        </div>
        <div className="detail">
          <span className="label">Prev Close:</span>
          <span className="value">${stock.previousClose.toFixed(2)}</span>
        </div>
      </div>

      <button className="btn-view-details">View Details</button>
    </div>
  );
};

export default StockCard;
