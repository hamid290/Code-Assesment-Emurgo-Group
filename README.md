# News API Service

A simple and efficient RESTful API service that interacts with the GNews API to fetch news articles. Features include intelligent caching, comprehensive error handling, and multiple search capabilities.

## 🚀 Features

- **Multiple Search Methods**: Fetch headlines, search by keywords, title, or author
- **Intelligent Caching**: Built-in caching system to reduce API calls and improve performance
- **Rate Limiting**: Prevents API abuse with configurable rate limiting
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Input Validation**: Robust validation for all input parameters
- **Security**: Helmet.js for security headers, CORS support
- **Documentation**: Complete API documentation with examples

## 🛠️ Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **HTTP Client**: Axios
- **Caching**: node-cache
- **Security**: Helmet.js, CORS, express-rate-limit
- **Environment Management**: dotenv

## 📋 Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- GNews API key (get one from [GNews.io](https://gnews.io/))

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd news-api-service
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # Edit .env file and add your GNews API key
   GNEWS_API_KEY=your_actual_api_key_here
   ```

4. **Start the development server**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Or production mode
   npm start
   ```

5. **Verify the installation**
   Open your browser and navigate to `http://localhost:3000` or use curl:
   ```bash
   curl http://localhost:3000/health
   ```

## 📖 API Usage

### Base URL
```
http://localhost:3000/api
```

### Quick Start Examples

**Get Top Headlines:**
```bash
curl "http://localhost:3000/api/news/headlines?max=5"
```

**Search by Keywords:**
```bash
curl "http://localhost:3000/api/news/search?q=technology&max=10"
```

**Search by Title:**
```bash
curl "http://localhost:3000/api/news/search/title?title=climate%20change"
```

**Search by Author:**
```bash
curl "http://localhost:3000/api/news/search/author?author=BBC"
```

**Health Check:**
```bash
curl "http://localhost:3000/api/news/health"
```

## 📚 Complete API Documentation

For detailed API documentation including all parameters, response formats, and examples, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md).

## 🏗️ Project Structure

```
src/
├── config/
│   └── config.js              # Configuration management
├── controllers/
│   └── newsController.js      # Request handlers
├── middleware/
│   ├── errorHandler.js        # Error handling middleware
│   └── validation.js          # Input validation middleware
├── routes/
│   ├── index.js              # Main API routes
│   └── news.js               # News-specific routes
├── services/
│   ├── cacheService.js       # Caching logic
│   └── newsService.js        # GNews API integration
└── server.js                 # Main application entry point
```

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GNEWS_API_KEY` | Your GNews API key | Required |
| `GNEWS_BASE_URL` | GNews API base URL | https://gnews.io/api/v4 |
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment mode | development |
| `CACHE_TTL` | Cache TTL in milliseconds | 300000 (5 minutes) |

### GNews API Key Setup

1. Visit [GNews.io](https://gnews.io/)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add it to your `.env` file

## 🚦 Available Scripts

```bash
# Start development server with auto-restart
npm run dev

# Start production server
npm start

# Install dependencies
npm install
```

## 🔍 API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/news/headlines` | Get top headlines |
| GET | `/api/news/search` | Search by keywords |
| GET | `/api/news/search/title` | Search by title |
| GET | `/api/news/search/author` | Search by author |
| GET | `/api/news/health` | Health check |
| GET | `/health` | Server health |
| GET | `/api` | API information |

## 🛡️ Security Features

- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Helmet.js**: Security headers
- **CORS**: Cross-origin resource sharing
- **Input Validation**: Comprehensive parameter validation
- **Error Handling**: Secure error responses

## 📊 Caching

The API implements intelligent caching:

- **Cache Duration**: 5 minutes (configurable)
- **Cache Strategy**: LRU (Least Recently Used)
- **Cache Keys**: Generated based on endpoint and parameters
- **Cache Statistics**: Available via health endpoint

### Cache Benefits
- Reduces external API calls
- Improves response times
- Handles high traffic efficiently
- Respects API rate limits

## 🔧 Development

### Running in Development Mode
```bash
npm run dev
```
This starts the server with nodemon for automatic restart on file changes.

### Testing the API
Use tools like:
- **curl**: Command line testing
- **Postman**: GUI-based API testing
- **Thunder Client**: VS Code extension
- **Browser**: For GET requests

### Example Development Workflow
1. Start the development server: `npm run dev`
2. Test endpoints using curl or Postman
3. Check logs in the terminal
4. Monitor cache performance via `/api/news/health`

## 🐛 Troubleshooting

### Common Issues

**1. API Key Error**
```
Error: Invalid API key. Please check your GNews API configuration.
```
- Solution: Verify your GNews API key in the `.env` file

**2. Network Error**
```
Error: Network error: Unable to reach the news API service.
```
- Solution: Check your internet connection and GNews API status

**3. Rate Limit Exceeded**
```
Error: Rate limit exceeded. Please try again later.
```
- Solution: Wait 15 minutes or implement request queuing

**4. Port Already in Use**
```
Error: listen EADDRINUSE: address already in use :::3000
```
- Solution: Change the PORT in `.env` or kill the process using port 3000

### Debug Mode
Set `NODE_ENV=development` in your `.env` file for detailed error logs.

## 📈 Performance

- **Caching**: Responses are cached for 5 minutes
- **Rate Limiting**: Protects against abuse
- **Efficient Routing**: Express.js optimized routing
- **Error Handling**: Fast error responses
- **Memory Management**: Automatic cache cleanup

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [GNews.io](https://gnews.io/) for providing the news API
- [Express.js](https://expressjs.com/) for the web framework
- [Node.js](https://nodejs.org/) community for excellent packages

## 📞 Support

If you encounter any issues or have questions:

1. Check the [API Documentation](./API_DOCUMENTATION.md)
2. Review the troubleshooting section above
3. Check the server logs for error details
4. Verify your GNews API key and quota

## 🚀 Production Deployment

### Environment Setup
1. Set `NODE_ENV=production` in your environment
2. Use a process manager like PM2
3. Set up reverse proxy with Nginx
4. Configure SSL certificates
5. Set up monitoring and logging

### Example PM2 Configuration
```json
{
  "name": "news-api",
  "script": "src/server.js",
  "env": {
    "NODE_ENV": "production",
    "PORT": 3000
  }
}
```

---

**Made with ❤️ using Node.js and Express.js**