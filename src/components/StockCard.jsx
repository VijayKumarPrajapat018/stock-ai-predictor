function StockCard({ data }) {
    const { ticker, latest, change, changePercent, isPositive } = data;
  
    return (
      <div className="stock-card">
        <div className="stock-header">
          <h2 className="stock-ticker">{ticker}</h2>
          <span className={`change-badge ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? '▲' : '▼'} {Math.abs(change)} ({Math.abs(changePercent)}%)
          </span>
        </div>
  
        <div className="stock-price">${latest.close.toFixed(2)}</div>
  
        <div className="stock-details">
          <div className="detail-item">
            <span className="detail-label">Open</span>
            <span className="detail-value">${latest.open.toFixed(2)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">High</span>
            <span className="detail-value">${latest.high.toFixed(2)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Low</span>
            <span className="detail-value">${latest.low.toFixed(2)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Volume</span>
            <span className="detail-value">{latest.volume.toLocaleString()}</span>
          </div>
        </div>
      </div>
    );
  }
  
  export default StockCard;