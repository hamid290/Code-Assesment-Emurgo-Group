const express = require('express');
const router = express.Router();
const newsController = require('../controllers/newsController');
const { 
  validateNewsQuery, 
  validateSearchQuery, 
  validateTitleSearch, 
  validateAuthorSearch 
} = require('../middleware/validation');

/**
 * @route   GET /api/news/headlines
 * @desc    Get top headlines
 * @params  max (optional): Number of articles (1-100, default: 10)
 *          lang (optional): Language code (default: 'en')
 *          country (optional): Country code
 */
router.get('/headlines', validateNewsQuery, newsController.getTopHeadlines);

/**
 * @route   GET /api/news/search
 * @desc    Search news by keywords
 * @params  q or query (required): Search query
 *          max (optional): Number of articles (1-100, default: 10)
 *          lang (optional): Language code (default: 'en')
 *          sortBy (optional): 'relevance' or 'publishedAt' (default: 'relevance')
 */
router.get('/search', validateSearchQuery, validateNewsQuery, newsController.searchNews);

/**
 * @route   GET /api/news/search/title
 * @desc    Search news by title
 * @params  title (required): Title to search for
 *          max (optional): Number of articles (1-100, default: 10)
 *          lang (optional): Language code (default: 'en')
 */
router.get('/search/title', validateTitleSearch, validateNewsQuery, newsController.searchByTitle);

/**
 * @route   GET /api/news/search/author
 * @desc    Search news by author/source
 * @params  author (required): Author/source name to search for
 *          max (optional): Number of articles (1-100, default: 10)
 *          lang (optional): Language code (default: 'en')
 */
router.get('/search/author', validateAuthorSearch, validateNewsQuery, newsController.searchByAuthor);

/**
 * @route   GET /api/news/health
 * @desc    Get API health status
 */
router.get('/health', newsController.getHealthStatus);

module.exports = router;