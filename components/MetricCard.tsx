
import React from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  subValue: string;
  color: 'blue' | 'orange' | 'rose';
  icon: React.ReactNode;
}

const colorMap = {
  blue: {
    bg: 'bg-blue-950/20',
    text: 'text-blue-400',
    iconBg: 'bg-blue-900/40',
    iconText: 'text-blue-500',
    border: 'border-blue-900/30'
  },
  orange: {
    bg: 'bg-orange-950/20',
    text: 'text-orange-400',
    iconBg: 'bg-orange-900/40',
    iconText: 'text-orange-500',
    border: 'border-orange-900/30'
  },
  rose: {
    bg: 'bg-rose-950/20',
    text: 'text-rose-400',
    iconBg: 'bg-rose-900/40',
    iconText: 'text-rose-500',
    border: 'border-rose-900/30'
  }
};

export const MetricCard: React.FC<MetricCardProps> = ({ title, value, subValue, color, icon }) => {
  const styles = colorMap[color];
  
  return (
    <div className={`p-6 rounded-3xl ${styles.bg} border ${styles.border} shadow-lg transition-all hover:shadow-xl hover:border-slate-700 group backdrop-blur-sm`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-2xl ${styles.iconBg} ${styles.iconText} group-hover:scale-110 transition-transform shadow-inner`}>
          {icon}
        </div>
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">{title}</h3>
        <p className={`text-3xl font-black ${styles.text} truncate`}>{value}</p>
        <p className="text-sm font-medium text-slate-400 opacity-80">{subValue}</p>
      </div>
    </div>
  );
};
