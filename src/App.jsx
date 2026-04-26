import { useState } from 'react';
import SearchBar from './components/SearchBar';
import StockCard from './components/StockCard';
import PriceChart from './components/PriceChart';
import Prediction from './components/Prediction';
import { getStockData } from './services/stockService';
import { getStockPrediction } from './services/openaiService';
import './App.css';

function App() {
  const [stockData, setStockData] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState('');
  const [history, setHistory] = useState([]);

  const handleSearch = async (ticker) => {
    setIsLoading(true);
    setError(null);
    setStockData(null);
    setPrediction(null);

    try {
      setStep('Fetching stock data...');
      const data = await getStockData(ticker);
      setStockData(data);

      setStep('Running AI analysis...');
      const pred = await getStockPrediction(data);
      setPrediction(pred);

      // Add to history if not already there
      setHistory((prev) => {
        const exists = prev.find((h) => h.ticker === ticker);
        if (exists) return prev;
        return [{ ticker, verdict: pred.verdict }, ...prev].slice(0, 5);
      });

      setStep('');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      setStep('');
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">📈 Stock AI Predictor</h1>
        <p className="app-subtitle">
          Enter any stock ticker and get an AI-powered market analysis
        </p>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {/* Search History */}
        {history.length > 0 && (
          <div className="history-section">
            <span className="history-label">Recent:</span>
            {history.map((h) => (
              <button
                key={h.ticker}
                className={`history-btn ${h.verdict.toLowerCase()}`}
                onClick={() => handleSearch(h.ticker)}
                disabled={isLoading}
              >
                {h.ticker}
                <span className="history-verdict">{h.verdict === 'BULLISH' ? '▲' : h.verdict === 'BEARISH' ? '▼' : '●'}</span>
              </button>
            ))}
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="skeleton-wrapper">
            <div className="loading-step">
              <div className="spinner" />
              <p>{step}</p>
            </div>
            <div className="skeleton skeleton-card" />
            <div className="skeleton skeleton-chart" />
            <div className="skeleton skeleton-prediction" />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="error-box">
            <p>❌ {error}</p>
            <button className="retry-btn" onClick={() => setError(null)}>
              Dismiss
            </button>
          </div>
        )}

        {/* Results */}
        {stockData && !isLoading && (
          <div className="results">
            <StockCard data={stockData} />
            <PriceChart prices={stockData.prices} />
            {prediction && <Prediction data={prediction} />}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by OpenRouter AI + Alpha Vantage • Not financial advice</p>
      </footer>
    </div>
  );
}

export default App;