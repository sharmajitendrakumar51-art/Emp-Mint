import { Briefcase, CreditCard, Filter, IndianRupee, Landmark, Mail, Phone, PiggyBank, Search, Star, Trash2, UserPlus, Users } from 'lucide-react';
import React, { useEffect, useState } from 'react';

import { apiCall } from '../../utils/validation';
import clsx from 'clsx';

const LabourList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('All');
  const [labourers, setLabourers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLabourers = async () => {
    try {
      const data = await apiCall('/api/admin/employees');
      setLabourers(data);
    } catch (err) {
      console.error("Error fetching labourers:", err);
      alert('Failed to load labourers: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLabourers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await apiCall(`/api/admin/employees/${id}`, { method: 'DELETE' });
      alert('Employee deleted successfully');
      fetchLabourers(); // Refresh list
    } catch (err) {
      console.error("Error deleting employee:", err);
      alert('Failed to delete: ' + err.message);
    }
  };

  const filteredLabourers = labourers.filter(labour => {
    const name = labour.name || '';
    const phone = labour.phone || '';
    const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          phone.includes(searchTerm);
    return matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Labour Management</h1>
          <p className="text-slate-500 text-sm">Manage your workforce, wages, and profiles.</p>
        </div>
        <button className="flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-200 hover:shadow-xl hover:scale-105 transition-all font-semibold">
          <UserPlus size={20} />
          <span>Add New Labour</span>
        </button>
      </div>

      {/* Stats Overview (Mini Cards) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-24">
            <div className="flex justify-between items-start">
                <span className="text-slate-500 text-xs font-semibold uppercase">Total Workforce</span>
                <Users size={16} className="text-blue-500" />
            </div>
            <div className="text-2xl font-bold text-slate-800">35</div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-24">
            <div className="flex justify-between items-start">
                <span className="text-slate-500 text-xs font-semibold uppercase">Active Today</span>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            </div>
            <div className="text-2xl font-bold text-emerald-600">28</div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-24">
            <div className="flex justify-between items-start">
                <span className="text-slate-500 text-xs font-semibold uppercase">Total Pending Due</span>
                <IndianRupee size={16} className="text-orange-500" />
            </div>
            <div className="text-2xl font-bold text-orange-600">₹12,900</div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between h-24">
            <div className="flex justify-between items-start">
                <span className="text-slate-500 text-xs font-semibold uppercase">Avg. Wage</span>
                <Briefcase size={16} className="text-purple-500" />
            </div>
            <div className="text-2xl font-bold text-slate-800">₹650<span className="text-xs text-slate-400 font-normal">/day</span></div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-5 border-b border-slate-50 flex flex-col md:flex-row gap-4 justify-between bg-slate-50/30">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or mobile number..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none text-sm"
            />
          </div>
          <div className="flex items-center gap-3">
             <div className="relative group">
                <button className="flex items-center space-x-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all text-sm font-medium">
                    <Filter size={16} />
                    <span>{filterRole}</span>
                </button>
                {/* Simple Dropdown for demo */}
                <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-slate-100 hidden group-hover:block z-10 p-1">
                    {['All', 'Mason', 'Helper', 'Carpenter'].map(role => (
                        <button 
                            key={role}
                            onClick={() => setFilterRole(role)}
                            className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-lg"
                        >
                            {role}
                        </button>
                    ))}
                </div>
             </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-semibold text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Worker Info</th>
                <th className="px-6 py-4">Personal Details</th>
                <th className="px-6 py-4">Banking</th>
                <th className="px-6 py-4">ESIC/EFPO</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredLabourers.map((labour) => (
                <tr key={labour.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center text-emerald-700 font-bold border border-emerald-200 flex-shrink-0">
                            {(labour.name || 'W').charAt(0)}
                        </div>
                        <div className="min-w-0">
                            <div className="font-bold text-slate-800 truncate">{labour.name}</div>
                            <div className="flex items-center text-xs text-slate-400">
                                <Mail size={10} className="mr-1" />
                                <span className="truncate">{labour.email}</span>
                            </div>
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs space-y-1">
                        <div className="flex items-center text-slate-600">
                            <span className="font-semibold w-20">Father:</span>
                            <span>{labour.fatherName || 'N/A'}</span>
                        </div>
                        <div className="flex items-center text-slate-600">
                            <Phone size={10} className="mr-1.5 opacity-70" />
                            <span>{labour.phone || 'N/A'}</span>
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs space-y-1">
                        <div className="flex items-center text-slate-700 font-medium">
                            <Landmark size={10} className="mr-1.5 opacity-70" />
                            <span>{labour.bankName || 'N/A'}</span>
                        </div>
                        <div className="flex items-center text-slate-500">
                            <CreditCard size={10} className="mr-1.5 opacity-70" />
                            <span>{labour.bankAccountNumber || 'N/A'}</span>
                        </div>
                        <div className="text-slate-400">IFSC: {labour.ifscCode || 'N/A'}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs space-y-1">
                        <div className="flex items-center text-slate-600">
                            <span className="font-semibold w-12 text-blue-600">ESIC:</span>
                            <span>{labour.esicNumber || 'N/A'}</span>
                        </div>
                        <div className="flex items-center text-slate-600">
                            <span className="font-semibold w-12 text-purple-600">EFPO:</span>
                            <span>{labour.efpoNumber || 'N/A'}</span>
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleDelete(labour._id || labour.id)} 
                      title="Delete Employee" 
                      className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all"
                    >
                        <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination (Static) */}
        <div className="p-4 border-t border-slate-50 flex items-center justify-between text-sm text-slate-500 bg-slate-50/30">
            <span>Showing {filteredLabourers.length} of {labourers.length} labourers</span>
            <div className="flex space-x-2">
                <button className="px-3 py-1 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-50">Prev</button>
                <button className="px-3 py-1 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-800 font-medium shadow-sm">1</button>
                <button className="px-3 py-1 border border-slate-200 rounded-lg hover:bg-white">Next</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LabourList;
