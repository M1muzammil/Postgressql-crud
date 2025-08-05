import pool from '../config/db.mjs';
import User from '../models/userModel.mjs';

/**
 * Seed the database with initial data
 */
async function seedDatabase() {
  console.log('Seeding database with initial data...');
  
  try {
    // Make sure the users table exists
    await User.initTable();
    
    // Sample users data
    const sampleUsers = [
      {
        name: 'John Doe',
        email: 'john@example.com',
        age: 30
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        age: 25
      },
      {
        name: 'Bob Johnson',
        email: 'bob@example.com',
        age: 35
      }
    ];
    
    // Check if users already exist
    const existingUsers = await pool.query('SELECT COUNT(*) FROM users');
    if (parseInt(existingUsers.rows[0].count) > 0) {
      console.log('Database already has users, skipping seed operation');
      return true;
    }
    
    // Insert sample users
    for (const userData of sampleUsers) {
      await User.create(userData);
      console.log(`Created user: ${userData.name}`);
    }
    
    console.log('Database seeding completed successfully');
    return true;
  } catch (error) {
    console.error('Database seeding failed:', error.message);
    return false;
  }
}

// Run the seeding if this file is executed directly
if (import.meta.url === import.meta.main) {
  seedDatabase()
    .then(success => {
      if (!success) {
        process.exit(1);
      }
      process.exit(0);
    })
    .catch(err => {
      console.error('Unexpected error:', err);
      process.exit(1);
    });
}

export { seedDatabase };