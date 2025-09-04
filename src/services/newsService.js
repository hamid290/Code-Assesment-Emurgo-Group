const axios = require('axios');
const config = require('../config/config');
const cacheService = require('./cacheService');

class NewsService {
  constructor() {
    this.baseUrl = config.gnews.baseUrl;
    this.apiKey = config.gnews.apiKey;
    
    // Create axios instance with default config
    this.apiClient = axios.create({
      baseURL: this.baseUrl,
      timeout: 10000,
      params: {
        token: this.apiKey
      }
    });
  }

  /**
   * Fetch top headlines with optional limit
   * @param {number} max - Maximum number of articles to fetch (default: 10)
   * @param {string} lang - Language code (default: 'en')
   * @param {string} country - Country code (optional)
   * @returns {Promise<object>} News articles response
   */
  async getTopHeadlines(max = 10, lang = 'en', country = null) {
    const params = { max, lang };
    if (country) params.country = country;
    
    const cacheKey = cacheService.generateKey('top-headlines', params);
    
    // Check cache first
    const cached = cacheService.get(cacheKey);
    if (cached) {
      console.log('Returning cached top headlines');
      return cached;
    }

    try {
      const response = await this.apiClient.get('/top-headlines', { params });
      const result = {
        success: true,
        totalResults: response.data.totalArticles,
        articles: response.data.articles,
        cached: false
      };
      
      // Cache the result
      cacheService.set(cacheKey, result);
      console.log('Fetched and cached top headlines');
      
      return result;
    } catch (error) {
      console.error('Error fetching top headlines:', error.message);
      throw this.handleApiError(error);
    }
  }

  /**
   * Search news articles by keywords
   * @param {string} query - Search query
   * @param {number} max - Maximum number of articles (default: 10)
   * @param {string} lang - Language code (default: 'en')
   * @param {string} sortBy - Sort by 'publishedAt' or 'relevance' (default: 'relevance')
   * @returns {Promise<object>} Search results
   */
  async searchNews(query, max = 10, lang = 'en', sortBy = 'relevance') {
    if (!query || query.trim() === '') {
      throw new Error('Search query is required');
    }

    const params = { q: query.trim(), max, lang, sortby: sortBy };
    const cacheKey = cacheService.generateKey('search', params);
    
    // Check cache first
    const cached = cacheService.get(cacheKey);
    if (cached) {
      console.log(`Returning cached search results for: ${query}`);
      return cached;
    }

    try {
      const response = await this.apiClient.get('/search', { params });
      const result = {
        success: true,
        query: query,
        totalResults: response.data.totalArticles,
        articles: response.data.articles,
        cached: false
      };
      
      // Cache the result
      cacheService.set(cacheKey, result);
      console.log(`Fetched and cached search results for: ${query}`);
      
      return result;
    } catch (error) {
      console.error(`Error searching news for "${query}":`, error.message);
      throw this.handleApiError(error);
    }
  }

  /**
   * Search articles by title (using search endpoint with title-specific query)
   * @param {string} title - Title to search for
   * @param {number} max - Maximum number of articles (default: 10)
   * @param {string} lang - Language code (default: 'en')
   * @returns {Promise<object>} Search results filtered by title
   */
  async searchByTitle(title, max = 10, lang = 'en') {
    if (!title || title.trim() === '') {
      throw new Error('Title is required');
    }

    // Use quotes to search for exact phrase in title
    const query = `intitle:"${title.trim()}"`;
    const params = { q: query, max, lang, sortby: 'relevance' };
    const cacheKey = cacheService.generateKey('search-title', params);
    
    // Check cache first
    const cached = cacheService.get(cacheKey);
    if (cached) {
      console.log(`Returning cached title search results for: ${title}`);
      return cached;
    }

    try {
      const response = await this.apiClient.get('/search', { params });
      
      // Additional filtering on the client side for better title matching
      const filteredArticles = response.data.articles.filter(article => 
        article.title && article.title.toLowerCase().includes(title.toLowerCase())
      );

      const result = {
        success: true,
        searchTitle: title,
        totalResults: filteredArticles.length,
        articles: filteredArticles,
        cached: false
      };
      
      // Cache the result
      cacheService.set(cacheKey, result);
      console.log(`Fetched and cached title search results for: ${title}`);
      
      return result;
    } catch (error) {
      console.error(`Error searching by title "${title}":`, error.message);
      throw this.handleApiError(error);
    }
  }

  /**
   * Search articles by author
   * @param {string} author - Author name to search for
   * @param {number} max - Maximum number of articles (default: 10)
   * @param {string} lang - Language code (default: 'en')
   * @returns {Promise<object>} Search results filtered by author
   */
  async searchByAuthor(author, max = 10, lang = 'en') {
    if (!author || author.trim() === '') {
      throw new Error('Author name is required');
    }

    // Search for articles and filter by author on client side
    // GNews doesn't have direct author search, so we search broadly and filter
    const query = author.trim();
    const params = { q: query, max: max * 2, lang, sortby: 'relevance' }; // Get more results to filter
    const cacheKey = cacheService.generateKey('search-author', { ...params, originalMax: max });
    
    // Check cache first
    const cached = cacheService.get(cacheKey);
    if (cached) {
      console.log(`Returning cached author search results for: ${author}`);
      return cached;
    }

    try {
      const response = await this.apiClient.get('/search', { params });
      
      // Filter articles by author name
      const filteredArticles = response.data.articles
        .filter(article => {
          if (!article.source || !article.source.name) return false;
          return article.source.name.toLowerCase().includes(author.toLowerCase());
        })
        .slice(0, max); // Limit to requested number

      const result = {
        success: true,
        searchAuthor: author,
        totalResults: filteredArticles.length,
        articles: filteredArticles,
        cached: false
      };
      
      // Cache the result
      cacheService.set(cacheKey, result);
      console.log(`Fetched and cached author search results for: ${author}`);
      
      return result;
    } catch (error) {
      console.error(`Error searching by author "${author}":`, error.message);
      throw this.handleApiError(error);
    }
  }

  /**
   * Handle API errors and convert them to user-friendly messages
   * @param {Error} error - The original error
   * @returns {Error} Formatted error
   */
  handleApiError(error) {
    if (error.response) {
      // API responded with error status
      const status = error.response.status;
      const message = error.response.data?.message || error.message;
      
      switch (status) {
        case 401:
          return new Error('Invalid API key. Please check your GNews API configuration.');
        case 403:
          return new Error('API key quota exceeded or access forbidden.');
        case 429:
          return new Error('Rate limit exceeded. Please try again later.');
        case 500:
          return new Error('External API server error. Please try again later.');
        default:
          return new Error(`API Error (${status}): ${message}`);
      }
    } else if (error.request) {
      // Network error
      return new Error('Network error: Unable to reach the news API service.');
    } else {
      // Other error
      return new Error(`Service error: ${error.message}`);
    }
  }

  /**
   * Get service health status
   * @returns {Promise<object>} Health check result
   */
  async healthCheck() {
    try {
      // Make a minimal request to check if API is working
      await this.apiClient.get('/top-headlines', { 
        params: { max: 1, lang: 'en' } 
      });
      return { 
        status: 'healthy', 
        apiConnected: true,
        cacheStats: cacheService.getStats()
      };
    } catch (error) {
      return { 
        status: 'unhealthy', 
        apiConnected: false, 
        error: error.message,
        cacheStats: cacheService.getStats()
      };
    }
  }
}

module.exports = new NewsService();