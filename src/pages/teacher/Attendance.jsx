import React, { useState } from 'react';
import { MOCK_ATTENDANCE, MOCK_CLASSES } from '../../utils/mockData';
import { useNotification } from '../../hooks/useNotification';

const Attendance = () => {
  const { success } = useNotification();
  const [mode, setMode] = useState('physical'); // 'physical' | 'virtual'
  const [selectedClass, setSelectedClass] = useState('CLS001');
  const [attendance, setAttendance] = useState(
    MOCK_ATTENDANCE.today.reduce((acc, s) => ({ ...acc, [s.id]: s.status }), {})
  );

  const toggleStatus = (id) => {
    setAttendance(prev => ({
      ...prev,
      [id]: prev[id] === 'present' ? 'absent' : prev[id] === 'absent' ? 'late' : 'present'
    }));
  };

  const statusConfig = {
    present: { label: 'Present', color: 'bg-emerald-100 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
    absent:  { label: 'Absent',  color: 'bg-red-100 text-red-700 border-red-200',     dot: 'bg-red-500' },
    late:    { label: 'Late',    color: 'bg-amber-100 text-amber-700 border-amber-200', dot: 'bg-amber-500' },
  };

  const counts = MOCK_ATTENDANCE.today.reduce((acc, s) => {
    const status = attendance[s.id] || s.status;
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="page-title">Attendance</h1><p className="text-slate-500 text-sm">Mark and manage student attendance</p></div>
        <div className="flex gap-2 bg-slate-100 rounded-xl p-1">
          {['physical', 'virtual'].map(m => (
            <button key={m} onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${mode === m ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
              {m === 'physical' ? '🏫 Physical' : '💻 Virtual'}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-4">
        <div className="flex-1 min-w-40">
          <label className="label">Select Class</label>
          <select className="input-field" value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
            {MOCK_CLASSES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="flex-1 min-w-40">
          <label className="label">Date</label>
          <input type="date" className="input-field" defaultValue={new Date().toISOString().split('T')[0]} />
        </div>
        {mode === 'virtual' && (
          <div className="flex-1 min-w-40">
            <label className="label">Session Type</label>
            <select className="input-field"><option>Live Class</option><option>Recording Review</option></select>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Present', count: counts.present || 0, color: 'bg-emerald-50 border-emerald-100 text-emerald-700' },
          { label: 'Absent',  count: counts.absent  || 0, color: 'bg-red-50 border-red-100 text-red-700' },
          { label: 'Late',    count: counts.late    || 0, color: 'bg-amber-50 border-amber-100 text-amber-700' },
        ].map(s => (
          <div key={s.label} className={`card p-4 border ${s.color} text-center`}>
            <p className="text-3xl font-bold">{s.count}</p>
            <p className="text-sm font-semibold mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Student List */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="section-title">Student List — Form 5 Science A</h3>
          <div className="flex gap-2">
            <button onClick={() => setAttendance(MOCK_ATTENDANCE.today.reduce((a, s) => ({ ...a, [s.id]: 'present' }), {}))}
              className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg font-medium hover:bg-emerald-100">Mark All Present</button>
          </div>
        </div>
        <div className="divide-y divide-slate-50">
          {MOCK_ATTENDANCE.today.map((student, i) => {
            const status = attendance[student.id] || student.status;
            const cfg = statusConfig[status];
            return (
              <div key={student.id} className="flex items-center gap-4 px-4 py-3 hover:bg-slate-50 transition-colors">
                <span className="text-xs text-slate-400 w-6">{i + 1}</span>
                <div className="w-8 h-8 bg-primary-100 text-primary-700 rounded-lg text-xs font-bold flex items-center justify-center flex-shrink-0">
                  {student.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900">{student.name}</p>
                  {status === 'late' && student.time && <p className="text-xs text-amber-600">Arrived at {student.time}</p>}
                </div>
                <button onClick={() => toggleStatus(student.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${cfg.color}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                  {cfg.label}
                </button>
              </div>
            );
          })}
        </div>
        <div className="p-4 border-t border-slate-100 flex justify-between">
          <p className="text-sm text-slate-500">
            {counts.present || 0} present · {counts.absent || 0} absent · {counts.late || 0} late
          </p>
          <button onClick={() => success('Attendance saved successfully!')} className="btn-primary text-sm">
            💾 Save Attendance
          </button>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
