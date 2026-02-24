import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/common/ChartCard';
import { MOCK_GRADES, MOCK_ATTENDANCE, MOCK_ANNOUNCEMENTS } from '../../utils/mockData';
import { getGrade } from '../../utils/constants';
import { formatCurrency, relativeTime } from '../../utils/formatters';
import { useAuth } from '../../hooks/useAuth';

const CHILDREN = [
  { id: 'STU001', name: 'Fatima Oumarou', class: 'Form 5 Science A', avg: 15.2, attendanceRate: 97, feeStatus: 'Paid', feeBalance: 0 },
  { id: 'STU002', name: 'Boukar Oumarou', class: 'Form 3 General A', avg: 12.8, attendanceRate: 91, feeStatus: 'Partial', feeBalance: 25000 },
];

const gradeHistory = [
  { term: 'T1 2023', fatima: 13.8, boukar: 11.2 },
  { term: 'T2 2023', fatima: 14.5, boukar: 12.0 },
  { term: 'T3 2023', fatima: 14.9, boukar: 12.3 },
  { term: 'T1 2024', fatima: 15.2, boukar: 12.8 },
];

const ParentDashboard = () => {
  const { user } = useAuth();
  const [selectedChild, setSelectedChild] = useState(CHILDREN[0].id);
  const child = CHILDREN.find(c => c.id === selectedChild) || CHILDREN[0];
  const gradeInfo = getGrade(child.avg);

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="card p-6 bg-gradient-to-r from-rose-600 to-pink-700 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-display">Welcome, {user?.name?.split(' ')[0]}! 👪</h1>
            <p className="text-rose-200 mt-1">Parent Dashboard — Monitor your children's progress</p>
          </div>
          <button className="bg-white text-rose-700 text-sm font-semibold px-4 py-2 rounded-xl hover:bg-rose-50 transition-colors">
            📩 Message Teacher
          </button>
        </div>
      </div>

      {/* Child Selector */}
      <div className="card p-4">
        <p className="label mb-3">Select Child</p>
        <div className="flex flex-wrap gap-3">
          {CHILDREN.map(c => (
            <button key={c.id} onClick={() => setSelectedChild(c.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all ${selectedChild === c.id ? 'border-primary-500 bg-primary-50' : 'border-slate-100 hover:border-slate-300'}`}>
              <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-xl font-bold flex items-center justify-center">
                {c.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
              </div>
              <div className="text-left">
                <p className="font-semibold text-slate-900 text-sm">{c.name}</p>
                <p className="text-xs text-slate-500">{c.class}</p>
              </div>
              {selectedChild === c.id && (
                <div className="w-4 h-4 bg-primary-600 rounded-full flex items-center justify-center ml-1">
                  <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Child Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Overall Average" value={`${child.avg}/20`}
          subtitle={`${gradeInfo.label} — ${gradeInfo.remark}`} color="blue"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
        />
        <StatCard title="Attendance Rate" value={`${child.attendanceRate}%`} subtitle="This semester" color={child.attendanceRate >= 90 ? 'green' : 'amber'}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>}
        />
        <StatCard title="Fee Status" value={child.feeStatus} subtitle={child.feeBalance > 0 ? `Balance: ${formatCurrency(child.feeBalance)}` : 'Fully paid'}
          color={child.feeStatus === 'Paid' ? 'green' : 'amber'}
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <StatCard title="Class" value={child.class} subtitle="Current enrollment" color="purple"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Grade Trend" subtitle="Weighted average comparison">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={gradeHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="term" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis domain={[10, 20]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip />
              <Line type="monotone" dataKey="fatima" name="Fatima" stroke="#2563eb" strokeWidth={2} dot={{ r: 4, fill: '#2563eb' }} />
              <Line type="monotone" dataKey="boukar" name="Boukar" stroke="#ec4899" strokeWidth={2} dot={{ r: 4, fill: '#ec4899' }} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Subject Performance" subtitle={`${child.name}'s scores`}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={MOCK_GRADES.slice(0, 6).map(g => ({ subject: g.subject.substring(0, 5), score: (g.ca * 0.4 + g.exam * 0.6).toFixed(1) }))} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" domain={[0, 20]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis type="category" dataKey="subject" tick={{ fontSize: 11, fill: '#64748b' }} width={40} />
              <Tooltip formatter={v => [`${v}/20`]} />
              <Bar dataKey="score" fill="#ec4899" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Quick Actions */}
      <div className="card p-5">
        <h3 className="section-title mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Message Teacher', icon: '💬', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
            { label: 'Pay Fees', icon: '💰', color: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
            { label: 'Request Meeting', icon: '📅', color: 'bg-purple-50 text-purple-700 hover:bg-purple-100' },
            { label: 'View Report Card', icon: '📋', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
          ].map(a => (
            <button key={a.label} className={`${a.color} flex flex-col items-center gap-2 p-4 rounded-xl font-medium text-sm transition-all hover:scale-105 active:scale-95`}>
              <span className="text-2xl">{a.icon}</span>
              <span className="text-xs text-center">{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Announcements */}
      <div className="card p-5">
        <h3 className="section-title mb-4">School Announcements</h3>
        <div className="space-y-3">
          {MOCK_ANNOUNCEMENTS.map(ann => (
            <div key={ann.id} className={`p-4 rounded-xl border ${!ann.read ? 'border-primary-100 bg-primary-50/40' : 'border-slate-100'}`}>
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-sm text-slate-900">{ann.title}</p>
                <span className="text-xs text-slate-400 whitespace-nowrap">{relativeTime(ann.date)}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{ann.content}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="badge-neutral">{ann.target}</span>
                {!ann.read && <span className="badge-info">New</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;
