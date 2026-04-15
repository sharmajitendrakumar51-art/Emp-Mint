import Attendance from '../models/Attendance.js';
import Employee from '../models/Employee.js';
import bcrypt from 'bcryptjs';
import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

// Admin Login (with secure credential check)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Check admin credentials from environment variables
    const adminEmail = process.env.ADMIN_EMAIL || 'admin123@gmail.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin@123';

    if (email === adminEmail && password === adminPassword) {
      const token = jwt.sign(
        { role: 'admin', email, isAdmin: true },
        JWT_SECRET,
        { expiresIn: '24h' }
      );
      return res.json({ token, user: { email, role: 'admin' } });
    } else {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Dashboard Stats
router.get('/dashboard-stats', async (req, res) => {
  try {
    const totalWorkers = await Employee.countEmployeesByRole('worker');
    
    // Get today's start and end date
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const todayPresent = await Attendance.countAttendanceByStatus(new Date(), 'Present');
    const todayAbsent = await Attendance.countAttendanceByStatus(new Date(), 'Absent');

    res.json({
      totalWorkers,
      todayPresent,
      todayAbsent,
      pendingAdvance: 12900 // placeholder since advance isn't fully modeled yet
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching dashboard stats', error: error.message });
  }
});

// Admin get list of all employees
router.get('/employees', async (req, res) => {
  try {
    const employees = await Employee.getAllEmployees({ role: 'worker' });
    // Remove password from response
    const employeesWithoutPassword = employees.map(emp => {
      const { password, ...employeeData } = emp;
      return employeeData;
    });
    res.json(employeesWithoutPassword);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching employees', error: error.message });
  }
});

// Admin get specific employee by ID
router.get('/employees/:id', async (req, res) => {
  try {
    const employee = await Employee.findEmployeeById(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    
    // Remove password from response
    const { password, ...employeeData } = employee;
    res.json(employeeData);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching employee', error: error.message });
  }
});

// Admin delete an employee
router.delete('/employees/:id', async (req, res) => {
  try {
    const result = await Employee.deleteEmployee(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Error deleting employee', error: error.message });
  }
});

// Mark Attendance
router.post('/attendance', async (req, res) => {
  try {
    const { workerId, date, status } = req.body;
    const record = await Attendance.markAttendance(workerId, date, status);
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: 'Error marking attendance', error: error.message });
  }
});

// Get Attendance for a specific date
router.get('/attendance', async (req, res) => {
  try {
    const { date } = req.query;
    const queryDate = date ? new Date(date) : new Date();
    
    const attendances = await Attendance.getAttendanceByDate(queryDate);
    res.json(attendances);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching attendance', error: error.message });
  }
});

export default router;
