import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  Wallet, 
  FileBarChart, 
  Settings,
  X,
  LogOut
} from 'lucide-react';
import clsx from 'clsx';

const Sidebar = ({ isOpen, onClose, role = 'admin' }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  const adminLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { name: 'Labour', icon: Users, path: '/admin/labour' },
    { name: 'Attendance', icon: CalendarCheck, path: '/admin/attendance' },
    { name: 'Payments', icon: Wallet, path: '/admin/payments' },
    { name: 'Reports', icon: FileBarChart, path: '/admin/reports' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  const workerLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/worker' },
    { name: 'Attendance', icon: CalendarCheck, path: '/worker/attendance' },
    { name: 'Payments', icon: Wallet, path: '/worker/payments' },
    { name: 'Settings', icon: Settings, path: '/worker/settings' },
  ];

  const links = role === 'admin' ? adminLinks : workerLinks;

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={clsx(
          "fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside 
        className={clsx(
          "fixed top-0 left-0 bottom-0 w-72 bg-white border-r border-slate-200 z-50 transition-transform duration-300 ease-out lg:translate-x-0 lg:static flex flex-col shadow-2xl lg:shadow-none",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-20 flex items-center justify-between px-8 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200/50">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span className="text-2xl font-bold text-slate-800 tracking-tight">EmpMint</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-slate-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2 flex-1 overflow-y-auto custom-scrollbar">
          <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 mt-2">Menu</p>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/admin' || link.path === '/worker'}
              onClick={() => window.innerWidth < 1024 && onClose()}
              className={({ isActive }) => clsx(
                "flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-emerald-50 text-emerald-700 font-semibold shadow-sm" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              {({ isActive }) => (
                <>
                  <link.icon 
                    size={22} 
                    className={clsx(
                      "transition-colors",
                      isActive ? "text-emerald-600" : "text-slate-400 group-hover:text-slate-600"
                    )} 
                  />
                  <span>{link.name}</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-emerald-600 font-bold shadow-sm">
              {role === 'admin' ? 'A' : 'AK'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-800 truncate">
                {role === 'admin' ? 'Admin User' : 'Anil Kumar'}
              </p>
              <p className="text-xs text-slate-500 capitalize">{role}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="text-slate-400 hover:text-red-500 transition-colors" 
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
