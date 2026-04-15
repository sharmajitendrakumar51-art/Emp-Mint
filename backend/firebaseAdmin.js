import { dirname, join } from 'path';

import admin from 'firebase-admin';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { readFileSync } from 'fs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
  let credential;
  
  // Check if service account key file path is provided
  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    const serviceAccountPath = join(__dirname, process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
    const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));
    credential = admin.credential.cert(serviceAccount);
    console.log('✅ Firebase Admin initialized with service account key');
  } else {
    // Use application default credentials (for development)
    credential = admin.credential.applicationDefault();
    console.log('⚠️  Firebase Admin using default credentials');
  }

  admin.initializeApp({
    credential,
    projectId: process.env.FIREBASE_PROJECT_ID || 'emp-mint'
  });
}

const db = admin.firestore();
const auth = admin.auth();

export { db, auth, admin };
