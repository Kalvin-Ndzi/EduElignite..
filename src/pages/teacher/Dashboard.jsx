import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/common/StatCard';
import ChartCard from '../../components/common/ChartCard';
import { MOCK_CLASSES, MOCK_ASSIGNMENTS, MOCK_TIMETABLE, MOCK_ANALYTICS, MOCK_ANNOUNCEMENTS } from '../../utils/mockData';
import { useAuth } from '../../hooks/useAuth';
import { relativeTime } from '../../utils/formatters';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaySchedule = MOCK_TIMETABLE[today] || MOCK_TIMETABLE['Monday'];
  const myClasses = MOCK_CLASSES.filter(c => c.teacher === user?.name || c.teacher === 'Emmanuel Tabi');

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="card p-6 bg-gradient-to-r from-emerald-600 to-teal-700 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-display">Good morning, {user?.name?.split(' ')[0]}! 🎓</h1>
            <p className="text-emerald-200 mt-1">Mathematics & Physics Teacher</p>
            <p className="text-emerald-300 text-sm mt-0.5">You have {todaySchedule?.filter(s => s.subject !== 'BREAK' && s.subject !== 'LUNCH').length || 0} classes today</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors border border-white/20">
              📷 Take Attendance
            </button>
            <button className="bg-white text-emerald-700 text-sm font-semibold px-4 py-2 rounded-xl hover:bg-emerald-50 transition-colors">
              + Enter Grades
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="My Classes" value={myClasses.length} subtitle="Assigned this term" color="blue"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
        />
        <StatCard title="Total Students" value="204" subtitle="Across all classes" color="green"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
        />
        <StatCard title="Pending Grading" value="3" subtitle="Assignments to review" color="amber"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
        />
        <StatCard title="Class Avg" value="13.8/20" subtitle="Mathematics class" color="purple"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
        />
      </div>

      {/* Today's Schedule + My Classes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Today's Schedule */}
        <div className="card p-5">
          <h3 className="section-title mb-4">Today's Schedule — {today}</h3>
          <div className="space-y-2">
            {(todaySchedule || []).slice(0, 6).map((item, i) => (
              <div key={i} className={`flex gap-3 p-3 rounded-xl ${item.subject === 'BREAK' || item.subject === 'LUNCH' ? 'bg-slate-50 opacity-60' : 'bg-blue-50'}`}>
                <div className="text-xs font-mono text-slate-500 w-28 flex-shrink-0 pt-0.5">{item.time}</div>
                <div className="flex-1 min-w-0">
                  {item.subject === 'BREAK' || item.subject === 'LUNCH' ? (
                    <p className="text-xs text-slate-400 font-medium">{item.subject}</p>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-slate-900">{item.subject}</p>
                      {item.room && <p className="text-xs text-slate-500">{item.teacher} · {item.room}</p>}
                    </>
                  )}
                </div>
                {item.subject !== 'BREAK' && item.subject !== 'LUNCH' && (
                  <button className="text-xs bg-blue-600 text-white px-2 py-1 rounded-lg flex-shrink-0 hover:bg-blue-700">
                    Attend
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* My Classes */}
        <div className="card p-5">
          <h3 className="section-title mb-4">My Classes</h3>
          <div className="space-y-3">
            {myClasses.slice(0, 4).map(cls => (
              <div key={cls.id} className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:border-primary-200 hover:bg-blue-50/30 transition-all cursor-pointer">
                <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {cls.name.substring(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900">{cls.name}</p>
                  <p className="text-xs text-slate-500">{cls.students} students · {cls.room}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-lg hover:bg-emerald-100 font-medium">Attendance</button>
                  <button className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-lg hover:bg-blue-100 font-medium">Grades</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <ChartCard title="Performance by Subject" subtitle="Class average scores (out of 20)">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={MOCK_ANALYTICS.performanceBySubject.slice(0, 5)}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="subject" tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <YAxis domain={[0, 20]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip formatter={v => [`${v}/20`, 'Average']} />
            <Bar dataKey="avg" fill="#059669" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Assignments */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="section-title">Assignments Overview</h3>
          <button className="btn-primary text-xs py-1.5 px-3">+ Create</button>
        </div>
        <div className="space-y-3">
          {MOCK_ASSIGNMENTS.map(a => (
            <div key={a.id} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-slate-900">{a.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{a.subject} · {a.class} · Due: {a.dueDate}</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">{a.submitted}/{a.total}</p>
                  <p className="text-xs text-slate-400">submitted</p>
                </div>
                <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(a.submitted/a.total)*100}%` }} />
                </div>
                <span className={`badge ${a.status === 'Active' ? 'badge-info' : 'badge-neutral'}`}>{a.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
