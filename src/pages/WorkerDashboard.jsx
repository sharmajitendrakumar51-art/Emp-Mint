import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import WorkerHome from './worker/WorkerHome';
import WorkerAttendance from './worker/Attendance';

const WorkerDashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        role="worker"
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar 
          onMenuClick={() => setSidebarOpen(true)} 
          title="Worker Dashboard"
        />
        
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <Routes>
            <Route path="/" element={<WorkerHome />} />
            <Route path="/attendance" element={<WorkerAttendance />} />
            <Route path="/payments" element={<div className="p-4">My Payments (Coming Soon)</div>} />
            <Route path="/settings" element={<div className="p-4">My Settings (Coming Soon)</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default WorkerDashboard;
