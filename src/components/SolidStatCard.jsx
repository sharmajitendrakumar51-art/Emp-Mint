import React from 'react';
import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';

const SolidStatCard = ({ title, value, icon: Icon, color, subtext, linkText = "View Details" }) => {
  const styles = {
    green: "bg-gradient-to-br from-emp-green-500 to-emp-green-600 text-white",
    blue: "bg-gradient-to-br from-emp-blue-500 to-emp-blue-600 text-white",
    orange: "bg-gradient-to-br from-emp-orange-500 to-emp-orange-600 text-white",
    beige: "bg-gradient-to-br from-orange-100 to-orange-200 text-emp-orange-800", // For Monthly Wages style
  };

  const isBeige = color === 'beige';

  return (
    <div className={clsx(
      "rounded-2xl p-5 shadow-soft relative overflow-hidden transition-transform hover:-translate-y-1 group",
      styles[color]
    )}>
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-2xl"></div>
      
      <div className="relative z-10 flex justify-between items-start">
        <div>
          <div className={clsx("flex items-center space-x-2 mb-2", isBeige ? "text-emp-orange-800" : "text-white/90")}>
            {Icon && <Icon size={20} className="opacity-90" />}
            <h3 className="text-sm font-medium">{title}</h3>
          </div>
          <div className={clsx("text-3xl font-bold tracking-tight", isBeige ? "text-gray-800" : "text-white")}>
            {value}
          </div>
          {subtext && (
            <p className={clsx("text-xs mt-1 font-medium", isBeige ? "text-emp-orange-700" : "text-white/80")}>
              {subtext}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Link Area */}
      {linkText && (
        <div className={clsx(
          "mt-4 pt-3 flex items-center justify-between text-xs font-semibold border-t cursor-pointer hover:opacity-80 transition-opacity",
          isBeige ? "border-orange-200/50 text-emp-orange-800" : "border-white/20 text-white"
        )}>
          <span>{linkText}</span>
          <ArrowRight size={14} />
        </div>
      )}
    </div>
  );
};

export default SolidStatCard;
