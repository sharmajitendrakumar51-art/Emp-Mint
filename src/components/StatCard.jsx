import React from 'react';
import clsx from 'clsx';

const StatCard = ({ title, value, icon: Icon, color, subtext, trend }) => {
  const colorStyles = {
    green: "bg-emerald-50 text-emerald-600 border-emerald-100",
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    orange: "bg-orange-50 text-orange-600 border-orange-100",
    purple: "bg-purple-50 text-purple-600 border-purple-100",
  };

  const iconBgStyles = {
    green: "bg-white text-emerald-600 shadow-sm shadow-emerald-100",
    blue: "bg-white text-blue-600 shadow-sm shadow-blue-100",
    orange: "bg-white text-orange-600 shadow-sm shadow-orange-100",
    purple: "bg-white text-purple-600 shadow-sm shadow-purple-100",
  };

  return (
    <div className={clsx(
      "bg-white rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group",
      colorStyles[color].replace('bg-', 'border-b-4 border-').replace('text-', '') // Hacky but effective for dynamic bottom border
    )}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{title}</p>
          <h3 className="text-3xl font-extrabold text-slate-800 mt-2 tracking-tight group-hover:text-black transition-colors">{value}</h3>
        </div>
        <div className={clsx("p-3 rounded-xl transition-transform group-hover:scale-110 duration-300", iconBgStyles[color])}>
          <Icon size={24} />
        </div>
      </div>
      {subtext && (
        <div className="mt-4 flex items-center text-sm font-medium">
          <span className={clsx(
            "flex items-center px-2 py-0.5 rounded-md", 
            trend === 'up' ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
          )}>
            {trend === 'up' ? '↑' : '↓'} {subtext}
          </span>
          <span className="text-slate-400 ml-2">vs last month</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
