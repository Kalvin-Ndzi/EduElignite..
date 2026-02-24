import React from 'react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import StatCard from '../../components/common/StatCard';
import { MOCK_GRADES, MOCK_TIMETABLE, MOCK_ASSIGNMENTS, MOCK_ANNOUNCEMENTS, MOCK_ATTENDANCE } from '../../utils/mockData';
import { useAuth } from '../../hooks/useAuth';
import { formatGrade, relativeTime } from '../../utils/formatters';
import { getGrade } from '../../utils/constants';

const StudentDashboard = () => {
  const { user } = useAuth();
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaySchedule = MOCK_TIMETABLE[today] || MOCK_TIMETABLE['Monday'];

  const weightedAvg = () => {
    let wTotal = 0, wCoeff = 0;
    MOCK_GRADES.forEach(g => {
      const total = g.ca * 0.4 + g.exam * 0.6;
      wTotal += total * g.coefficient;
      wCoeff += g.coefficient;
    });
    return (wTotal / wCoeff).toFixed(2);
  };

  const avg = weightedAvg();
  const gradeInfo = getGrade(parseFloat(avg));

  const radarData = MOCK_GRADES.map(g => ({
    subject: g.subject.substring(0, 5),
    score: parseFloat((g.ca * 0.4 + g.exam * 0.6).toFixed(1)),
    fullMark: 20,
  }));

  const gradeHistory = [
    { term: 'T1 2022', avg: 12.4 },
    { term: 'T2 2022', avg: 13.1 },
    { term: 'T3 2022', avg: 13.8 },
    { term: 'T1 2023', avg: 14.2 },
    { term: 'T2 2023', avg: 14.5 },
    { term: 'T1 2024', avg: parseFloat(avg) },
  ];

  const attendanceRate = Math.round((MOCK_ATTENDANCE.monthly.reduce((a, m) => a + m.present, 0) /
    MOCK_ATTENDANCE.monthly.reduce((a, m) => a + m.present + m.absent, 0)) * 100);

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="card p-6 bg-gradient-to-r from-indigo-600 to-blue-700 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-display">Hello, {user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-blue-200 mt-1">Form 5 Science A · GBHS Yaoundé</p>
            <p className="text-blue-300 text-sm mt-0.5">Admission: 2024/SCH/001 · First Term 2024/2025</p>
          </div>
          <div className="text-right">
            <div className={`text-4xl font-bold font-display`}>{avg}</div>
            <p className="text-blue-200 text-sm">Overall Average /20</p>
            <span className="inline-block mt-1 bg-white/20 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
              {gradeInfo.label} — {gradeInfo.remark}
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Weighted Average" value={`${avg}/20`} subtitle={gradeInfo.remark} color="blue"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
        />
        <StatCard title="Attendance" value={`${attendanceRate}%`} subtitle="This semester" color="green"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>}
        />
        <StatCard title="Pending Assignments" value={MOCK_ASSIGNMENTS.filter(a => a.status === 'Active').length} subtitle="Due this week" color="amber"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
        />
        <StatCard title="Class Rank" value="#3 / 52" subtitle="Form 5 Science A" color="purple"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="section-title mb-1">Subject Performance</h3>
          <p className="text-xs text-slate-400 mb-4">Score out of 20 per subject</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#64748b' }} />
              <Radar dataKey="score" stroke="#2563eb" fill="#2563eb" fillOpacity={0.15} strokeWidth={2} dot={{ r: 4, fill: '#2563eb' }} />
              <Tooltip formatter={v => [`${v}/20`, 'Score']} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="section-title mb-1">Grade History</h3>
          <p className="text-xs text-slate-400 mb-4">Weighted average over time</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={gradeHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="term" tick={{ fontSize: 10, fill: '#94a3b8' }} />
              <YAxis domain={[10, 20]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip formatter={v => [`${v}/20`, 'Average']} />
              <Line type="monotone" dataKey="avg" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Today's Schedule + Grades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="section-title mb-4">Today's Schedule — {today}</h3>
          <div className="space-y-2">
            {(todaySchedule || []).map((item, i) => (
              <div key={i} className={`flex gap-3 p-3 rounded-xl ${item.subject === 'BREAK' || item.subject === 'LUNCH' ? 'bg-slate-50 opacity-50' : 'bg-indigo-50/60 hover:bg-indigo-50'}`}>
                <div className="text-xs font-mono text-slate-500 w-24 flex-shrink-0 pt-0.5">{item.time}</div>
                <div className="flex-1">
                  {item.subject === 'BREAK' || item.subject === 'LUNCH' ? (
                    <p className="text-xs text-slate-400">{item.subject}</p>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-slate-900">{item.subject}</p>
                      <p className="text-xs text-slate-500">{item.teacher} · {item.room}</p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Grades */}
        <div className="card p-5">
          <h3 className="section-title mb-4">My Grades — First Term</h3>
          <div className="space-y-2">
            {MOCK_GRADES.slice(0, 6).map((g, i) => {
              const total = (g.ca * 0.4 + g.exam * 0.6).toFixed(1);
              const info = getGrade(parseFloat(total));
              return (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-800">{g.subject}</p>
                    <p className="text-xs text-slate-400">CA: {g.ca} · Exam: {g.exam} · Coeff: {g.coefficient}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${info.color}`}>{total}/20</p>
                    <p className={`text-xs font-semibold ${info.color}`}>{info.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-5">
        <h3 className="section-title mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Join Virtual Class', icon: '🎥', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
            { label: 'Submit Assignment', icon: '📤', color: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
            { label: 'View Report Card', icon: '📋', color: 'bg-purple-50 text-purple-700 hover:bg-purple-100' },
            { label: 'Message Teacher', icon: '💬', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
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
        <h3 className="section-title mb-4">Recent Announcements</h3>
        <div className="space-y-3">
          {MOCK_ANNOUNCEMENTS.slice(0, 3).map(ann => (
            <div key={ann.id} className={`p-4 rounded-xl border ${!ann.read ? 'border-primary-100 bg-primary-50/40' : 'border-slate-100'}`}>
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-sm text-slate-900">{ann.title}</p>
                <span className="text-xs text-slate-400 whitespace-nowrap">{relativeTime(ann.date)}</span>
              </div>
              <p className="text-xs text-slate-500 mt-1 line-clamp-1">{ann.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
