/**
 * Validation middleware for request parameters
 */

/**
 * Validate query parameters for news endpoints
 */
const validateNewsQuery = (req, res, next) => {
  const { max, lang, country, sortBy } = req.query;

  // Validate max parameter
  if (max !== undefined) {
    const maxNum = parseInt(max);
    if (isNaN(maxNum) || maxNum < 1 || maxNum > 100) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Parameter "max" must be a number between 1 and 100',
          timestamp: new Date().toISOString()
        }
      });
    }
    req.query.max = maxNum;
  }

  // Validate language parameter
  if (lang !== undefined) {
    const validLangs = ['ar', 'zh', 'nl', 'en', 'fr', 'de', 'el', 'he', 'hi', 'it', 'ja', 'ml', 'mr', 'no', 'pt', 'ro', 'ru', 'es', 'sv', 'ta', 'te', 'uk'];
    if (!validLangs.includes(lang)) {
      return res.status(400).json({
        success: false,
        error: {
          message: `Invalid language code. Supported languages: ${validLangs.join(', ')}`,
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  // Validate country parameter
  if (country !== undefined) {
    const validCountries = ['au', 'br', 'ca', 'cn', 'eg', 'fr', 'de', 'gr', 'hk', 'in', 'ie', 'il', 'it', 'jp', 'nl', 'no', 'pk', 'pe', 'ph', 'pt', 'ro', 'ru', 'sg', 'es', 'se', 'ch', 'tw', 'ua', 'gb', 'us'];
    if (!validCountries.includes(country)) {
      return res.status(400).json({
        success: false,
        error: {
          message: `Invalid country code. Supported countries: ${validCountries.join(', ')}`,
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  // Validate sortBy parameter
  if (sortBy !== undefined) {
    const validSortBy = ['relevance', 'publishedAt'];
    if (!validSortBy.includes(sortBy)) {
      return res.status(400).json({
        success: false,
        error: {
          message: `Invalid sortBy value. Supported values: ${validSortBy.join(', ')}`,
          timestamp: new Date().toISOString()
        }
      });
    }
  }

  next();
};

/**
 * Validate search query parameter
 */
const validateSearchQuery = (req, res, next) => {
  const { q, query } = req.query;
  const searchQuery = q || query;

  if (!searchQuery || searchQuery.trim() === '') {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Search query parameter "q" or "query" is required',
        timestamp: new Date().toISOString()
      }
    });
  }

  if (searchQuery.length > 500) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Search query must be less than 500 characters',
        timestamp: new Date().toISOString()
      }
    });
  }

  // Store the search query in a standard format
  req.searchQuery = searchQuery.trim();
  next();
};

/**
 * Validate title search parameter
 */
const validateTitleSearch = (req, res, next) => {
  const { title } = req.query;

  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Title parameter is required',
        timestamp: new Date().toISOString()
      }
    });
  }

  if (title.length > 200) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Title must be less than 200 characters',
        timestamp: new Date().toISOString()
      }
    });
  }

  req.searchTitle = title.trim();
  next();
};

/**
 * Validate author search parameter
 */
const validateAuthorSearch = (req, res, next) => {
  const { author } = req.query;

  if (!author || author.trim() === '') {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Author parameter is required',
        timestamp: new Date().toISOString()
      }
    });
  }

  if (author.length > 100) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Author name must be less than 100 characters',
        timestamp: new Date().toISOString()
      }
    });
  }

  req.searchAuthor = author.trim();
  next();
};

module.exports = {
  validateNewsQuery,
  validateSearchQuery,
  validateTitleSearch,
  validateAuthorSearch
};