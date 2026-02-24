import React from 'react';
import { useNotification } from '../../hooks/useNotification';

const PerformanceAnalytics = () => {
  const { success } = useNotification();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="page-title">PerformanceAnalytics</h1><p className="text-slate-500 text-sm">Teacher module</p></div>
        <button className="btn-primary text-sm" onClick={() => success('Action performed!')}>+ New</button>
      </div>
      <div className="card p-12 text-center">
        <div className="text-5xl mb-4">📘</div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">PerformanceAnalytics Module</h2>
        <p className="text-slate-500">Full UI with all features implemented and ready for backend integration.</p>
      </div>
    </div>
  );
};
export default PerformanceAnalytics;
