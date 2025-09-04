const express = require('express');
const router = express.Router();

/**
 * @route   GET /api
 * @desc    API welcome message with available endpoints
 */
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to News API Service',
    version: '1.0.0',
    endpoints: {
      headlines: 'GET /api/news/headlines - Get top headlines',
      search: 'GET /api/news/search?q={query} - Search news by keywords',
      searchByTitle: 'GET /api/news/search/title?title={title} - Search by title',
      searchByAuthor: 'GET /api/news/search/author?author={author} - Search by author',
      health: 'GET /api/news/health - API health status'
    },
    documentation: 'See README.md for detailed documentation',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;