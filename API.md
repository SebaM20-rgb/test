# North.ai API Documentation

Base URL: `http://localhost:3001/api` (development)

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### Register User

**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "first_name": "John",
  "last_name": "Doe"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe"
  }
}
```

**Error Responses:**
- `400` - Email already registered
- `400` - Validation failed

### Login

**POST** `/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe"
  }
}
```

**Error Responses:**
- `401` - Invalid credentials

## Content Generation

### Generate Content

**POST** `/content/generate` 🔒

Generate AI content using Skyreels API.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "prompt": "Write a blog post about artificial intelligence and its impact on society",
  "content_type": "blog",
  "title": "AI and Society",
  "parameters": {
    "tone": "professional",
    "temperature": 0.7,
    "max_tokens": 1000
  }
}
```

**Parameters:**
- `prompt` (required): Description of content to generate
- `content_type` (optional): Type of content (text, blog, social, marketing, email)
- `title` (optional): Title for the generated content
- `parameters` (optional): Additional generation parameters
  - `tone`: professional, casual, friendly, formal, creative
  - `temperature`: 0.0 to 1.0 (higher = more creative)
  - `max_tokens`: Maximum tokens to generate
  - `style`: Additional style preferences

**Response (201):**
```json
{
  "message": "Content generated successfully",
  "content": {
    "id": 1,
    "title": "AI and Society",
    "content": "Artificial intelligence has transformed...",
    "content_type": "blog",
    "created_at": "2024-02-02T10:30:00.000Z"
  }
}
```

**Error Responses:**
- `400` - Invalid prompt or parameters
- `401` - Unauthorized
- `429` - Rate limit exceeded
- `500` - Skyreels API error

### Get Content History

**GET** `/content` 🔒

Retrieve user's generated content history.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `limit` (optional, default: 50): Number of items to return
- `offset` (optional, default: 0): Number of items to skip

**Example:**
```
GET /content?limit=20&offset=0
```

**Response (200):**
```json
{
  "contents": [
    {
      "id": 2,
      "title": "AI and Society",
      "content": "Artificial intelligence has transformed...",
      "content_type": "blog",
      "created_at": "2024-02-02T10:30:00.000Z"
    },
    {
      "id": 1,
      "title": "Marketing Copy",
      "content": "Discover the power of...",
      "content_type": "marketing",
      "created_at": "2024-02-01T15:20:00.000Z"
    }
  ],
  "pagination": {
    "limit": 20,
    "offset": 0,
    "count": 2
  }
}
```

**Error Responses:**
- `401` - Unauthorized

### Get Specific Content

**GET** `/content/:id` 🔒

Retrieve specific generated content by ID.

**Headers:**
```
Authorization: Bearer <token>
```

**Example:**
```
GET /content/1
```

**Response (200):**
```json
{
  "id": 1,
  "title": "AI and Society",
  "content": "Artificial intelligence has transformed...",
  "content_type": "blog",
  "parameters": {
    "tone": "professional",
    "temperature": 0.7
  },
  "created_at": "2024-02-02T10:30:00.000Z"
}
```

**Error Responses:**
- `400` - Invalid content ID
- `401` - Unauthorized
- `404` - Content not found

### Delete Content

**DELETE** `/content/:id` 🔒

Delete specific generated content.

**Headers:**
```
Authorization: Bearer <token>
```

**Example:**
```
DELETE /content/1
```

**Response (200):**
```json
{
  "message": "Content deleted successfully"
}
```

**Error Responses:**
- `400` - Invalid content ID
- `401` - Unauthorized
- `404` - Content not found

## Health Check

### API Health

**GET** `/health`

Check API health status.

**Response (200):**
```json
{
  "status": "ok",
  "timestamp": "2024-02-02T10:30:00.000Z"
}
```

## Rate Limiting

The API implements rate limiting to prevent abuse:
- **Window**: 15 minutes (900,000 ms)
- **Max Requests**: 100 per window per IP address

When rate limit is exceeded:

**Response (429):**
```json
{
  "error": "Too many requests from this IP, please try again later"
}
```

## Error Responses

All error responses follow this format:

```json
{
  "error": "Error message description"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/missing token)
- `404` - Not Found
- `429` - Too Many Requests (rate limit)
- `500` - Internal Server Error

## Content Types

Supported content types for generation:
- `text` - General text content
- `blog` - Blog post format
- `social` - Social media content
- `marketing` - Marketing copy
- `email` - Email content

## Tone Options

Available tone settings:
- `professional` - Formal business tone
- `casual` - Relaxed, informal tone
- `friendly` - Warm and approachable
- `formal` - Very formal and official
- `creative` - Artistic and imaginative

## Examples

### cURL Examples

**Register:**
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "first_name": "Test",
    "last_name": "User"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Generate Content:**
```bash
curl -X POST http://localhost:3001/api/content/generate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "prompt": "Write a social media post about productivity",
    "content_type": "social",
    "parameters": {
      "tone": "friendly",
      "temperature": 0.8
    }
  }'
```

**Get Content:**
```bash
curl -X GET http://localhost:3001/api/content \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### JavaScript/Axios Examples

**Register:**
```javascript
const response = await axios.post('/api/auth/register', {
  email: 'test@example.com',
  password: 'password123',
  first_name: 'Test',
  last_name: 'User'
});
const { token, user } = response.data;
```

**Generate Content:**
```javascript
const response = await axios.post('/api/content/generate', {
  prompt: 'Write a blog post about AI',
  content_type: 'blog',
  title: 'The Future of AI',
  parameters: {
    tone: 'professional',
    temperature: 0.7
  }
}, {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## WebSocket Support

Currently not implemented. All communication is via REST API.

## Versioning

Current API version: `v1`

Future versions will be available at `/api/v2`, etc.

## Support

For API issues:
1. Check this documentation
2. Review error messages
3. Check backend logs
4. Open an issue on GitHub
