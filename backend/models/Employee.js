import { auth, db } from '../firebaseAdmin.js';

import bcrypt from 'bcryptjs';

const employeesCollection = db.collection('employees');

// Create a new employee
export const createEmployee = async (employeeData) => {
  try {
    const { email, password, ...otherData } = employeeData;
    
    // Check if employee already exists
    const existingEmployee = await employeesCollection.where('email', '==', email).get();
    if (!existingEmployee.empty) {
      throw new Error('Employee already exists with this email');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Remove undefined values (Firestore doesn't accept them)
    const cleanData = {};
    Object.keys(otherData).forEach(key => {
      if (otherData[key] !== undefined && otherData[key] !== null) {
        cleanData[key] = otherData[key];
      }
    });

    // Create employee document
    const employeeDoc = {
      ...cleanData,
      email,
      password: hashedPassword,
      role: employeeData.role || 'worker',
      joinDate: new Date(),
      status: 'Active',
      rating: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const docRef = await employeesCollection.add(employeeDoc);
    
    return {
      id: docRef.id,
      ...employeeDoc
    };
  } catch (error) {
    throw new Error(`Error creating employee: ${error.message}`);
  }
};

// Find employee by email
export const findEmployeeByEmail = async (email) => {
  try {
    const snapshot = await employeesCollection.where('email', '==', email).get();
    
    if (snapshot.empty) {
      return null;
    }

    const doc = snapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data()
    };
  } catch (error) {
    throw new Error(`Error finding employee: ${error.message}`);
  }
};

// Find employee by ID
export const findEmployeeById = async (id) => {
  try {
    const doc = await employeesCollection.doc(id).get();
    
    if (!doc.exists) {
      return null;
    }

    return {
      id: doc.id,
      ...doc.data()
    };
  } catch (error) {
    throw new Error(`Error finding employee: ${error.message}`);
  }
};

// Update employee
export const updateEmployee = async (id, updateData) => {
  try {
    const docRef = employeesCollection.doc(id);
    await docRef.update({
      ...updateData,
      updatedAt: new Date()
    });

    const updatedDoc = await docRef.get();
    return {
      id: updatedDoc.id,
      ...updatedDoc.data()
    };
  } catch (error) {
    throw new Error(`Error updating employee: ${error.message}`);
  }
};

// Delete employee
export const deleteEmployee = async (id) => {
  try {
    await employeesCollection.doc(id).delete();
    return { message: 'Employee deleted successfully' };
  } catch (error) {
    throw new Error(`Error deleting employee: ${error.message}`);
  }
};

// Get all employees (with optional filter)
export const getAllEmployees = async (filter = {}) => {
  try {
    let query = employeesCollection;
    
    if (filter.role) {
      query = query.where('role', '==', filter.role);
    }

    const snapshot = await query.orderBy('createdAt', 'desc').get();
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    throw new Error(`Error fetching employees: ${error.message}`);
  }
};

// Verify password
export const verifyPassword = async (enteredPassword, hashedPassword) => {
  return await bcrypt.compare(enteredPassword, hashedPassword);
};

// Count employees by role
export const countEmployeesByRole = async (role) => {
  try {
    const snapshot = await employeesCollection.where('role', '==', role).count().get();
    return snapshot.data().count;
  } catch (error) {
    throw new Error(`Error counting employees: ${error.message}`);
  }
};

export default {
  createEmployee,
  findEmployeeByEmail,
  findEmployeeById,
  updateEmployee,
  deleteEmployee,
  getAllEmployees,
  verifyPassword,
  countEmployeesByRole
};

