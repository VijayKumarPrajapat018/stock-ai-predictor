function Prediction({ data }) {
    const { verdict, confidence, summary, signals, timeHorizon } = data;
  
    const verdictColor = {
      BULLISH: '#16a34a',
      BEARISH: '#dc2626',
      NEUTRAL: '#d97706',
    };
  
    const sentimentColor = {
      positive: '#16a34a',
      negative: '#dc2626',
      neutral: '#6b7280',
    };
  
    return (
      <div className="prediction-card">
        <div className="prediction-header">
          <div>
            <span className="prediction-label">AI Verdict</span>
            <div
              className="verdict"
              style={{ color: verdictColor[verdict] }}
            >
              {verdict}
            </div>
          </div>
  
          <div className="confidence-box">
            <span className="prediction-label">Confidence</span>
            <div className="confidence-value">{confidence}%</div>
            <div className="confidence-bar">
              <div
                className="confidence-fill"
                style={{
                  width: `${confidence}%`,
                  background: verdictColor[verdict],
                }}
              />
            </div>
          </div>
  
          <div>
            <span className="prediction-label">Time Horizon</span>
            <div className="horizon-value">{timeHorizon}</div>
          </div>
        </div>
  
        <p className="prediction-summary">{summary}</p>
  
        <div className="signals-grid">
          {signals.map((signal, i) => (
            <div key={i} className="signal-card">
              <span className="signal-label">{signal.label}</span>
              <span
                className="signal-value"
                style={{ color: sentimentColor[signal.sentiment] }}
              >
                {signal.value}
              </span>
            </div>
          ))}
        </div>
  
        <p className="disclaimer">
          ⚠️ This is AI-generated analysis, not financial advice. Always do your own research before investing.
        </p>
      </div>
    );
  }
  
  export default Prediction;