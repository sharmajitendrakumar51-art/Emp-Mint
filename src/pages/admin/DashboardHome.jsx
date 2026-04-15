import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, UserCheck, UserX, Wallet, ChevronRight, UserPlus, FileText, ArrowUpRight, Clock, AlertCircle } from 'lucide-react';
import SolidStatCard from '../../components/SolidStatCard';
import ConstructionBanner from '../../components/ConstructionBanner';
import Modal from '../../components/Modal';

const DashboardHome = () => {
  const navigate = useNavigate();
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [stats, setStats] = useState({
    totalWorkers: 0,
    todayPresent: 0,
    todayAbsent: 0,
    pendingAdvance: 0,
  });

  const [formData, setFormData] = useState({ name: '', profession: 'Mason', dailyRate: '' });

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/dashboard-stats');
      const data = await response.json();
      if (response.ok) {
        setStats(data);
      }
    } catch (error) {
      console.error('Error fetching dashboard stats', error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleAddLabour = async (e) => {
    e.preventDefault();
    try {
      // Create with a dummy email and password for admin added workers
      const dummyEmail = `${formData.name.toLowerCase().replace(/ /g, '')}${Math.floor(Math.random() * 1000)}@worker.com`;
      const res = await fetch('/api/employees/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: dummyEmail,
          password: 'password123', // Default simple password
          phone: '0000000000',
          profession: formData.profession,
          dailyRate: formData.dailyRate
        })
      });
      if (res.ok) {
        setAddModalOpen(false);
        setFormData({ name: '', profession: 'Mason', dailyRate: '' });
        fetchStats(); // refresh count
      } else {
        alert("Failed to add worker!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Welcome Section */}
      <ConstructionBanner 
        title="Welcome, Admin!" 
        subtitle="Labour Work, Attendance & Payment System"
        userType="admin"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SolidStatCard 
          title="Total Labour" 
          value={stats.totalWorkers.toString()} 
          icon={Users} 
          color="green" 
          subtext="Active in System" 
        />
        <SolidStatCard 
          title="Today's Present" 
          value={stats.todayPresent.toString()} 
          icon={UserCheck} 
          color="blue" 
          subtext="Attendance logged" 
        />
        <SolidStatCard 
          title="Today's Absent" 
          value={stats.todayAbsent.toString()} 
          icon={UserX} 
          color="orange" 
          subtext="Attendance logged" 
        />
        <SolidStatCard 
          title="Pending Advance" 
          value={`₹${stats.pendingAdvance}`} 
          icon={Wallet} 
          color="beige" 
          subtext="Total company pending" 
        />
      </div>

      {/* Feature Sections - Matching the "Management" blocks in the image */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Labour Management - Green */}
        <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden group hover:shadow-md transition-all">
          <div className="bg-emp-green-500 px-4 py-3 flex items-center justify-between">
            <h3 className="text-white font-bold text-sm">Labour Management</h3>
            <Users className="text-emerald-100" size={18} />
          </div>
          <div className="p-4 space-y-3">
            <button 
              onClick={() => setAddModalOpen(true)}
              className="w-full flex items-center justify-between p-3 bg-emerald-50 text-emerald-800 rounded-xl hover:bg-emerald-100 transition-colors font-semibold text-sm"
            >
              <div className="flex items-center"><UserPlus size={16} className="mr-2"/> Add Labour</div>
              <ChevronRight size={16} />
            </button>
            <button 
              onClick={() => navigate('labour')}
              className="w-full flex items-center justify-between p-3 bg-white border border-emerald-100 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors font-medium text-sm"
            >
              <div className="flex items-center"><FileText size={16} className="mr-2"/> Labour List</div>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Daily Attendance - Blue */}
        <div className="bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden group hover:shadow-md transition-all">
          <div className="bg-emp-blue-500 px-4 py-3 flex items-center justify-between">
            <h3 className="text-white font-bold text-sm">Daily Attendance</h3>
            <UserCheck className="text-blue-100" size={18} />
          </div>
          <div className="p-4 space-y-3">
             <div className="flex items-end justify-between mb-2">
                <div>
                    <span className="text-xs text-slate-500 block">Today's Present</span>
                    <span className="text-2xl font-bold text-slate-800">{stats.todayPresent}</span>
                </div>
                <div className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded text-xs font-bold">
                    Logged
                </div>
             </div>
            <button onClick={() => navigate('attendance')} className="w-full flex items-center justify-center p-3 bg-emp-green-500 text-white rounded-xl hover:bg-emp-green-600 transition-colors font-bold text-sm shadow-sm shadow-emerald-200">
               Mark Attendance
            </button>
          </div>
        </div>

        {/* Overtime Tracking - Blue/Slate */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group hover:shadow-md transition-all">
          <div className="bg-slate-600 px-4 py-3 flex items-center justify-between">
            <h3 className="text-white font-bold text-sm">Overtime Tracking</h3>
            <Clock className="text-slate-200" size={18} />
          </div>
          <div className="p-4 space-y-3">
             <div className="flex items-end justify-between mb-2">
                <div>
                    <span className="text-xs text-slate-500 block">Today's Overtime</span>
                    <span className="text-2xl font-bold text-slate-800">16.5 <span className="text-sm text-slate-400 font-normal">hrs</span></span>
                </div>
                <div className="text-slate-800 font-mono font-bold">
                    ₹3,300
                </div>
             </div>
            <button className="w-full flex items-center justify-between p-3 bg-slate-50 text-slate-700 rounded-xl hover:bg-slate-100 transition-colors font-semibold text-sm">
              <div className="flex items-center">Add Overtime</div>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Advance Payments - Orange */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden group hover:shadow-md transition-all">
          <div className="bg-emp-orange-500 px-4 py-3 flex items-center justify-between">
            <h3 className="text-white font-bold text-sm">Advance Payments</h3>
            <Wallet className="text-orange-100" size={18} />
          </div>
          <div className="p-4 space-y-3">
             <div className="mb-2">
                <span className="text-xs text-slate-500 block">Total Pending Advance</span>
                <span className="text-2xl font-bold text-slate-800">₹12,900</span>
             </div>
            <button className="w-full flex items-center justify-between p-3 bg-orange-50 text-orange-800 rounded-xl hover:bg-orange-100 transition-colors font-semibold text-sm">
              <div className="flex items-center">View Advances</div>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

      </div>

      {/* Removed the fake Recent Activity table here as requested to clear unwanted mock data. We will rely on real lists. */}

      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setAddModalOpen(false)}
        title="Add New Labour"
      >
        <form onSubmit={handleAddLabour} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
            <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" placeholder="e.g. Ramesh Kumar" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Role</label>
            <select value={formData.profession} onChange={e => setFormData({...formData, profession: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all bg-white">
              <option>Mason</option>
              <option>Helper</option>
              <option>Plumber</option>
              <option>Electrician</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Daily Wage (₹)</label>
            <input type="number" value={formData.dailyRate} onChange={e => setFormData({...formData, dailyRate: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all" placeholder="500" required />
          </div>
          <div className="pt-6 flex space-x-3">
            <button 
              type="button" 
              onClick={() => setAddModalOpen(false)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:shadow-lg hover:shadow-emerald-200 font-bold transition-all transform hover:-translate-y-0.5"
            >
              Add Labour
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DashboardHome;
