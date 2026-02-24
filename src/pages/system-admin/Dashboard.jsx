import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/common/ChartCard';
import DataTable from '../../components/common/DataTable';
import { MOCK_SCHOOLS, MOCK_ANALYTICS } from '../../utils/mockData';
import { formatCurrency, relativeTime } from '../../utils/formatters';

const RECENT_ACTIVITIES = [
  { id: 1, action: 'New school registered', detail: 'Lycée de Maroua joined the platform', time: '2024-11-28T10:30:00', type: 'school' },
  { id: 2, action: 'Subscription renewed', detail: 'GBHS Yaoundé upgraded to Premium', time: '2024-11-28T09:15:00', type: 'subscription' },
  { id: 3, action: 'Admin account created', detail: 'New admin for Sacred Heart College', time: '2024-11-27T16:00:00', type: 'admin' },
  { id: 4, action: 'Support ticket resolved', detail: 'Timetable import issue fixed for LCB', time: '2024-11-27T14:30:00', type: 'support' },
  { id: 5, action: 'System maintenance', detail: 'Scheduled backup completed successfully', time: '2024-11-27T02:00:00', type: 'system' },
];

const activityIcons = {
  school: '🏫', subscription: '💳', admin: '👤', support: '🎫', system: '⚙️',
};

const statusBadge = (status) => {
  const s = {
    Active: 'badge-success', Suspended: 'badge-danger',
  };
  return <span className={s[status] || 'badge-neutral'}>{status}</span>;
};

const subscriptionBadge = (plan) => {
  const s = {
    Premium: 'badge bg-purple-100 text-purple-700',
    Standard: 'badge-info',
    Basic: 'badge-neutral',
  };
  return <span className={s[plan] || 'badge-neutral'}>{plan}</span>;
};

const SCHOOL_COLUMNS = [
  { key: 'name', label: 'School' },
  { key: 'location', label: 'Location', render: (v) => <span className="text-slate-500 text-xs">{v}</span> },
  { key: 'type', label: 'Type', render: (v) => <span className="badge-neutral">{v}</span> },
  { key: 'students', label: 'Students', render: (v) => <span className="font-semibold text-slate-800">{v.toLocaleString()}</span> },
  { key: 'teachers', label: 'Teachers' },
  { key: 'subscription', label: 'Plan', render: subscriptionBadge, sortable: false },
  { key: 'status', label: 'Status', render: statusBadge, sortable: false },
  { key: 'id', label: 'Actions', sortable: false, render: (_, row) => (
    <div className="flex gap-2">
      <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">View</button>
      <button className="text-xs text-slate-500 hover:text-slate-700">Edit</button>
    </div>
  )},
];

const SystemAdminDashboard = () => {
  const totalStudents = MOCK_SCHOOLS.reduce((a, s) => a + s.students, 0);

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">System Dashboard</h1>
          <p className="text-slate-500 text-sm mt-0.5">Platform overview across all schools</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary text-sm">📥 Export Report</button>
          <button className="btn-primary text-sm">🏫 Add School</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard title="Total Schools" value="100" subtitle="Active on platform" color="blue" trend={12}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
        />
        <StatCard title="Active Admins" value="98" subtitle="Across all schools" color="green" trend={5}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
        />
        <StatCard title="Total Students" value={totalStudents.toLocaleString()} subtitle="Enrolled students" color="amber" trend={8}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>}
        />
        <StatCard title="Monthly Revenue" value={formatCurrency(3700000)} subtitle="Feb 2024" color="purple" trend={9}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <StatCard title="System Health" value="99.8%" subtitle="Uptime this month" color="green"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartCard className="lg:col-span-2" title="Monthly Revenue" subtitle="XAF revenue trend 2024">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MOCK_ANALYTICS.systemRevenue} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={v => `${(v/1000000).toFixed(1)}M`} />
              <Tooltip formatter={(v) => [formatCurrency(v), 'Revenue']} />
              <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Schools by Region" subtitle="Distribution across Cameroon">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={MOCK_ANALYTICS.schoolsByRegion} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} label={({ name, value }) => `${name}: ${value}`} labelLine={false} fontSize={10}>
                {MOCK_ANALYTICS.schoolsByRegion.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Schools Table + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <DataTable
            title="Schools Overview"
            columns={SCHOOL_COLUMNS}
            data={MOCK_SCHOOLS}
            actions={<button className="btn-primary text-xs py-1.5 px-3">+ Add School</button>}
            pageSize={5}
          />
        </div>

        {/* Recent Activity */}
        <div className="card p-5">
          <h3 className="section-title mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {RECENT_ACTIVITIES.map(a => (
              <div key={a.id} className="flex gap-3">
                <div className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center text-sm flex-shrink-0">
                  {activityIcons[a.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{a.action}</p>
                  <p className="text-xs text-slate-500 truncate">{a.detail}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{relativeTime(a.time)}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full text-center text-xs text-primary-600 hover:text-primary-700 font-medium mt-4">
            View all activity →
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemAdminDashboard;
