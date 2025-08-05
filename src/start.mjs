

import { spawn } from 'child_process';
import path from 'path';
import dotenv from 'dotenv';
import fs from 'fs';
import { fileURLToPath } from 'url';

// Get the directory name of the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from .env file
dotenv.config();

// Set default NODE_ENV if not provided
const NODE_ENV = process.env.NODE_ENV || 'development';

// Check if PostgreSQL is installed
function checkPostgresInstallation() {
  return new Promise((resolve, reject) => {
    const checkCmd = process.platform === 'win32' ? 'where' : 'which';
    const psql = spawn(checkCmd, ['psql']);
    
    psql.on('close', (code) => {
      if (code === 0) {
        console.log('✅ PostgreSQL is installed');
        resolve(true);
      } else {
        console.warn('⚠️ PostgreSQL might not be installed or not in PATH');
        console.warn('Please make sure PostgreSQL is installed and running');
        resolve(false);
      }
    });
  });
}

// Start the application
async function startApp() {
  console.log(`Starting application in ${NODE_ENV} mode...`);
  
  // Check for PostgreSQL installation
  await checkPostgresInstallation();
  
  // Check if .env file exists
  if (!fs.existsSync(path.join(__dirname, '.env'))) {
    console.warn('⚠️ .env file not found, using default configuration');
  }
  
  // Determine which script to run
  const script = NODE_ENV === 'production' ? 'start' : 'dev';
  
  // Start the application
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const server = spawn(npm, ['run', script], {
    stdio: 'inherit',
    env: { ...process.env, NODE_ENV }
  });
  
  server.on('close', (code) => {
    if (code !== 0) {
      console.error(`Server process exited with code ${code}`);
      process.exit(code);
    }
  });
}

// Run the application
startApp().catch(err => {
  console.error('Failed to start application:', err);
  process.exit(1);
});