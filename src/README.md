# Express PostgreSQL CRUD API

A RESTful CRUD API built with Express.js and PostgreSQL using the MVC (Model-View-Controller) pattern.

## Features

- Complete CRUD operations for user management
- MVC architecture for clean code organization
- PostgreSQL database integration
- Input validation and sanitization
- Error handling middleware
- Environment variable configuration

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database

## Installation

1. Clone the repository

```bash
git clone <repository-url>
cd express-postgres-crud
```

2. Install dependencies

```bash
npm install
```

3. Configure environment variables

Create a `.env` file in the root directory with the following variables:

```
PORT=3000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=crud_db
DB_PASSWORD=your_password
DB_PORT=5432
```

4. Create PostgreSQL database

```sql
CREATE DATABASE crud_db;
```

## Running the Application

### Development mode

```bash
npm run dev
```

### Production mode

```bash
npm start
```

## API Endpoints

### Users

- **GET /api/users** - Get all users
- **GET /api/users/:id** - Get a specific user by ID
- **POST /api/users** - Create a new user
- **PUT /api/users/:id** - Update a user
- **DELETE /api/users/:id** - Delete a user

## Request & Response Examples

### Create a User

**Request:**

```http
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

**Response:**

```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "created_at": "2023-08-01T12:00:00.000Z"
  }
}
```

## Project Structure

```
├── config/             # Configuration files
│   ├── db.js          # Database connection
│   └── dbInit.js      # Database initialization
├── controllers/       # Request handlers
│   └── userController.js
├── middlewares/       # Custom middleware functions
│   └── errorMiddleware.js
├── models/            # Database models
│   └── userModel.js
├── routes/            # API routes
│   └── userRoutes.js
├── utils/             # Utility functions
│   └── validation.js
├── .env               # Environment variables
├── package.json       # Project metadata and dependencies
├── README.md          # Project documentation
└── server.js          # Application entry point
```

## License

MIT