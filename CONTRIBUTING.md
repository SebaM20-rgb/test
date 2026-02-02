# Contributing to North.ai

Thank you for your interest in contributing to North.ai! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/north-ai.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes
6. Commit your changes: `git commit -m "Add your feature"`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Create a Pull Request

## Development Setup

See [SETUP.md](SETUP.md) for detailed setup instructions.

### Quick Setup

```bash
# Install dependencies
npm run install:all

# Start backend (in one terminal)
cd backend && npm run dev

# Start frontend (in another terminal)
cd frontend && npm run dev
```

## Code Style

### TypeScript

- Use TypeScript for all new code
- Follow existing code style and patterns
- Use meaningful variable and function names
- Add types for all function parameters and return values

### Backend

- Use async/await for asynchronous operations
- Always use parameterized queries for database operations
- Validate all user input
- Handle errors appropriately
- Follow RESTful API conventions

### Frontend

- Use functional components with hooks
- Keep components small and focused
- Use TypeScript interfaces for props
- Follow React best practices
- Use Tailwind CSS for styling

## Testing

### Backend Tests

```bash
cd backend
npm test
```

### Writing Tests

- Write tests for all new features
- Include both positive and negative test cases
- Test edge cases
- Aim for high code coverage

## Commit Messages

Follow conventional commit format:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Examples:
- `feat: add user profile page`
- `fix: resolve login authentication bug`
- `docs: update API documentation`

## Pull Request Process

1. **Update Documentation**
   - Update README.md if needed
   - Update API.md for API changes
   - Add JSDoc comments for new functions

2. **Test Your Changes**
   - Run all tests
   - Test manually in browser
   - Test with different scenarios

3. **Code Review**
   - Address all review comments
   - Keep PR focused on one feature/fix
   - Keep PR size manageable

4. **PR Description**
   - Describe what changes were made
   - Explain why the changes were needed
   - Include screenshots for UI changes
   - Link related issues

## Feature Requests

To request a new feature:

1. Check if feature already exists or is planned
2. Open an issue with `feature` label
3. Describe the feature clearly
4. Explain use case and benefits
5. Wait for discussion and approval

## Bug Reports

To report a bug:

1. Check if bug is already reported
2. Open an issue with `bug` label
3. Include:
   - Clear description of the bug
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, versions)

## Project Structure

```
north.ai/
├── backend/               # Node.js Express API
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Express middleware
│   │   ├── services/     # Business logic
│   │   ├── models/       # Database models
│   │   ├── config/       # Configuration
│   │   └── db/          # Database migrations
│   └── package.json
└── frontend/             # React application
    ├── src/
    │   ├── components/   # React components
    │   ├── pages/        # Page components
    │   ├── services/     # API services
    │   ├── hooks/        # Custom hooks
    │   ├── types/        # TypeScript types
    │   └── utils/        # Utility functions
    └── package.json
```

## Adding New Features

### Backend Endpoint

1. Create controller in `backend/src/controllers/`
2. Add route in `backend/src/routes/`
3. Add validation middleware
4. Update API.md documentation
5. Write tests

### Frontend Component

1. Create component in `frontend/src/components/` or `frontend/src/pages/`
2. Add TypeScript types
3. Add to routing if needed
4. Style with Tailwind CSS
5. Test in browser

### Database Changes

1. Update schema in `backend/src/db/schema.sql`
2. Create migration script
3. Update models in `backend/src/models/`
4. Test migration locally

## Security Guidelines

- Never commit API keys or secrets
- Always validate user input
- Use parameterized queries
- Implement rate limiting
- Follow OWASP best practices
- Keep dependencies updated

## Questions?

- Open an issue for general questions
- Check existing documentation
- Review closed issues and PRs

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help newcomers
- Follow project guidelines

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in the project README.

Thank you for contributing to North.ai! 🚀
