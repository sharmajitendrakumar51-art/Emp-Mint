import { db } from '../firebaseAdmin.js';

const attendanceCollection = db.collection('attendance');

// Create or update attendance record
export const markAttendance = async (workerId, date, status) => {
  try {
    const targetDate = new Date(date);
    targetDate.setHours(0, 0, 0, 0);
    const endOfDay = new Date(targetDate.getTime() + 24 * 60 * 60 * 1000);

    console.log('Marking attendance for worker:', workerId, 'on date:', targetDate.toISOString());

    // Get all attendance records for this worker
    const existingRecords = await attendanceCollection
      .where('workerId', '==', workerId)
      .get();

    // Find matching record for this date (client-side filtering)
    let existingDoc = null;
    existingRecords.forEach(doc => {
      const recordDate = doc.data().date.toDate();
      if (recordDate >= targetDate && recordDate < endOfDay) {
        existingDoc = doc;
      }
    });

    if (existingDoc) {
      // Update existing record
      console.log('Updating existing attendance record:', existingDoc.id);
      await existingDoc.ref.update({
        status,
        updatedAt: new Date()
      });

      const updatedDoc = await existingDoc.ref.get();
      return {
        id: updatedDoc.id,
        workerId,
        date: targetDate.toISOString(),
        status: updatedDoc.data().status
      };
    } else {
      // Create new record
      console.log('Creating new attendance record');
      const attendanceDoc = {
        workerId,
        date: targetDate,
        status,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const docRef = await attendanceCollection.add(attendanceDoc);
      
      return {
        id: docRef.id,
        workerId,
        date: targetDate.toISOString(),
        status
      };
    }
  } catch (error) {
    console.error('Error in markAttendance:', error);
    throw new Error(`Error marking attendance: ${error.message}`);
  }
};

// Get attendance records for a specific date
export const getAttendanceByDate = async (date) => {
  try {
    const queryDate = new Date(date);
    queryDate.setHours(0, 0, 0, 0);
    const endOfDay = new Date(queryDate.getTime() + 24 * 60 * 60 * 1000);

    console.log('Fetching attendance for date:', queryDate.toISOString());

    // Get all attendance records
    const snapshot = await attendanceCollection.get();

    // Filter by date range (client-side)
    const filteredDocs = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      const recordDate = data.date.toDate();
      if (recordDate >= queryDate && recordDate < endOfDay) {
        filteredDocs.push({
          id: doc.id,
          workerId: data.workerId,
          date: recordDate.toISOString(),
          status: data.status
        });
      }
    });

    console.log('Found', filteredDocs.length, 'attendance records');
    return filteredDocs;
  } catch (error) {
    console.error('Error in getAttendanceByDate:', error);
    throw new Error(`Error fetching attendance: ${error.message}`);
  }
};

// Get attendance for a specific worker
export const getAttendanceByWorker = async (workerId, startDate, endDate) => {
  try {
    let query = attendanceCollection.where('workerId', '==', workerId);

    if (startDate) {
      query = query.where('date', '>=', new Date(startDate));
    }

    if (endDate) {
      query = query.where('date', '<=', new Date(endDate));
    }

    const snapshot = await query.orderBy('date', 'desc').get();

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    throw new Error(`Error fetching worker attendance: ${error.message}`);
  }
};

// Count attendance by status for a specific date
export const countAttendanceByStatus = async (date, status) => {
  try {
    const queryDate = new Date(date);
    queryDate.setHours(0, 0, 0, 0);
    const endOfDay = new Date(queryDate.getTime() + 24 * 60 * 60 * 1000);

    // Get all attendance records and filter client-side
    const snapshot = await attendanceCollection.get();

    let count = 0;
    snapshot.forEach(doc => {
      const data = doc.data();
      const recordDate = data.date.toDate();
      if (recordDate >= queryDate && recordDate < endOfDay && data.status === status) {
        count++;
      }
    });

    return count;
  } catch (error) {
    console.error('Error in countAttendanceByStatus:', error);
    throw new Error(`Error counting attendance: ${error.message}`);
  }
};

// Delete attendance record
export const deleteAttendance = async (id) => {
  try {
    await attendanceCollection.doc(id).delete();
    return { message: 'Attendance record deleted successfully' };
  } catch (error) {
    throw new Error(`Error deleting attendance: ${error.message}`);
  }
};

export default {
  markAttendance,
  getAttendanceByDate,
  getAttendanceByWorker,
  countAttendanceByStatus,
  deleteAttendance
};

