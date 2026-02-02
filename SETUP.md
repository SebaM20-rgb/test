# North.ai Setup Guide

This guide will walk you through setting up the North.ai application from scratch.

## Quick Start (Docker - Recommended)

### Prerequisites
- Docker and Docker Compose installed
- Skyreels API key

### Steps

1. **Clone and navigate to the project**
```bash
cd north.ai
```

2. **Create environment file**
```bash
cp .env.example .env
```

3. **Edit .env and add your Skyreels API key**
```bash
nano .env  # or use your preferred editor
```

Add:
```env
SKYREELS_API_KEY=your_actual_api_key_here
JWT_SECRET=some_random_secure_string_here
```

4. **Start all services**
```bash
docker-compose up -d
```

5. **Run database migrations**
```bash
docker-compose exec backend npm run migrate
```

6. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Manual Setup (Development)

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 15+
- Skyreels API key

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up PostgreSQL database**
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE northai;

# Exit psql
\q
```

4. **Configure environment**
```bash
cp .env.example .env
```

Edit `.env` with your settings:
```env
PORT=3001
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=northai
DB_USER=postgres
DB_PASSWORD=your_postgres_password
JWT_SECRET=your_jwt_secret_min_32_chars
SKYREELS_API_KEY=your_skyreels_api_key
SKYREELS_API_URL=https://api.skyreels.com
CORS_ORIGIN=http://localhost:3000
```

5. **Run database migrations**
```bash
npm run migrate
```

6. **Start development server**
```bash
npm run dev
```

The backend will be running at http://localhost:3001

### Frontend Setup

1. **Navigate to frontend directory** (in a new terminal)
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The frontend will be running at http://localhost:3000

## Testing the Installation

1. **Open your browser**
Go to http://localhost:3000

2. **Register a new account**
Click "Sign Up" and create an account

3. **Generate content**
- Navigate to "Generate"
- Enter a prompt like "Write a short blog post about AI"
- Click "Generate Content"
- Wait for the AI to generate your content

4. **View history**
Navigate to "History" to see your generated content

## Troubleshooting

### Backend won't start
- Check if PostgreSQL is running: `pg_isready`
- Verify database exists: `psql -l | grep northai`
- Check environment variables in `.env`
- Check logs for errors: `npm run dev`

### Frontend won't start
- Check if backend is running on port 3001
- Verify no port conflicts on 3000
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

### Database connection issues
- Verify PostgreSQL credentials in `.env`
- Check if PostgreSQL is accepting connections: `psql -U postgres -d northai`
- Ensure database was created: `psql -U postgres -l`

### Docker issues
- Check if ports are available: `lsof -i :3000,3001,5432`
- View logs: `docker-compose logs -f`
- Restart services: `docker-compose restart`
- Full cleanup and restart:
  ```bash
  docker-compose down -v
  docker-compose up -d --build
  docker-compose exec backend npm run migrate
  ```

### API key issues
- Verify SKYREELS_API_KEY is set in `.env`
- Check API key is valid
- Try testing the API key with curl:
  ```bash
  curl -H "Authorization: Bearer YOUR_API_KEY" https://api.skyreels.com/health
  ```

### CORS issues
- Ensure CORS_ORIGIN in backend .env matches frontend URL
- Default should be `http://localhost:3000`

## Environment Variables Reference

### Required
- `SKYREELS_API_KEY` - Your Skyreels API key (get from Skyreels dashboard)
- `JWT_SECRET` - Secret for JWT token signing (min 32 characters)
- `DB_PASSWORD` - PostgreSQL password

### Optional (have defaults)
- `PORT` - Backend server port (default: 3001)
- `NODE_ENV` - Environment mode (default: development)
- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 5432)
- `DB_NAME` - Database name (default: northai)
- `DB_USER` - Database user (default: postgres)
- `SKYREELS_API_URL` - Skyreels API URL (default: https://api.skyreels.com)
- `CORS_ORIGIN` - Allowed CORS origin (default: http://localhost:3000)

## Next Steps

1. **Customize the application**
   - Modify UI in `frontend/src/`
   - Add new API endpoints in `backend/src/routes/`
   - Extend database schema in `backend/src/db/schema.sql`

2. **Deploy to production**
   - See README.md for production deployment guide
   - Use environment-specific configurations
   - Set up HTTPS/TLS
   - Configure production database

3. **Add features**
   - Implement additional content types
   - Add content editing capabilities
   - Integrate analytics
   - Add payment processing for API usage

## Support

For issues, check:
1. This SETUP.md guide
2. README.md for detailed documentation
3. GitHub issues
4. Backend logs: `npm run dev` in backend directory
5. Frontend console: Browser Developer Tools

## Security Checklist

Before deploying:
- [ ] Changed JWT_SECRET from default
- [ ] Added Skyreels API key
- [ ] Configured strong database password
- [ ] Reviewed .gitignore to prevent committing secrets
- [ ] Set NODE_ENV=production
- [ ] Configured HTTPS/TLS
- [ ] Set up database backups
- [ ] Reviewed rate limiting settings
- [ ] Updated CORS_ORIGIN for production domain
