import React from 'react';

const ChartCard = ({ title, subtitle, children, actions, className = '' }) => {
  return (
    <div className={`card p-5 ${className}`}>
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="section-title">{title}</h3>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  );
};

export default ChartCard;
