import { Navigate, Route, Routes } from 'react-router-dom';
import React, { useEffect, useState } from 'react';

import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import Login from './pages/Login';
import WorkerAuth from './pages/WorkerAuth';
import WorkerDashboard from './pages/WorkerDashboard';
import { getAuthToken } from './utils/validation';

function App() {
  // Secure authentication state with validation
  const [userRole, setUserRole] = useState(() => {
    try {
      const role = localStorage.getItem('userRole');
      const token = getAuthToken();
      // Only return role if both role and token exist
      return (role && token) ? role : null;
    } catch {
      return null;
    }
  });

  const handleSetUserRole = (role) => {
    try {
      localStorage.setItem('userRole', role);
      setUserRole(role);
    } catch (error) {
      console.error('Failed to set user role:', error);
    }
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('userRole');
      localStorage.removeItem('token');
      setUserRole(null);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <Routes>
      <Route path="/login" element={<Login setUserRole={handleSetUserRole} />} />
      <Route path="/admin-login" element={<AdminLogin setUserRole={handleSetUserRole} />} />
      <Route path="/worker-auth" element={<WorkerAuth setUserRole={handleSetUserRole} />} />
      <Route 
        path="/admin/*" 
        element={userRole === 'admin' ? <AdminDashboard onLogout={handleLogout} /> : <Navigate to="/admin-login" />} 
      />
      <Route 
        path="/worker/*" 
        element={userRole === 'worker' ? <WorkerDashboard onLogout={handleLogout} /> : <Navigate to="/worker-auth" />} 
      />
      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;
