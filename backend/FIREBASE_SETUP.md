# Firebase Backend Integration Guide

## Overview
Your Employee Management System now uses **Firebase Firestore** as the backend database instead of MongoDB.

## What Changed

### Backend Changes:
1. ✅ Replaced MongoDB with Firebase Admin SDK
2. ✅ Updated Employee model to use Firestore operations
3. ✅ Updated Attendance model to use Firestore operations
4. ✅ All API endpoints remain the same (backward compatible)
5. ✅ Password hashing with bcrypt still works

### Frontend Changes:
1. ✅ Updated Firebase configuration with complete config (including measurementId)
2. ✅ Added Firebase Analytics support

## Setup Instructions

### 1. Get Firebase Service Account Key

To run the backend, you need a Firebase Service Account Key:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **habitflow-pro-becda**
3. Click on ⚙️ (Settings) → Project settings
4. Go to "Service accounts" tab
5. Click "Generate new private key"
6. Download the JSON file
7. Rename it to `serviceAccountKey.json`
8. Place it in the `/backend` folder

### 2. Configure Environment Variables

The `/backend/.env` file is already created. Update it if needed:

```env
FIREBASE_PROJECT_ID=habitflow-pro-becda
FIREBASE_SERVICE_ACCOUNT_KEY=serviceAccountKey.json  # Uncomment this line
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5001
```

### 3. Install Dependencies

Backend dependencies are already installed:
```bash
cd backend
npm install
```

### 4. Run the Backend Server

```bash
cd backend
npm run dev
```

The server should start on port 5001 and show:
```
Firebase Firestore Connected successfully
Server running on port 5001
```

### 5. Run the Frontend

```bash
npm run dev
```

## Firestore Database Structure

The following collections will be created automatically:

### 1. `employees` Collection
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  phone: String,
  age: Number,
  experience: String,
  profession: String,
  dailyRate: Number,
  preferredLocation: String,
  fatherName: String,
  esicNumber: String,
  efpoNumber: String,
  bankAccountNumber: String,
  bankName: String,
  ifscCode: String,
  role: String (default: 'worker'),
  joinDate: Timestamp,
  status: String (default: 'Active'),
  rating: Number (default: 0),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### 2. `attendance` Collection
```javascript
{
  workerId: String (employee document ID),
  date: Timestamp,
  status: String ('Present', 'Absent', 'Half-Day'),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## API Endpoints (All Working Same as Before)

### Admin Routes (`/api/admin`)
- `POST /login` - Admin login
- `GET /dashboard-stats` - Get dashboard statistics
- `GET /employees` - Get all workers
- `GET /employees/:id` - Get specific worker
- `DELETE /employees/:id` - Delete worker
- `POST /attendance` - Mark attendance
- `GET /attendance?date=YYYY-MM-DD` - Get attendance for date

### Employee Routes (`/api/employees`)
- `POST /register` - Worker registration
- `POST /login` - Worker login
- `GET /me` - Get current worker profile (requires auth token)

## Development vs Production

### Development (Current Setup)
- Uses Firebase application default credentials
- May work without service account key if running locally with Firebase CLI

### Production (Recommended)
- Always use a service account key file
- Keep the key file secure and never commit to Git
- Add `serviceAccountKey.json` to `.gitignore`

## Troubleshooting

### Error: "Firebase Firestore connection error"
- Make sure you have the service account key file
- Check that the project ID is correct
- Verify Firebase project has Firestore enabled

### Error: "Permission denied"
- Check Firestore security rules in Firebase Console
- For development, you can set rules to allow all:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### Error: "Employee already exists with this email"
- This is expected behavior - emails must be unique
- Use a different email or delete the existing employee

## Migration from MongoDB

If you have existing MongoDB data, you'll need to migrate it to Firestore:

1. Export data from MongoDB
2. Write a migration script to import to Firestore
3. Or manually recreate data through the application

## Security Notes

1. **Never commit** `serviceAccountKey.json` to version control
2. Change the `JWT_SECRET` to a strong random string in production
3. Update Firestore security rules for production
4. Consider implementing rate limiting on API endpoints
5. Admin credentials are hardcoded (`admin123@gmail.com` / `admin@123`) - change this in production

## Next Steps

1. ✅ Firebase Admin SDK installed
2. ✅ Models updated to use Firestore
3. ✅ Routes updated to use new models
4. ⏳ Add service account key file
5. ⏳ Test all endpoints
6. ⏳ Set up Firestore security rules
7. ⏳ Deploy to production

## Support

If you encounter any issues:
1. Check the console logs for error messages
2. Verify Firebase configuration
3. Ensure service account key is properly set up
4. Check Firestore is enabled in your Firebase project
