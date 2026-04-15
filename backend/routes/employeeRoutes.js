import { body, validationResult } from 'express-validator';

import Employee from '../models/Employee.js';
import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

// Validation middleware
const validateRegistration = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('phone').optional().matches(/^\d{10}$/).withMessage('Valid 10-digit phone number required'),
];

const validateLogin = [
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      message: 'Validation failed',
      errors: errors.array().map(err => ({ field: err.path, message: err.msg }))
    });
  }
  next();
};

const generateToken = (id) => {
  return jwt.sign({ id, role: 'worker' }, JWT_SECRET, { expiresIn: '7d' });
};

// Employee Register with validation
router.post('/register', validateRegistration, handleValidationErrors, async (req, res) => {
  const { name, email, password, phone, profession, experience, age, preferredLocation, dailyRate, fatherName, esicNumber, efpoNumber, bankAccountNumber, bankName, ifscCode } = req.body;
  try {
    const employee = await Employee.createEmployee({
      name: name.trim(),
      email,
      password,
      phone: phone?.trim(),
      profession: profession?.trim(),
      experience: experience?.trim(),
      age: age ? parseInt(age) : null,
      preferredLocation: preferredLocation?.trim(),
      dailyRate: dailyRate ? parseFloat(dailyRate) : null,
      fatherName: fatherName?.trim(), 
      esicNumber: esicNumber?.trim(), 
      efpoNumber: efpoNumber?.trim(), 
      bankAccountNumber: bankAccountNumber?.trim(), 
      bankName: bankName?.trim(), 
      ifscCode: ifscCode?.trim().toUpperCase()
    });

    if (employee) {
      res.status(201).json({
        _id: employee.id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        token: generateToken(employee.id),
      });
    } else {
      res.status(400).json({ message: 'Invalid employee data' });
    }
  } catch (error) {
    if (error.message.includes('already exists')) {
      return res.status(400).json({ message: error.message });
    }
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Employee Login with validation
router.post('/login', validateLogin, handleValidationErrors, async (req, res) => {
  const { email, password } = req.body;
  try {
    const employee = await Employee.findEmployeeByEmail(email);

    if (employee && (await Employee.verifyPassword(password, employee.password))) {
      res.json({
        _id: employee.id,
        name: employee.name,
        email: employee.email,
        role: employee.role,
        token: generateToken(employee.id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Middleware to protect routes
const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = await Employee.findEmployeeById(decoded.id);
      
      if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
      }
      
      next();
    } catch (error) {
      console.error('Auth middleware error:', error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }
  
  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Get current logged in employee
router.get('/me', protect, async (req, res) => {
  try {
    if (req.user) {
      // Remove password from response
      const { password, ...userData } = req.user;
      res.json(userData);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
