# North.ai - AI Content Generator

A full-stack AI content generator application that integrates with the Skyreels API to create compelling content using advanced AI technology.

## Features

- 🤖 **AI-Powered Content Generation** - Generate high-quality content using Skyreels API
- 🔐 **User Authentication** - Secure JWT-based authentication system
- 📝 **Content Management** - Save, view, and manage generated content
- 📊 **Usage Tracking** - Track API usage and content generation history
- 🎨 **Responsive Design** - Beautiful UI that works on desktop and mobile
- 🔒 **Security First** - Rate limiting, input validation, and secure API key management

## Tech Stack

### Backend
- **Node.js** with **Express.js** - REST API
- **TypeScript** - Type-safe code
- **PostgreSQL** - Relational database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Axios** - Skyreels API integration
- **Helmet** - Security headers
- **Express Rate Limit** - API rate limiting

### Frontend
- **React 18** with **TypeScript**
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Vite** - Build tool and dev server
- **Axios** - HTTP client

### DevOps
- **Docker** & **Docker Compose** - Containerization
- **PostgreSQL** - Database
- **Nginx** - Frontend web server

## Project Structure

```
north.ai/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Request handlers
│   │   ├── routes/           # API routes
│   │   ├── middleware/       # Auth, validation, error handling
│   │   ├── services/         # Skyreels API integration
│   │   ├── models/           # Database models
│   │   ├── config/           # Configuration files
│   │   ├── db/               # Database schema and migrations
│   │   └── app.ts            # Express app entry point
│   ├── .env.example          # Environment variables template
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API client
│   │   ├── hooks/            # Custom React hooks
│   │   ├── types/            # TypeScript types
│   │   ├── App.tsx           # Main app component
│   │   └── main.tsx          # Entry point
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml
├── Dockerfile.backend
├── Dockerfile.frontend
├── nginx.conf
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 15+
- Docker and Docker Compose (optional, for containerized deployment)
- Skyreels API key

### Local Development Setup

#### 1. Clone the repository

```bash
git clone <repository-url>
cd north.ai
```

#### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your configuration
# IMPORTANT: Add your SKYREELS_API_KEY
nano .env
```

Required environment variables in `.env`:
```env
PORT=3001
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=northai
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key_here
SKYREELS_API_KEY=your_skyreels_api_key_here
SKYREELS_API_URL=https://api.skyreels.com
CORS_ORIGIN=http://localhost:3000
```

#### 3. Database Setup

```bash
# Create PostgreSQL database
createdb northai

# Run migrations
npm run migrate
```

#### 4. Start Backend Server

```bash
# Development mode with hot reload
npm run dev

# Production build
npm run build
npm start
```

The backend API will be running at `http://localhost:3001`

#### 5. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be running at `http://localhost:3000`

### Docker Deployment

#### 1. Create environment file

```bash
# Create .env file in root directory
cp backend/.env.example .env

# Edit and add your configuration
nano .env
```

#### 2. Build and run with Docker Compose

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Services will be available at:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:3001`
- PostgreSQL: `localhost:5432`

#### 3. Run database migrations

```bash
docker-compose exec backend npm run migrate
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "first_name": "John",
    "last_name": "Doe"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

### Content Generation (Protected)

- `POST /api/content/generate` - Generate new content
  ```json
  {
    "prompt": "Write a blog post about AI",
    "content_type": "blog",
    "title": "My Blog Post",
    "parameters": {
      "tone": "professional",
      "temperature": 0.7
    }
  }
  ```

- `GET /api/content` - Get user's content history
  - Query params: `limit`, `offset`

- `GET /api/content/:id` - Get specific content by ID

- `DELETE /api/content/:id` - Delete content

### Health Check

- `GET /health` - API health check

## Security Features

### API Key Management
- Skyreels API key stored in environment variables only
- Never exposed to frontend or committed to repository
- Environment-specific configuration

### Authentication & Authorization
- JWT-based authentication with 7-day expiration
- Password hashing with bcrypt (10 rounds)
- Protected routes require valid authentication token
- User-scoped data access (users can only access their own content)

### Input Validation
- Request validation using express-validator
- SQL injection prevention via parameterized queries
- XSS protection through input sanitization

### Rate Limiting
- API rate limiting (100 requests per 15 minutes by default)
- Configurable via environment variables
- Per-IP address tracking

### Security Headers
- Helmet.js for security headers
- CORS configuration
- HTTPS/TLS ready

## Environment Variables

### Backend

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Backend server port | 3001 | No |
| `NODE_ENV` | Environment mode | development | No |
| `DB_HOST` | PostgreSQL host | localhost | Yes |
| `DB_PORT` | PostgreSQL port | 5432 | Yes |
| `DB_NAME` | Database name | northai | Yes |
| `DB_USER` | Database user | postgres | Yes |
| `DB_PASSWORD` | Database password | - | Yes |
| `JWT_SECRET` | JWT signing secret | - | Yes |
| `SKYREELS_API_KEY` | Skyreels API key | - | **Yes** |
| `SKYREELS_API_URL` | Skyreels API base URL | https://api.skyreels.com | No |
| `CORS_ORIGIN` | Allowed CORS origin | http://localhost:3000 | No |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 | No |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 | No |

## Development

### Backend Development

```bash
cd backend
npm run dev  # Starts with hot reload
```

### Frontend Development

```bash
cd frontend
npm run dev  # Starts Vite dev server
```

### Building for Production

```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

## Testing

### Backend Tests
```bash
cd backend
npm test
```

## Deployment

### Production Checklist

- [ ] Set strong `JWT_SECRET` in production
- [ ] Configure production database credentials
- [ ] Set `NODE_ENV=production`
- [ ] Add your `SKYREELS_API_KEY`
- [ ] Configure CORS for production domain
- [ ] Enable HTTPS/TLS
- [ ] Set up database backups
- [ ] Configure logging and monitoring
- [ ] Review rate limiting settings
- [ ] Set up reverse proxy (nginx/apache)

### Docker Production Deployment

```bash
# Build for production
docker-compose build

# Start services
docker-compose up -d

# Run migrations
docker-compose exec backend npm run migrate

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists: `psql -l`

### API Key Issues
- Verify `SKYREELS_API_KEY` is set in `.env`
- Check API key is valid and active
- Review Skyreels API documentation for any changes

### CORS Issues
- Ensure `CORS_ORIGIN` matches your frontend URL
- Check backend is running and accessible

### Port Conflicts
- Change `PORT` in backend `.env` if 3001 is in use
- Change frontend port in `vite.config.ts` if 3000 is in use

## License

MIT License

## Support

For issues and questions, please open an issue on the repository.

---

Built with ❤️ using Node.js, React, and Skyreels AI
