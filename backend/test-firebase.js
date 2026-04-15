import Attendance from './models/Attendance.js';
import Employee from './models/Employee.js';
import { db } from './firebaseAdmin.js';

console.log('🧪 Testing Firebase Integration...\n');

// Test 1: Firebase Connection
async function testConnection() {
  try {
    await db.collection('_test').doc('connection').get();
    console.log('✅ Test 1: Firebase Connection - PASSED');
    return true;
  } catch (error) {
    console.log('❌ Test 1: Firebase Connection - FAILED');
    console.error('   Error:', error.message);
    return false;
  }
}

// Test 2: Create Employee
async function testCreateEmployee() {
  try {
    const testEmployee = {
      name: 'Test Worker',
      email: `test${Date.now()}@example.com`,
      password: 'testpassword123',
      phone: '9876543210',
      profession: 'Developer',
      role: 'worker'
    };

    const employee = await Employee.createEmployee(testEmployee);
    
    if (employee.id && employee.email === testEmployee.email) {
      console.log('✅ Test 2: Create Employee - PASSED');
      console.log('   Employee ID:', employee.id);
      return employee.id;
    } else {
      throw new Error('Employee creation failed');
    }
  } catch (error) {
    console.log('❌ Test 2: Create Employee - FAILED');
    console.error('   Error:', error.message);
    return null;
  }
}

// Test 3: Find Employee by Email
async function testFindEmployeeByEmail(email) {
  try {
    const employee = await Employee.findEmployeeByEmail(email);
    
    if (employee && employee.email === email) {
      console.log('✅ Test 3: Find Employee by Email - PASSED');
      return employee;
    } else {
      throw new Error('Employee not found');
    }
  } catch (error) {
    console.log('❌ Test 3: Find Employee by Email - FAILED');
    console.error('   Error:', error.message);
    return null;
  }
}

// Test 4: Verify Password
async function testVerifyPassword(employee) {
  try {
    const isValid = await Employee.verifyPassword('testpassword123', employee.password);
    
    if (isValid) {
      console.log('✅ Test 4: Verify Password - PASSED');
      return true;
    } else {
      throw new Error('Password verification failed');
    }
  } catch (error) {
    console.log('❌ Test 4: Verify Password - FAILED');
    console.error('   Error:', error.message);
    return false;
  }
}

// Test 5: Mark Attendance
async function testMarkAttendance(workerId) {
  try {
    const today = new Date();
    const attendance = await Attendance.markAttendance(workerId, today, 'Present');
    
    if (attendance.workerId === workerId) {
      console.log('✅ Test 5: Mark Attendance - PASSED');
      return true;
    } else {
      throw new Error('Attendance marking failed');
    }
  } catch (error) {
    console.log('❌ Test 5: Mark Attendance - FAILED');
    console.error('   Error:', error.message);
    return false;
  }
}

// Test 6: Get Attendance by Date
async function testGetAttendanceByDate() {
  try {
    const today = new Date();
    const attendances = await Attendance.getAttendanceByDate(today);
    
    console.log('✅ Test 6: Get Attendance by Date - PASSED');
    console.log('   Records found:', attendances.length);
    return true;
  } catch (error) {
    console.log('❌ Test 6: Get Attendance by Date - FAILED');
    console.error('   Error:', error.message);
    return false;
  }
}

// Test 7: Get All Employees
async function testGetAllEmployees() {
  try {
    const employees = await Employee.getAllEmployees({ role: 'worker' });
    
    console.log('✅ Test 7: Get All Employees - PASSED');
    console.log('   Total workers:', employees.length);
    return true;
  } catch (error) {
    console.log('❌ Test 7: Get All Employees - FAILED');
    console.error('   Error:', error.message);
    return false;
  }
}

// Test 8: Count Employees by Role
async function testCountEmployees() {
  try {
    const count = await Employee.countEmployeesByRole('worker');
    
    console.log('✅ Test 8: Count Employees by Role - PASSED');
    console.log('   Worker count:', count);
    return true;
  } catch (error) {
    console.log('❌ Test 8: Count Employees by Role - FAILED');
    console.error('   Error:', error.message);
    return false;
  }
}

// Run all tests
async function runTests() {
  const connectionOk = await testConnection();
  
  if (!connectionOk) {
    console.log('\n❌ Firebase connection failed. Skipping remaining tests.');
    console.log('\n💡 Make sure to:');
    console.log('   1. Add your serviceAccountKey.json to /backend folder');
    console.log('   2. Update .env file with FIREBASE_SERVICE_ACCOUNT_KEY=serviceAccountKey.json');
    console.log('   3. Enable Firestore in your Firebase Console');
    return;
  }

  console.log('');
  const employeeId = await testCreateEmployee();
  
  if (!employeeId) {
    console.log('\n❌ Employee creation failed. Skipping dependent tests.');
    return;
  }

  console.log('');
  const employee = await testFindEmployeeByEmail(`test${Date.now().toString().slice(-6)}@example.com`);
  
  if (employee) {
    console.log('');
    await testVerifyPassword(employee);
    console.log('');
    await testMarkAttendance(employee.id);
  }

  console.log('');
  await testGetAttendanceByDate();
  console.log('');
  await testGetAllEmployees();
  console.log('');
  await testCountEmployees();

  console.log('\n✨ All tests completed!\n');
}

runTests().catch(console.error);
