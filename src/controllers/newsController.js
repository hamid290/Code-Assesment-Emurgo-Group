const newsService = require('../services/newsService');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * Get top headlines
 */
const getTopHeadlines = asyncHandler(async (req, res) => {
  const { max = 10, lang = 'en', country } = req.query;
  
  const result = await newsService.getTopHeadlines(max, lang, country);
  
  res.json({
    success: true,
    message: 'Top headlines fetched successfully',
    cached: result.cached,
    data: {
      totalResults: result.totalResults,
      articles: result.articles
    }
  });
});

/**
 * Search news by keywords
 */
const searchNews = asyncHandler(async (req, res) => {
  const { max = 10, lang = 'en', sortBy = 'relevance' } = req.query;
  const query = req.searchQuery; // Set by validation middleware
  
  const result = await newsService.searchNews(query, max, lang, sortBy);
  
  res.json({
    success: true,
    message: 'News search completed successfully',
    cached: result.cached,
    data: {
      query: result.query,
      totalResults: result.totalResults,
      articles: result.articles
    }
  });
});

/**
 * Search news by title
 */
const searchByTitle = asyncHandler(async (req, res) => {
  const { max = 10, lang = 'en' } = req.query;
  const title = req.searchTitle; // Set by validation middleware
  
  const result = await newsService.searchByTitle(title, max, lang);
  
  res.json({
    success: true,
    message: 'Title search completed successfully',
    cached: result.cached,
    data: {
      searchTitle: result.searchTitle,
      totalResults: result.totalResults,
      articles: result.articles
    }
  });
});

/**
 * Search news by author
 */
const searchByAuthor = asyncHandler(async (req, res) => {
  const { max = 10, lang = 'en' } = req.query;
  const author = req.searchAuthor; // Set by validation middleware
  
  const result = await newsService.searchByAuthor(author, max, lang);
  
  res.json({
    success: true,
    message: 'Author search completed successfully',
    cached: result.cached,
    data: {
      searchAuthor: result.searchAuthor,
      totalResults: result.totalResults,
      articles: result.articles
    }
  });
});

/**
 * Get API health status
 */
const getHealthStatus = asyncHandler(async (req, res) => {
  const healthCheck = await newsService.healthCheck();
  
  const statusCode = healthCheck.status === 'healthy' ? 200 : 503;
  
  res.status(statusCode).json({
    success: healthCheck.status === 'healthy',
    message: `Service is ${healthCheck.status}`,
    data: healthCheck
  });
});

module.exports = {
  getTopHeadlines,
  searchNews,
  searchByTitle,
  searchByAuthor,
  getHealthStatus
};