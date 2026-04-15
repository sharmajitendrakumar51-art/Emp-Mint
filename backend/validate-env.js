import dotenv from 'dotenv';

dotenv.config();

const requiredEnvVars = [
  'FIREBASE_PROJECT_ID',
  'JWT_SECRET'
];

const optionalEnvVars = [
  'FIREBASE_SERVICE_ACCOUNT_KEY',
  'ADMIN_EMAIL',
  'ADMIN_PASSWORD',
  'PORT',
  'NODE_ENV',
  'FRONTEND_URL'
];

console.log('🔍 Validating environment variables...\n');

let hasErrors = false;

// Check required variables
requiredEnvVars.forEach(varName => {
  if (!process.env[varName]) {
    console.error(`❌ Missing required variable: ${varName}`);
    hasErrors = true;
  } else {
    console.log(`✅ ${varName} is set`);
  }
});

// Check optional variables
console.log('\n📋 Optional variables:');
optionalEnvVars.forEach(varName => {
  if (process.env[varName]) {
    console.log(`✅ ${varName} is set`);
  } else {
    console.log(`⚠️  ${varName} is not set (using default)`);
  }
});

// Security checks
console.log('\n🔒 Security checks:');

if (process.env.JWT_SECRET && process.env.JWT_SECRET.length < 32) {
  console.error('❌ JWT_SECRET is too short (minimum 32 characters recommended)');
  hasErrors = true;
} else {
  console.log('✅ JWT_SECRET length is adequate');
}

if (process.env.NODE_ENV === 'production') {
  console.log('✅ Running in production mode');
  
  if (!process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    console.error('❌ FIREBASE_SERVICE_ACCOUNT_KEY is required in production');
    hasErrors = true;
  } else {
    console.log('✅ Firebase service account key is configured');
  }
} else {
  console.log('⚠️  Running in development mode');
}

if (hasErrors) {
  console.error('\n❌ Environment validation failed. Please fix the errors above.');
  process.exit(1);
} else {
  console.log('\n✅ Environment validation passed!\n');
}
