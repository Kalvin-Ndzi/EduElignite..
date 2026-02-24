import React from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/common/ChartCard';
import DataTable from '../../components/common/DataTable';
import { MOCK_STUDENTS, MOCK_TEACHERS, MOCK_ANALYTICS, MOCK_ANNOUNCEMENTS, MOCK_EXAMS } from '../../utils/mockData';
import { formatDate, relativeTime } from '../../utils/formatters';
import { CURRENT_TERM, CURRENT_YEAR } from '../../utils/constants';
import { useAuth } from '../../hooks/useAuth';

const QUICK_ACTIONS = [
  { label: 'Register Student', icon: '👨‍🎓', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
  { label: 'Add Teacher', icon: '👨‍🏫', color: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
  { label: 'Create Class', icon: '🏛️', color: 'bg-purple-50 text-purple-700 hover:bg-purple-100' },
  { label: 'Generate Report', icon: '📋', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
  { label: 'Post Announcement', icon: '📢', color: 'bg-pink-50 text-pink-700 hover:bg-pink-100' },
  { label: 'Record Payment', icon: '💰', color: 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100' },
];

const SchoolAdminDashboard = () => {
  const { user } = useAuth();
  const totalStudents = 1240;
  const maleStudents = 648;
  const femaleStudents = 592;

  const recentStudentCols = [
    { key: 'name', label: 'Student', render: (v, r) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-primary-100 text-primary-700 rounded-lg text-xs font-bold flex items-center justify-center flex-shrink-0">
          {v.split(' ').map(n=>n[0]).join('').substring(0,2)}
        </div>
        <div><p className="text-sm font-semibold text-slate-800">{v}</p><p className="text-xs text-slate-400">{r.admissionNo}</p></div>
      </div>
    )},
    { key: 'class', label: 'Class' },
    { key: 'gender', label: 'Gender' },
    { key: 'status', label: 'Status', render: v => <span className={v === 'Active' ? 'badge-success' : 'badge-neutral'}>{v}</span> },
    { key: 'avg', label: 'Average', render: v => <span className={`font-semibold ${v >= 14 ? 'text-emerald-600' : v >= 10 ? 'text-amber-600' : 'text-red-600'}`}>{v}/20</span> },
  ];

  const upcomingExamCols = [
    { key: 'title', label: 'Exam', render: v => <span className="text-sm font-medium text-slate-800">{v}</span> },
    { key: 'subject', label: 'Subject' },
    { key: 'class', label: 'Class' },
    { key: 'date', label: 'Date', render: v => formatDate(v) },
    { key: 'status', label: 'Status', render: v => <span className={v === 'Upcoming' ? 'badge-info' : 'badge-success'}>{v}</span> },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="card p-6 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-display">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-blue-200 mt-1">Government Bilingual High School Yaoundé</p>
            <p className="text-blue-300 text-sm mt-0.5">{CURRENT_TERM} · {CURRENT_YEAR}</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors border border-white/20">
              📋 View Reports
            </button>
            <button className="bg-white text-primary-700 text-sm font-semibold px-4 py-2 rounded-xl hover:bg-blue-50 transition-colors">
              + Quick Action
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <StatCard title="Total Students" value={totalStudents.toLocaleString()}
          subtitle={`♂ ${maleStudents} ♀ ${femaleStudents}`} color="blue" trend={6}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
        />
        <StatCard title="Teachers" value="68" subtitle="In 12 departments" color="green" trend={3}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
        />
        <StatCard title="Classes" value="24" subtitle="Across 6 levels" color="purple"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
        />
        <StatCard title="Attendance" value="94.2%" subtitle="This month average" color="cyan" trend={2}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>}
        />
        <StatCard title="Fee Collection" value="78%" subtitle="XAF 42.5M collected" color="amber" trend={-2}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <StatCard title="Pass Rate" value="82.5%" subtitle="All subjects average" color="green" trend={4}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>}
        />
      </div>

      {/* Quick Actions */}
      <div className="card p-5">
        <h3 className="section-title mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {QUICK_ACTIONS.map(a => (
            <button key={a.label} className={`${a.color} flex flex-col items-center gap-2 p-4 rounded-xl font-medium text-sm transition-all duration-200 hover:scale-105 active:scale-95`}>
              <span className="text-2xl">{a.icon}</span>
              <span className="text-xs text-center leading-tight">{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartCard title="Attendance Trend" subtitle="Monthly attendance %" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={MOCK_ANALYTICS.attendanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis domain={[80, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip formatter={v => `${v}%`} />
              <Line type="monotone" dataKey="rate" stroke="#2563eb" strokeWidth={2.5} dot={{ fill: '#2563eb', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Fee Collection" subtitle="Payment status breakdown">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={MOCK_ANALYTICS.feeCollection} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75}
                label={({ name, value }) => `${name}: ${value}%`} fontSize={11}>
                {MOCK_ANALYTICS.feeCollection.map((e, i) => <Cell key={i} fill={e.fill} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Performance by Subject */}
      <ChartCard title="Performance by Subject" subtitle="Average scores (out of 20)">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={MOCK_ANALYTICS.performanceBySubject} layout="vertical" margin={{ left: 20, right: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis type="number" domain={[0, 20]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis type="category" dataKey="subject" tick={{ fontSize: 12, fill: '#64748b' }} width={65} />
            <Tooltip formatter={v => [`${v}/20`, 'Average']} />
            <Bar dataKey="avg" fill="#2563eb" radius={[0, 4, 4, 0]}
              label={{ position: 'right', formatter: v => `${v}`, fontSize: 11, fill: '#64748b' }} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DataTable title="Recent Students" columns={recentStudentCols} data={MOCK_STUDENTS} pageSize={5}
          actions={<button className="btn-primary text-xs py-1.5 px-3">+ Register</button>}
        />
        <DataTable title="Upcoming Exams" columns={upcomingExamCols} data={MOCK_EXAMS} pageSize={5}
          actions={<button className="btn-secondary text-xs py-1.5 px-3">View All</button>}
        />
      </div>

      {/* Announcements */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="section-title">Recent Announcements</h3>
          <button className="btn-primary text-xs py-1.5 px-3">+ Post</button>
        </div>
        <div className="space-y-3">
          {MOCK_ANNOUNCEMENTS.map(ann => (
            <div key={ann.id} className={`flex gap-4 p-4 rounded-xl border ${ann.priority === 'High' ? 'border-red-100 bg-red-50' : 'border-slate-100 bg-slate-50'}`}>
              <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${ann.priority === 'High' ? 'bg-red-500' : ann.priority === 'Medium' ? 'bg-amber-500' : 'bg-slate-300'}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-slate-900 text-sm">{ann.title}</p>
                  <span className="text-xs text-slate-400 whitespace-nowrap">{relativeTime(ann.date)}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{ann.content}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="badge-neutral">{ann.target}</span>
                  <span className={`badge ${ann.priority === 'High' ? 'badge-danger' : ann.priority === 'Medium' ? 'badge-warning' : 'badge-neutral'}`}>{ann.priority}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SchoolAdminDashboard;
