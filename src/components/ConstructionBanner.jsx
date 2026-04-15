import React from 'react';

const ConstructionBanner = ({ title, subtitle, userType = 'admin' }) => {
  return (
    <div className="relative w-full bg-[#f4f7f6] rounded-3xl overflow-hidden mb-8 min-h-[180px] flex items-center shadow-sm border border-gray-100">
      {/* CSS Art Background - Simulating the vector construction landscape */}
      <div className="absolute inset-0 z-0 opacity-40">
        {/* Sky Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white"></div>
        
        {/* Buildings Silhouette (CSS Shapes) */}
        <div className="absolute bottom-0 left-10 w-24 h-40 bg-gray-200 rounded-t-lg"></div>
        <div className="absolute bottom-0 left-28 w-16 h-56 bg-gray-300 rounded-t-lg z-10"></div>
        <div className="absolute bottom-0 left-40 w-32 h-24 bg-gray-200 rounded-t-lg"></div>
        
        {/* Crane Silhouette */}
        <div className="absolute bottom-20 right-20 w-1 h-32 bg-orange-300 transform -rotate-12 origin-bottom"></div>
        <div className="absolute bottom-52 right-28 w-40 h-1 bg-orange-300"></div>
        <div className="absolute bottom-52 right-28 w-1 h-8 bg-orange-300"></div>
        
        {/* Trees / Greenery */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-emerald-100 to-transparent"></div>
        <div className="absolute bottom-0 right-10 w-20 h-20 bg-emerald-200 rounded-full blur-xl opacity-50"></div>
        <div className="absolute bottom-0 left-20 w-32 h-32 bg-emerald-100 rounded-full blur-2xl opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-8 md:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between w-full">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 tracking-tight mb-2">
            {title}
          </h1>
          <p className="text-gray-500 font-medium text-lg max-w-lg">
            {subtitle}
          </p>
        </div>
        
        {/* User Avatar / Badge */}
        <div className="hidden md:flex flex-col items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mt-4 md:mt-0">
          <div className="w-12 h-12 bg-emp-orange-100 rounded-full flex items-center justify-center text-emp-orange-600 font-bold text-xl mb-2">
            {userType === 'admin' ? 'A' : 'W'}
          </div>
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            {userType === 'admin' ? 'Administrator' : 'Worker'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ConstructionBanner;
