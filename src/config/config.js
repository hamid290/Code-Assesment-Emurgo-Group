require('dotenv').config();

const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  gnews: {
    apiKey: process.env.GNEWS_API_KEY,
    baseUrl: process.env.GNEWS_BASE_URL || 'https://gnews.io/api/v4'
  },
  cache: {
    ttl: parseInt(process.env.CACHE_TTL) || 300000 // 5 minutes default
  }
};

module.exports = config;