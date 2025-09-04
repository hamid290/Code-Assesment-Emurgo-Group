/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);
  console.error('Stack:', err.stack);

  // Default error response
  let statusCode = 500;
  let message = 'Internal Server Error';

  // Handle specific error types
  if (err.message.includes('Invalid API key')) {
    statusCode = 401;
    message = err.message;
  } else if (err.message.includes('Rate limit exceeded')) {
    statusCode = 429;
    message = err.message;
  } else if (err.message.includes('Network error')) {
    statusCode = 503;
    message = 'Service temporarily unavailable';
  } else if (err.message.includes('required') || err.message.includes('invalid')) {
    statusCode = 400;
    message = err.message;
  } else if (err.statusCode) {
    statusCode = err.statusCode;
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      timestamp: new Date().toISOString(),
      path: req.path,
      method: req.method
    }
  });
};

/**
 * Handle 404 errors for undefined routes
 */
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: {
      message: `Route ${req.method} ${req.path} not found`,
      timestamp: new Date().toISOString(),
      path: req.path,
      method: req.method
    }
  });
};

/**
 * Async wrapper to catch errors in async route handlers
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = {
  errorHandler,
  notFoundHandler,
  asyncHandler
};