import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

export const getStockPrediction = async (stockData) => {
  try {
    const { ticker, prices, latest, change, changePercent } = stockData;

    const recentPrices = prices.slice(-10).map(p =>
      `${p.date}: Open $${p.open}, Close $${p.close}, Volume ${p.volume.toLocaleString()}`
    ).join('\n');

    const prompt = `
You are a professional stock market analyst. Analyze this stock data and provide a prediction.

Stock: ${ticker}
Latest Close Price: $${latest.close}
Today's Change: $${change} (${changePercent}%)

Last 10 days of price data:
${recentPrices}

Respond in this exact JSON format with no extra text, no markdown, no backticks:
{
  "verdict": "BULLISH" or "BEARISH" or "NEUTRAL",
  "confidence": a number between 50 and 95,
  "summary": "2-3 sentence analysis explaining your prediction",
  "signals": [
    { "label": "signal name", "value": "short description", "sentiment": "positive" or "negative" or "neutral" }
  ],
  "timeHorizon": "Short-term (1-2 weeks)" or "Medium-term (1-3 months)" or "Long-term (6-12 months)"
}

Include exactly 4 signals covering: price momentum, volume trend, volatility, and overall market sentiment.
    `;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'nvidia/nemotron-3-super-120b-a12b:free',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5173',
          'X-Title': 'Stock AI Predictor',
        },
      }
    );

    const text = response.data.choices[0].message.content;
    const clean = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);
    return parsed;

  } catch (error) {
    throw new Error(error.response?.data?.error?.message || error.message || 'API failed');
  }
};