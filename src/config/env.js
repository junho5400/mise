const requiredVars = ['MONGODB_URI', 'JWT_SECRET', 'TOGETHER_API_KEY'];

function validateEnv() {
  const missing = requiredVars.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    console.error(`FATAL: Missing required environment variables: ${missing.join(', ')}`);
    console.error('See .env.example for required configuration.');
    process.exit(1);
  }
}

module.exports = { validateEnv };
