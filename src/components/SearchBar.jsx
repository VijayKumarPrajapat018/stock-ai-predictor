import { useState } from 'react';

function SearchBar({ onSearch, isLoading }) {
  const [ticker, setTicker] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ticker.trim()) {
      onSearch(ticker.trim().toUpperCase());
    }
  };

  const quickPicks = ['AAPL', 'TSLA', 'NVDA', 'MSFT', 'AMZN', 'META'];

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={ticker}
          onChange={(e) => setTicker(e.target.value.toUpperCase())}
          placeholder="Enter stock ticker e.g. AAPL"
          maxLength={10}
          className="search-input"
          disabled={isLoading}
        />
        <button type="submit" className="search-btn" disabled={isLoading}>
          {isLoading ? 'Analyzing...' : 'Analyze'}
        </button>
      </form>

      <div className="quick-picks">
        <span className="quick-label">Quick picks:</span>
        {quickPicks.map((t) => (
          <button
            key={t}
            className="quick-btn"
            onClick={() => onSearch(t)}
            disabled={isLoading}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchBar;