import axios from 'axios';

const API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_KEY;
const BASE_URL = 'https://www.alphavantage.co/query';

// Get last 30 days of daily price data
export const getStockData = async (ticker) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        function: 'TIME_SERIES_DAILY',
        symbol: ticker,
        outputsize: 'compact',
        apikey: API_KEY,
      },
    });

    const data = response.data;

    // Check if ticker is valid
    if (data['Error Message']) {
      throw new Error('Invalid stock ticker. Please try again.');
    }

    if (data['Note']) {
      throw new Error('API limit reached. Please wait a minute and try again.');
    }

    const timeSeries = data['Time Series (Daily)'];
    const dates = Object.keys(timeSeries).slice(0, 30).reverse();

    const prices = dates.map((date) => ({
      date,
      open: parseFloat(timeSeries[date]['1. open']),
      high: parseFloat(timeSeries[date]['2. high']),
      low: parseFloat(timeSeries[date]['3. low']),
      close: parseFloat(timeSeries[date]['4. close']),
      volume: parseInt(timeSeries[date]['5. volume']),
    }));

    // Calculate summary stats
    const latest = prices[prices.length - 1];
    const previous = prices[prices.length - 2];
    const change = latest.close - previous.close;
    const changePercent = ((change / previous.close) * 100).toFixed(2);

    return {
      ticker: ticker.toUpperCase(),
      prices,
      latest,
      change: change.toFixed(2),
      changePercent,
      isPositive: change >= 0,
    };

  } catch (error) {
    throw new Error(error.message || 'Failed to fetch stock data.');
  }
};