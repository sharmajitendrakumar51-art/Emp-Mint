import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle, HardHat, ArrowRight, User, Wrench } from 'lucide-react';
import clsx from 'clsx';

const Login = ({ setUserRole }) => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('admin'); // 'admin' or 'worker'

  const handleLogin = (e) => {
    e.preventDefault();
    if (selectedRole === 'admin') {
      navigate('/admin-login');
    } else {
      navigate('/worker-auth');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-200 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200 rounded-full blur-3xl opacity-30 translate-x-1/2 translate-y-1/2 animate-pulse delay-700"></div>

      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 max-w-4xl w-full grid md:grid-cols-2 gap-12 relative z-10 border border-white/50 animate-fade-in">
        
        {/* Left Side: Branding */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <div className="w-16 h-16 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200 mb-6">
              <span className="text-white font-bold text-3xl">E</span>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">
              Emp<span className="text-emerald-600">Mint</span>
            </h1>
            <p className="text-slate-500 text-lg">
              Next-Gen Labour Management & Attendance System
            </p>
          </div>
          
          <div className="space-y-4 pt-4">
            <div className="flex items-center space-x-4 text-slate-600">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span>Real-time Attendance Tracking</span>
            </div>
            <div className="flex items-center space-x-4 text-slate-600">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span>Secure Wage Payments</span>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Welcome Back</h2>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-600">Select Role</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedRole('admin')}
                  className={clsx(
                    "p-4 rounded-xl border-2 flex flex-col items-center justify-center space-y-2 transition-all duration-200",
                    selectedRole === 'admin' 
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700" 
                      : "border-slate-100 hover:border-emerald-200 hover:bg-slate-50 text-slate-500"
                  )}
                >
                  <UserCircle size={32} />
                  <span className="font-semibold">Admin</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole('worker')}
                  className={clsx(
                    "p-4 rounded-xl border-2 flex flex-col items-center justify-center space-y-2 transition-all duration-200",
                    selectedRole === 'worker' 
                      ? "border-blue-500 bg-blue-50 text-blue-700" 
                      : "border-slate-100 hover:border-blue-200 hover:bg-slate-50 text-slate-500"
                  )}
                >
                  <HardHat size={32} />
                  <span className="font-semibold">Worker</span>
                </button>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-[1.02] transition-all duration-200 flex items-center justify-center group"
            >
              <span>Continue</span>
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </form>
        </div>

      </div>
      
      <div className="absolute bottom-6 text-slate-400 text-sm">
        © 2024 EmpMint Systems. All rights reserved.
      </div>
    </div>
  );
};

export default Login;
