import pool from '../config/db.mjs';

/**
 * Test database connection and basic operations
 */
async function testDatabaseConnection() {
  console.log('Testing database connection...');
  
  try {
    // Test connection
    const client = await pool.connect();
    console.log('Successfully connected to PostgreSQL database');
    
    // Test query
    const result = await client.query('SELECT NOW() as current_time');
    console.log('Database query successful. Current time:', result.rows[0].current_time);
    
    // Release client
    client.release();
    console.log('Database connection test completed successfully');
    return true;
  } catch (error) {
    console.error('Database connection test failed:', error.message);
    return false;
  }
}

// Run the test if this file is executed directly
if (import.meta.url === import.meta.main) {
  testDatabaseConnection()
    .then(success => {
      if (!success) {
        process.exit(1);
      }
    })
    .catch(err => {
      console.error('Unexpected error:', err);
      process.exit(1);
    });
}

export { testDatabaseConnection };