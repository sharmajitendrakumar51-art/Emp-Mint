import { AlertCircle, Calendar, CheckCircle, ChevronRight, Clock, FileText, Wallet } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import ConstructionBanner from '../../components/ConstructionBanner';
import SolidStatCard from '../../components/SolidStatCard';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';

const WorkerHome = () => {
  const [clockedIn, setClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState(null);
  const [worker, setWorker] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMe = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.log('No token found, redirecting to auth');
        navigate('/worker-auth');
        return;
      }
      try {
        console.log('Fetching worker profile...');
        const res = await fetch('http://localhost:5001/api/employees/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        console.log('Profile response status:', res.status);
        if (res.ok) {
          const data = await res.json();
          console.log('Worker profile loaded:', data);
          setWorker(data);
        } else {
          console.log('Failed to fetch profile, redirecting');
          navigate('/worker-auth');
        }
      } catch (e) {
        console.error("Fetch me failed", e);
        navigate('/worker-auth');
      }
    };
    fetchMe();
  }, [navigate]);

  const handleClockToggle = () => {
    // Basic local state mock for worker clock in.
    if (clockedIn) {
      setClockedIn(false);
      setClockInTime(null);
    } else {
      setClockedIn(true);
      setClockInTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }
  };

  if (!worker) return <div className="p-10 text-center animate-pulse text-emerald-600">Loading your profile...</div>;

  return (
    <div className="space-y-8 pb-10">
      <ConstructionBanner 
        title={`Welcome, ${worker.name}!`} 
        subtitle="Here's a quick overview of your work, attendance, and payments."
        userType="worker"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-3 flex justify-end">
            <button 
                onClick={handleClockToggle}
                className={clsx(
                    "flex items-center space-x-4 px-8 py-4 rounded-full transition-all shadow-lg transform hover:-translate-y-1",
                    clockedIn 
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-emerald-200" 
                    : "bg-white text-slate-700 border border-slate-200 hover:shadow-xl"
                )}
            >
                <div className={clsx(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    clockedIn ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                )}>
                    <CheckCircle size={24} />
                </div>
                <div className="text-left">
                    <p className="text-xs font-bold uppercase tracking-wider opacity-80">
                        {clockedIn ? 'Clocked In' : 'Currently Out'}
                    </p>
                    <p className="text-xl font-extrabold leading-none">
                        {clockedIn ? clockInTime : 'Start Work'}
                    </p>
                </div>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SolidStatCard title="Role" value={worker.profession || "Labour"} icon={Calendar} color="beige" subtext={`₹${worker.dailyRate || 500}/day`} />
        <SolidStatCard title="Total Salary" value={`₹${worker.dailyRate ? worker.dailyRate * 25 : 12370}`} icon={Wallet} color="orange" subtext="Estimates" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
            <div className="flex justify-between items-center mb-6 bg-emp-green-50 p-4 rounded-2xl">
              <div className="flex items-center space-x-3">
                <Calendar className="text-emp-green-600" size={24} />
                <h3 className="font-bold text-slate-800 text-lg">Attendance Details</h3>
              </div>
              <div className="flex space-x-1">
                <span className="font-bold text-slate-700 px-2 text-sm text-center">Your attendance highlights will load here as tracked by the admin.</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center mt-6 px-4">
                <div className="flex space-x-4">
                    <div className="flex items-center space-x-2"><div className="w-3 h-3 bg-emp-green-500 rounded-sm"></div><span className="text-sm font-medium text-slate-600">Present</span></div>
                    <div className="flex items-center space-x-2"><div className="w-3 h-3 bg-red-500 rounded-sm"></div><span className="text-sm font-medium text-slate-600">Absent</span></div>
                </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden h-full">
            <div className="bg-emp-green-600 p-4 flex items-center space-x-3 text-white">
                <Wallet size={20} />
                <h3 className="font-bold text-lg">Payment Details</h3>
            </div>
            <div className="p-6 space-y-5 bg-emp-beige/50 h-full">
              <div className="flex justify-between text-sm items-center">
                <span className="text-slate-600 font-medium">Daily Rate</span>
                <span className="font-bold text-slate-800 text-lg">₹{worker.dailyRate || 500}</span>
              </div>
              <div className="border-t-2 border-dashed border-slate-200 my-2"></div>
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
                <div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Expected Rate</span>
                    <span className="text-2xl font-extrabold text-emp-green-600">₹{worker.dailyRate || 500}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerHome;
