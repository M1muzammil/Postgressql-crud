# Development Guide

This document provides guidelines and instructions for setting up and working in the development environment for this project.

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- PostgreSQL (v12 or higher)

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on the `.env.example` template
4. Set up the database:
   ```bash
   npm run db:reset
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

## Development Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with hot reloading
- `npm run dev:debug` - Start the development server with debugging enabled
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run db:test` - Test database connection
- `npm run db:seed` - Seed the database with sample data
- `npm run db:reset` - Reset and seed the database
- `npm run setup` - Run the setup script
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint and fix issues
- `npm run format` - Format code with Prettier
- `npm run prepare` - Run linting and formatting before commits

## Debugging

### VS Code

This project includes VS Code launch configurations for debugging:

1. **Launch Program** - Start and debug the server
2. **Attach to Process** - Attach to a running server (use with `npm run dev:debug`)
3. **Jest Tests** - Debug tests

### Browser DevTools

When running `npm run dev:debug`, you can also connect Chrome DevTools to debug the application:

1. Open Chrome
2. Navigate to `chrome://inspect`
3. Click on "Open dedicated DevTools for Node"

## Code Style

This project uses ESLint and Prettier to enforce code style. The configuration is defined in:

- `.eslintrc.json` - ESLint configuration
- `.prettierrc` - Prettier configuration

To ensure your code follows the style guidelines:

1. Install the ESLint and Prettier extensions for your editor
2. Enable format on save in your editor
3. Run `npm run lint` and `npm run format` before committing changes

## Testing

Tests are written using Jest and Supertest. Test files are located in the `tests` directory and follow the naming convention `*.test.mjs`.

To write a new test:

1. Create a new file in the appropriate subdirectory of `tests`
2. Import the necessary modules
3. Write your test cases
4. Run `npm test` to verify

## Environment Variables

The application uses the following environment variables:

- `PORT` - The port the server will listen on (default: 3000)
- `NODE_ENV` - The environment (development, test, production)
- `DB_USER` - PostgreSQL username
- `DB_HOST` - PostgreSQL host
- `DB_NAME` - PostgreSQL database name
- `DB_PASSWORD` - PostgreSQL password
- `DB_PORT` - PostgreSQL port

## Project Structure

```
├── config/           # Configuration files
├── controllers/      # Route controllers
├── middlewares/      # Express middlewares
├── models/           # Database models
├── public/           # Static files
├── routes/           # API routes
├── tests/            # Test files
├── utils/            # Utility functions
├── .env              # Environment variables
├── .eslintrc.json    # ESLint configuration
├── .prettierrc       # Prettier configuration
├── jest.config.mjs   # Jest configuration
├── nodemon.json      # Nodemon configuration
├── package.json      # Project metadata and dependencies
└── server.mjs        # Application entry point
```