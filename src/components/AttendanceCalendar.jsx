import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import clsx from 'clsx';

const AttendanceCalendar = ({ userType = 'worker' }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 3)); // Default to April 2024 for demo matching image

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  // Mock data generator for demo purposes
  const getDayStatus = (day) => {
    // Fixed pattern for demo matching the image somewhat
    if (day % 7 === 0) return 'sunday'; // Sundays (approx)
    if ([13, 20].includes(day)) return 'absent'; // Specific absent days
    if (day > 30) return 'none';
    return 'present';
  };

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const renderCalendarDays = () => {
    const days = [];
    const totalSlots = firstDayOfMonth + daysInMonth;
    const rows = Math.ceil(totalSlots / 7);

    // Empty slots for previous month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="h-10 md:h-12 w-10 md:w-12"></div>);
    }

    // Days of current month
    for (let day = 1; day <= daysInMonth; day++) {
      const status = getDayStatus(day);
      
      let bgClass = "bg-slate-50 text-slate-400"; // Default
      let textClass = "text-slate-400";
      
      if (status === 'present') {
        bgClass = "bg-emerald-100 text-emerald-700";
      } else if (status === 'absent') {
        bgClass = "bg-red-100 text-red-600";
      } else if (status === 'sunday') {
        bgClass = "bg-orange-100 text-orange-600";
      }

      days.push(
        <div 
          key={day} 
          className={clsx(
            "h-10 md:h-12 w-10 md:w-12 rounded-xl flex items-center justify-center text-sm font-bold transition-transform hover:scale-105 cursor-pointer",
            bgClass
          )}
        >
          {day}
        </div>
      );
    }

    return days;
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-8 max-w-2xl w-full mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 bg-emp-green-50 p-4 rounded-2xl">
        <div className="flex items-center space-x-3 mb-4 md:mb-0">
          <CalendarIcon className="text-emerald-600" size={24} />
          <h3 className="font-bold text-slate-800 text-xl">Attendance Summary</h3>
        </div>
        
        <div className="flex items-center space-x-4 bg-white px-4 py-2 rounded-xl shadow-sm">
          <button onClick={handlePrevMonth} className="p-1 hover:bg-slate-100 rounded-full text-slate-600 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <span className="font-bold text-slate-700 min-w-[120px] text-center">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </span>
          <button onClick={handleNextMonth} className="p-1 hover:bg-slate-100 rounded-full text-slate-600 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="mb-8">
        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-2 md:gap-4 mb-4 text-center">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
            <div key={index} className="text-xs font-bold text-slate-400 uppercase">
              {day}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-2 md:gap-4 justify-items-center">
          {renderCalendarDays()}
        </div>
      </div>

      {/* Footer / Legend */}
      <div className="flex flex-col md:flex-row items-center justify-between pt-4 border-t border-slate-50">
        <div className="flex items-center space-x-6 mb-4 md:mb-0">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded bg-emerald-500"></div>
            <span className="text-sm text-slate-600 font-medium">Present</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded bg-red-500"></div>
            <span className="text-sm text-slate-600 font-medium">Absent</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded bg-orange-300"></div>
            <span className="text-sm text-slate-600 font-medium">Sunday</span>
          </div>
        </div>
        
        <button className="text-sm font-bold text-slate-500 underline hover:text-emerald-600 transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
};

export default AttendanceCalendar;
