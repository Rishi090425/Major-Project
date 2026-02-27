const axios = require('axios');

// Search stock by symbol
const searchStock = async (req, res) => {
  try {
    const { symbol } = req.query;

    if (!symbol) {
      return res.status(400).json({ message: 'Stock symbol is required' });
    }

    // Call external Stock API (Alpha Vantage)
    const response = await axios.get(process.env.STOCK_API_BASE_URL, {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol: symbol.toUpperCase(),
        apikey: process.env.STOCK_API_KEY,
      },
    });

    const data = response.data;

    if (!data['Global Quote'] || Object.keys(data['Global Quote']).length === 0) {
      return res.status(404).json({ message: 'Stock not found' });
    }

    const quote = data['Global Quote'];

    res.status(200).json({
      symbol: quote['01. symbol'],
      price: parseFloat(quote['05. price']),
      change: parseFloat(quote['09. change']),
      changePercent: parseFloat(quote['10. change percent']),
      high: parseFloat(quote['03. high']),
      low: parseFloat(quote['04. low']),
      previousClose: parseFloat(quote['08. previous close']),
      volume: quote['06. volume'],
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch stock data', error: error.message });
  }
};

// Get historical data for chart
const getHistoricalData = async (req, res) => {
  try {
    const { symbol, interval } = req.query;

    if (!symbol) {
      return res.status(400).json({ message: 'Stock symbol is required' });
    }

    const timeInterval = interval || '30';

    // Call external Stock API (Alpha Vantage)
    const response = await axios.get(process.env.STOCK_API_BASE_URL, {
      params: {
        function: 'TIME_SERIES_DAILY',
        symbol: symbol.toUpperCase(),
        apikey: process.env.STOCK_API_KEY,
      },
    });

    const data = response.data;
    const timeSeries = data['Time Series (Daily)'] || {};

    // Get last 'interval' days
    const dates = Object.keys(timeSeries).slice(0, parseInt(timeInterval));
    const chartData = dates.map((date) => ({
      date,
      close: parseFloat(timeSeries[date]['4. close']),
      high: parseFloat(timeSeries[date]['2. high']),
      low: parseFloat(timeSeries[date]['3. low']),
    }));

    res.status(200).json({
      symbol: symbol.toUpperCase(),
      data: chartData.reverse(),
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch historical data', error: error.message });
  }
};

module.exports = { searchStock, getHistoricalData };
