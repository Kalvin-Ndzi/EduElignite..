import React from 'react';

const StatCard = ({ title, value, subtitle, icon, trend, trendValue, color = 'blue', onClick }) => {
  const colors = {
    blue:   { bg: 'bg-blue-50',    icon: 'bg-blue-100 text-blue-600',   border: 'border-blue-100' },
    green:  { bg: 'bg-emerald-50', icon: 'bg-emerald-100 text-emerald-600', border: 'border-emerald-100' },
    amber:  { bg: 'bg-amber-50',   icon: 'bg-amber-100 text-amber-600',  border: 'border-amber-100' },
    red:    { bg: 'bg-red-50',     icon: 'bg-red-100 text-red-600',      border: 'border-red-100' },
    purple: { bg: 'bg-purple-50',  icon: 'bg-purple-100 text-purple-600',border: 'border-purple-100' },
    cyan:   { bg: 'bg-cyan-50',    icon: 'bg-cyan-100 text-cyan-600',    border: 'border-cyan-100' },
  };
  const c = colors[color] || colors.blue;

  return (
    <div
      onClick={onClick}
      className={`stat-card border ${c.border} ${onClick ? 'cursor-pointer hover:scale-[1.02] transition-transform' : ''}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <p className="text-2xl font-bold text-slate-900 font-display">{value}</p>
          {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trend >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d={trend >= 0 ? 'M5 10l7-7m0 0l7 7m-7-7v18' : 'M19 14l-7 7m0 0l-7-7m7 7V3'} />
              </svg>
              <span>{Math.abs(trendValue || trend)}% vs last term</span>
            </div>
          )}
        </div>
        {icon && (
          <div className={`${c.icon} p-3 rounded-xl`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
