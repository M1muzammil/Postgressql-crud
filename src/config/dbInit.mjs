import { initTable } from '../models/userModel.mjs';

// Initialize database tables
async function initializeDatabase() {
  try {
    // Initialize users table
    await initTable();
    
    console.log('Database initialization completed successfully');
  } catch (error) {
    console.error('Database initialization failed:', error);
    process.exit(1); // Exit with error
  }
}

export default initializeDatabase;