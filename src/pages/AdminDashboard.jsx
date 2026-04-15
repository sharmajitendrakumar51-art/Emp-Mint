import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import DashboardHome from './admin/DashboardHome';
import LabourList from './admin/LabourList';
import AdminAttendance from './admin/Attendance';

const AdminDashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        role="admin"
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar 
          onMenuClick={() => setSidebarOpen(true)} 
          title="Admin Dashboard"
        />
        
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/labour" element={<LabourList />} />
            <Route path="/attendance" element={<AdminAttendance />} />
            <Route path="/payments" element={<div className="p-4">Payments Module (Coming Soon)</div>} />
            <Route path="/reports" element={<div className="p-4">Reports Module (Coming Soon)</div>} />
            <Route path="/settings" element={<div className="p-4">Settings Module (Coming Soon)</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
