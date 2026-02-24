// SystemAnalytics.jsx
import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ChartCard from '../../components/common/ChartCard';
import { MOCK_ANALYTICS } from '../../utils/mockData';
import { formatCurrency } from '../../utils/formatters';

const SystemAnalytics = () => (
  <div className="space-y-6">
    <div><h1 className="page-title">System Analytics</h1><p className="text-slate-500 text-sm">Platform-wide performance metrics</p></div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <ChartCard title="Student Enrollment Trend" subtitle="Total students across all schools">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={MOCK_ANALYTICS.enrollmentTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip />
            <Line type="monotone" dataKey="students" stroke="#2563eb" strokeWidth={2.5} dot={{ fill: '#2563eb', r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Monthly Revenue" subtitle="XAF collections">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={MOCK_ANALYTICS.systemRevenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <YAxis tickFormatter={v => `${(v/1000000).toFixed(1)}M`} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip formatter={v => formatCurrency(v)} />
            <Bar dataKey="revenue" fill="#7c3aed" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Schools by Region">
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie data={MOCK_ANALYTICS.schoolsByRegion} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} fontSize={11}>
              {MOCK_ANALYTICS.schoolsByRegion.map((e, i) => <Cell key={i} fill={e.fill} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Attendance Rate Trend">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={MOCK_ANALYTICS.attendanceTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <YAxis domain={[80, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip formatter={v => `${v}%`} />
            <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  </div>
);

export default SystemAnalytics;
