import { Check, Clock, UserCheck, UserX, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import ConstructionBanner from '../../components/ConstructionBanner';
import SolidStatCard from '../../components/SolidStatCard';
import { apiCall } from '../../utils/validation';
import clsx from 'clsx';

const AdminAttendance = () => {
  const [workers, setWorkers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [stats, setStats] = useState({ present: 0, absent: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [empData, attData] = await Promise.all([
        apiCall('/api/admin/employees'),
        apiCall('/api/admin/attendance')
      ]);

      setWorkers(empData);
      setAttendance(attData);
      
      let p = 0; let a = 0;
      attData.forEach(r => {
         if (r.status === 'Present') p++;
         if (r.status === 'Absent') a++;
      });
      setStats({ present: p, absent: a });
    } catch (err) {
      console.error('Error fetching data:', err);
      alert('Failed to load attendance data: ' + err.message);
    }
  };

  const markAttendance = async (workerId, status) => {
    try {
      console.log('Marking attendance:', workerId, status);
      const date = new Date().toISOString(); 
      const result = await apiCall('/api/admin/attendance', {
        method: 'POST',
        body: JSON.stringify({ workerId, date, status })
      });
      console.log('Attendance marked:', result);
      alert(`Marked as ${status}`);
      fetchData(); // refresh the UI
    } catch (e) {
      console.error('Failed to mark attendance:', e);
      alert('Failed to mark attendance: ' + e.message);
    }
  };

  const getStatusForWorker = (workerId) => {
    const record = attendance.find(a => a.workerId === workerId);
    return record ? record.status : null;
  };

  return (
    <div className="space-y-8 pb-10 animate-fade-in">
      <ConstructionBanner 
        title="Attendance Management" 
        subtitle="Track and manage daily attendance for all labourers."
        userType="admin"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SolidStatCard title="Total Present" value={stats.present.toString()} icon={UserCheck} color="green" subtext="Today's Count" />
        <SolidStatCard title="Total Absent" value={stats.absent.toString()} icon={UserX} color="orange" subtext="Today's Count" />
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:justify-between md:items-center bg-emp-beige">
          <h3 className="font-bold text-slate-800 text-lg">Today's Roster</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50/50 text-slate-500 font-semibold text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Labour Name</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Daily Wage</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {workers.map(worker => {
                const currentStatus = getStatusForWorker(worker.id);
                return (
                  <tr key={worker.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4 font-bold text-slate-800">{worker.name}</td>
                    <td className="px-6 py-4 text-slate-500">{worker.profession || 'N/A'}</td>
                    <td className="px-6 py-4 text-slate-600">₹{worker.dailyRate || 500}</td>
                    <td className="px-6 py-4">
                        <span className={clsx(
                            "px-3 py-1 rounded-full text-xs font-bold",
                            currentStatus === 'Present' ? "bg-emerald-100 text-emerald-700" :
                            currentStatus === 'Absent' ? "bg-red-100 text-red-700" :
                            "bg-slate-100 text-slate-500"
                        )}>
                            {currentStatus || 'Not Marked'}
                        </span>
                    </td>
                    <td className="px-6 py-4 flex space-x-2">
                        <button 
                            onClick={() => markAttendance(worker.id, 'Present')}
                            className="bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white px-3 py-1.5 rounded-lg flex items-center shadow-sm transition-all"
                        >
                            <Check size={16} className="mr-1"/> Present
                        </button>
                        <button 
                            onClick={() => markAttendance(worker.id, 'Absent')}
                            className="bg-red-50 text-red-600 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded-lg flex items-center shadow-sm transition-all"
                        >
                            <X size={16} className="mr-1"/> Absent
                        </button>
                    </td>
                  </tr>
                )
              })}
              {workers.length === 0 && (
                  <tr>
                      <td colSpan="5" className="px-6 py-8 text-center text-slate-400">
                          No workers registered yet. Add them from the Dashboard!
                      </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAttendance;
