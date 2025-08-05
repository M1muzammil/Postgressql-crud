import initializeDatabase from './dbInit.mjs';
import { seedDatabase } from '../utils/dbSeed.mjs';

/**
 * Set up the database - initialize tables and seed with initial data
 */
async function setupDatabase() {
  try {
    // Initialize database tables
    await initializeDatabase();
    
    // Seed database with initial data if in development mode
    if (process.env.NODE_ENV !== 'production') {
      await seedDatabase();
    }
    
    console.log('Database setup completed successfully');
    return true;
  } catch (error) {
    console.error('Database setup failed:', error);
    return false;
  }
}

export { setupDatabase };