# EmpMint - Employee Management System

A modern, secure employee management and attendance tracking system built with React, Firebase, and Express.js.

## 🚀 Features

- ✅ **Secure Authentication** - JWT-based auth with role-based access control
- ✅ **Employee Management** - Complete CRUD operations for worker profiles
- ✅ **Attendance Tracking** - Daily attendance marking and reporting
- ✅ **Admin Dashboard** - Real-time statistics and management tools
- ✅ **Worker Portal** - Self-service portal for employees
- ✅ **Firebase Integration** - Firestore database for scalable data management
- ✅ **Security First** - Rate limiting, input validation, CORS, Helmet security headers
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile devices

## 🛡️ Security Features

- 🔒 Rate limiting on all API endpoints
- 🔒 CORS protection with origin validation
- 🔒 Helmet.js security headers
- 🔒 Input validation & sanitization (backend + frontend)
- 🔒 Password hashing with bcrypt
- 🔒 JWT tokens with expiration
- 🔒 Environment variable protection
- 🔒 XSS & injection prevention
- 🔒 Secure error handling

See [SECURITY.md](SECURITY.md) for complete security documentation.

## 📦 Tech Stack

**Frontend:**
- React 18
- React Router v6
- Tailwind CSS
- Firebase SDK
- Lucide Icons

**Backend:**
- Express.js
- Firebase Admin SDK
- Firestore Database
- JWT Authentication
- Bcrypt Password Hashing

**Security:**
- Helmet.js
- Express Rate Limit
- Express Validator
- CORS

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ installed
- Firebase project created
- Firebase Service Account Key (for backend)

### Installation

1. **Clone the repository**
   ```bash
   cd Employee\ 2
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Setup Firebase**
   - Get your Firebase Service Account Key from Firebase Console
   - Place it in `/backend/serviceAccountKey.json`
   - See [backend/FIREBASE_SETUP.md](backend/FIREBASE_SETUP.md) for detailed instructions

5. **Configure environment variables**
   ```bash
   cd backend
   # Edit .env with your configuration
   ```

   **Required environment variables:**
   ```env
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_SERVICE_ACCOUNT_KEY=serviceAccountKey.json
   JWT_SECRET=your_secure_random_secret
   ADMIN_EMAIL=admin@yourdomain.com
   ADMIN_PASSWORD=your_secure_password
   ```

6. **Validate environment**
   ```bash
   cd backend
   npm run validate:env
   ```

### Running the Application

1. **Start backend server**
   ```bash
   cd backend
   npm run dev
   ```
   Backend runs on `http://localhost:5001`

2. **Start frontend (in a new terminal)**
   ```bash
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`

## 📚 Documentation

- [Firebase Setup Guide](backend/FIREBASE_SETUP.md) - Complete Firebase integration guide
- [Security Documentation](SECURITY.md) - Security features and best practices

## 🔐 Default Credentials

**Admin Login:**
- Email: (set in `.env` file)
- Password: (set in `.env` file)

⚠️ **Important:** Change default credentials immediately in production!

## 🛠️ Available Scripts

### Frontend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

### Backend
```bash
npm run dev              # Start development server with nodemon
npm start                # Start production server
npm run test:firebase    # Run Firebase integration tests
npm run validate:env     # Validate environment variables
```

## 📊 API Endpoints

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
- `GET /me` - Get current worker profile (requires auth)

## 🗂️ Project Structure

```
Employee 2/
├── backend/
│   ├── models/           # Data models (Employee, Attendance)
│   ├── routes/           # API route handlers
│   ├── firebaseAdmin.js  # Firebase Admin initialization
│   ├── server.js         # Express server entry point
│   ├── .env              # Environment variables
│   └── .env.example      # Environment template
├── src/
│   ├── components/       # Reusable React components
│   ├── pages/            # Page components
│   ├── utils/            # Utility functions (validation)
│   ├── firebase.js       # Firebase client config
│   ├── App.jsx           # Main app component
│   └── main.jsx          # React entry point
├── SECURITY.md           # Security documentation
└── README.md             # This file
```

## 🧪 Testing

```bash
# Test Firebase integration
cd backend
npm run test:firebase

# Test environment validation
npm run validate:env
```

## ⚠️ Important Notes

- **Never commit** `serviceAccountKey.json` to version control
- **Never commit** `.env` files to version control
- **Always change** default admin credentials in production
- **Always use** HTTPS in production
- **Regularly backup** Firestore data

---

Built with ❤️ for efficient workforce management
