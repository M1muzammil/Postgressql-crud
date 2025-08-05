// import express from 'express';
// import cors from 'cors';
// import bodyParser from 'body-parser';
// import cookieParser from 'cookie-parser';
// import dotenv from 'dotenv';
// import { setupDatabase } from './config/dbSetup.mjs';

// // Load environment variables
// dotenv.config();

// // Set default NODE_ENV if not set
// process.env.NODE_ENV = process.env.NODE_ENV || 'development';

// // Initialize express app
// const app = express();

// // Middleware
// app.use(cors({
//   origin: 'http://localhost:3000',
//   credentials: true
// }));
// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(cookieParser());

// // Serve static files from the public directory
// app.use(express.static('public'));

// // Import routes
// import userRoutes from './routes/userRoutes.mjs';
// import authRoutes from './routes/authRoutes.mjs';

// // Import middlewares
// import { notFound, errorHandler } from './middlewares/errorMiddleware.mjs';

// // Use routes
// app.use('/api/users', userRoutes);
// app.use('/api/auth', authRoutes);

// // Root route
// app.get('/', (req, res) => {
//   res.json({ message: 'Welcome to the CRUD API' });
// });

// // Error handling middlewares
// app.use(notFound);
// app.use(errorHandler);

// // Set port and start server
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, async () => {
//   console.log(`Server is running on port ${PORT} in ${process.env.NODE_ENV} mode`);
  
//   // Setup database (initialize tables and seed data)
//   await setupDatabase();
// });














import express from 'express';
import { Pool } from 'pg';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

// PostgreSQL config
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'user_crud',
  password: 'admin123',
  port: 5432,
});


// DB_USER=postgres
// DB_HOST=localhost
// DB_NAME=user_crud
// DB_PASSWORD=admin123
// DB_PORT=5432

// ✅ Create users table if not exists
const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      age INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
  console.log('✅ users table is ready');
};

initDB();


app.post ('/users',async(res,req)=>{

const {name , email ,age} = req.body;
try {
  const result = await pool.query(
    'INSERT IINTO users (name,email, age, created_at) VALUES ($1, $2, $3, now()) RETURING *',
    [name, email, age]
  );
  res.status(201).json(result.rows[0]);
}
catch (error){
  console.error('Error creating user:', error);
  res.status(500).json({ error: 'Internal Server Error' });
}
  
})






// 🔄 GET all users
app.get('/users', async (req, res) => {
  const result = await pool.query('SELECT * FROM users ORDER BY id');
  res.json(result.rows);
});


// 🛑 Start Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
