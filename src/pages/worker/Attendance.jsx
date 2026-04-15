import React from 'react';
import ConstructionBanner from '../../components/ConstructionBanner';
import AttendanceCalendar from '../../components/AttendanceCalendar';
import SolidStatCard from '../../components/SolidStatCard';
import { Calendar, Clock, CheckCircle } from 'lucide-react';

const WorkerAttendance = () => {
  return (
    <div className="space-y-8 pb-10 animate-fade-in">
      <ConstructionBanner 
        title="My Attendance" 
        subtitle="View your monthly attendance record and work history."
        userType="worker"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SolidStatCard 
          title="Days Present" 
          value="18" 
          icon={CheckCircle} 
          color="green" 
          subtext="This Month" 
        />
        <SolidStatCard 
          title="Overtime Hours" 
          value="12.5" 
          icon={Clock} 
          color="blue" 
          subtext="This Month" 
        />
        <SolidStatCard 
          title="Sundays/Holidays" 
          value="3" 
          icon={Calendar} 
          color="beige" 
          subtext="This Month" 
        />
      </div>

      <div className="flex justify-center">
        <AttendanceCalendar userType="worker" />
      </div>
    </div>
  );
};

export default WorkerAttendance;
