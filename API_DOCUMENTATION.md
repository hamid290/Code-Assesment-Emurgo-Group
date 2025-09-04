# News API Service Documentation

## Overview
A simple REST API service that fetches news articles from GNews API with built-in caching support. The API provides endpoints for fetching top headlines, searching by keywords, title, and author.

## Base URL
```
http://localhost:3000/api
```

## Authentication
The API uses GNews API which requires an API key. Set your GNews API key in the `.env` file:
```
GNEWS_API_KEY=your_api_key_here
```

## Response Format
All API responses follow this standard format:

### Success Response
```json
{
  "success": true,
  "message": "Description of the operation",
  "cached": false,
  "data": {
    // Response data here
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "timestamp": "2024-01-01T00:00:00.000Z",
    "path": "/api/news/search",
    "method": "GET"
  }
}
```

## Endpoints

### 1. Get Top Headlines
Fetch the latest top headlines.

**Endpoint:** `GET /news/headlines`

**Parameters:**
- `max` (optional): Number of articles to fetch (1-100, default: 10)
- `lang` (optional): Language code (default: 'en')
- `country` (optional): Country code

**Supported Languages:**
`ar`, `zh`, `nl`, `en`, `fr`, `de`, `el`, `he`, `hi`, `it`, `ja`, `ml`, `mr`, `no`, `pt`, `ro`, `ru`, `es`, `sv`, `ta`, `te`, `uk`

**Supported Countries:**
`au`, `br`, `ca`, `cn`, `eg`, `fr`, `de`, `gr`, `hk`, `in`, `ie`, `il`, `it`, `jp`, `nl`, `no`, `pk`, `pe`, `ph`, `pt`, `ro`, `ru`, `sg`, `es`, `se`, `ch`, `tw`, `ua`, `gb`, `us`

**Example Request:**
```bash
curl "http://localhost:3000/api/news/headlines?max=5&lang=en&country=us"
```

**Example Response:**
```json
{
  "success": true,
  "message": "Top headlines fetched successfully",
  "cached": false,
  "data": {
    "totalResults": 5,
    "articles": [
      {
        "title": "Breaking News Title",
        "description": "Article description",
        "content": "Article content...",
        "url": "https://example.com/article",
        "image": "https://example.com/image.jpg",
        "publishedAt": "2024-01-01T12:00:00Z",
        "source": {
          "name": "News Source",
          "url": "https://example.com"
        }
      }
    ]
  }
}
```

### 2. Search News by Keywords
Search for news articles using keywords.

**Endpoint:** `GET /news/search`

**Parameters:**
- `q` or `query` (required): Search query string
- `max` (optional): Number of articles to fetch (1-100, default: 10)
- `lang` (optional): Language code (default: 'en')
- `sortBy` (optional): Sort order - 'relevance' or 'publishedAt' (default: 'relevance')

**Example Request:**
```bash
curl "http://localhost:3000/api/news/search?q=technology&max=10&sortBy=publishedAt"
```

**Example Response:**
```json
{
  "success": true,
  "message": "News search completed successfully",
  "cached": false,
  "data": {
    "query": "technology",
    "totalResults": 10,
    "articles": [...]
  }
}
```

### 3. Search News by Title
Search for news articles by title.

**Endpoint:** `GET /news/search/title`

**Parameters:**
- `title` (required): Title to search for
- `max` (optional): Number of articles to fetch (1-100, default: 10)
- `lang` (optional): Language code (default: 'en')

**Example Request:**
```bash
curl "http://localhost:3000/api/news/search/title?title=climate%20change&max=5"
```

**Example Response:**
```json
{
  "success": true,
  "message": "Title search completed successfully",
  "cached": false,
  "data": {
    "searchTitle": "climate change",
    "totalResults": 5,
    "articles": [...]
  }
}
```

### 4. Search News by Author
Search for news articles by author/source name.

**Endpoint:** `GET /news/search/author`

**Parameters:**
- `author` (required): Author/source name to search for
- `max` (optional): Number of articles to fetch (1-100, default: 10)
- `lang` (optional): Language code (default: 'en')

**Example Request:**
```bash
curl "http://localhost:3000/api/news/search/author?author=BBC&max=5"
```

**Example Response:**
```json
{
  "success": true,
  "message": "Author search completed successfully",
  "cached": false,
  "data": {
    "searchAuthor": "BBC",
    "totalResults": 3,
    "articles": [...]
  }
}
```

### 5. Health Check
Check API service health and status.

**Endpoint:** `GET /news/health`

**Example Request:**
```bash
curl "http://localhost:3000/api/news/health"
```

**Example Response:**
```json
{
  "success": true,
  "message": "Service is healthy",
  "data": {
    "status": "healthy",
    "apiConnected": true,
    "cacheStats": {
      "keys": 5,
      "hits": 12,
      "misses": 8,
      "ksize": 5,
      "vsize": 1024
    }
  }
}
```

## Caching
The API implements intelligent caching to improve performance and reduce external API calls:

- **Cache Duration:** 5 minutes (300 seconds) by default
- **Cache Keys:** Generated based on endpoint and parameters
- **Cache Indicators:** Responses include a `cached` field indicating if data was served from cache
- **Cache Statistics:** Available via the health endpoint

## Rate Limiting
- **Limit:** 100 requests per 15 minutes per IP address
- **Headers:** Rate limit information is included in response headers
- **Exceeded:** Returns HTTP 429 with retry information

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Invalid API key |
| 404 | Not Found - Endpoint doesn't exist |
| 429 | Too Many Requests - Rate limit exceeded |
| 503 | Service Unavailable - External API error |
| 500 | Internal Server Error |

## Examples

### Fetch Latest Headlines
```bash
# Get 10 latest headlines in English
curl "http://localhost:3000/api/news/headlines"

# Get 5 headlines from US in English
curl "http://localhost:3000/api/news/headlines?max=5&country=us"
```

### Search for Technology News
```bash
# Search for technology-related articles
curl "http://localhost:3000/api/news/search?q=artificial%20intelligence&max=15"

# Search sorted by publication date
curl "http://localhost:3000/api/news/search?q=technology&sortBy=publishedAt"
```

### Find Specific Articles
```bash
# Find articles with specific title
curl "http://localhost:3000/api/news/search/title?title=OpenAI"

# Find articles from specific source
curl "http://localhost:3000/api/news/search/author?author=Reuters"
```

## Notes
- All search queries are case-insensitive
- Results are automatically cached for 5 minutes
- The API gracefully handles external service failures
- Response times improve significantly for cached requests
- Search queries should be URL-encoded for special characters