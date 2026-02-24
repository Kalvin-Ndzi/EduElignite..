import React, { useState } from 'react';
import { MOCK_TIMETABLE } from '../../utils/mockData';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const DAY_COLORS = {
  Monday: 'bg-blue-500', Tuesday: 'bg-purple-500', Wednesday: 'bg-emerald-500',
  Thursday: 'bg-amber-500', Friday: 'bg-pink-500',
};

const Timetable = () => {
  const [view, setView] = useState('week'); // 'week' | 'day'
  const [selectedDay, setSelectedDay] = useState('Monday');
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  const subjectColors = {
    'Mathematics': 'bg-blue-100 border-blue-300 text-blue-800',
    'Physics': 'bg-purple-100 border-purple-300 text-purple-800',
    'Chemistry': 'bg-emerald-100 border-emerald-300 text-emerald-800',
    'Biology': 'bg-green-100 border-green-300 text-green-800',
    'English Language': 'bg-amber-100 border-amber-300 text-amber-800',
    'French Language': 'bg-pink-100 border-pink-300 text-pink-800',
    'Geography': 'bg-teal-100 border-teal-300 text-teal-800',
    'Computer Science': 'bg-indigo-100 border-indigo-300 text-indigo-800',
    'Physical Education': 'bg-orange-100 border-orange-300 text-orange-800',
    'BREAK': 'bg-slate-100 border-slate-200 text-slate-400',
    'LUNCH': 'bg-slate-100 border-slate-200 text-slate-400',
    'Sports / Club Activities': 'bg-yellow-100 border-yellow-300 text-yellow-800',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="page-title">My Timetable</h1><p className="text-slate-500 text-sm">Form 5 Science A — First Term 2024/2025</p></div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
            {['week', 'day'].map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${view === v ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>
                {v}
              </button>
            ))}
          </div>
          <button className="btn-secondary text-sm">🖨️ Print</button>
        </div>
      </div>

      {/* Day selector for day view */}
      {view === 'day' && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {DAYS.map(day => (
            <button key={day} onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all flex-shrink-0
                ${selectedDay === day ? `${DAY_COLORS[day]} text-white shadow-md` : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'}`}>
              {day} {day === today && '(Today)'}
            </button>
          ))}
        </div>
      )}

      {/* Week view */}
      {view === 'week' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="p-3 text-left text-xs font-semibold text-slate-500 w-32 bg-slate-50">Time</th>
                  {DAYS.map(day => (
                    <th key={day} className={`p-3 text-center text-xs font-bold ${day === today ? 'text-primary-700 bg-primary-50' : 'text-slate-700 bg-slate-50'}`}>
                      {day} {day === today && <span className="block text-[10px] text-primary-500">Today</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(MOCK_TIMETABLE['Monday'] || []).map((slot, i) => (
                  <tr key={i} className="border-b border-slate-50">
                    <td className="p-3 text-xs font-mono text-slate-500 bg-slate-50 whitespace-nowrap">{slot.time}</td>
                    {DAYS.map(day => {
                      const daySlot = (MOCK_TIMETABLE[day] || [])[i];
                      if (!daySlot) return <td key={day} className="p-2" />;
                      const isBreak = daySlot.subject === 'BREAK' || daySlot.subject === 'LUNCH';
                      const colorClass = subjectColors[daySlot.subject] || 'bg-blue-50 border-blue-200 text-blue-700';
                      return (
                        <td key={day} className={`p-2 ${day === today ? 'bg-primary-50/30' : ''}`}>
                          {isBreak ? (
                            <div className="text-center text-xs text-slate-300 py-2">{daySlot.subject}</div>
                          ) : (
                            <div className={`${colorClass} rounded-lg border p-2 text-xs`}>
                              <p className="font-semibold leading-tight">{daySlot.subject}</p>
                              {daySlot.teacher && <p className="opacity-70 mt-0.5">{daySlot.teacher}</p>}
                              {daySlot.room && <p className="opacity-60">{daySlot.room}</p>}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Day view */}
      {view === 'day' && (
        <div className="space-y-2">
          {(MOCK_TIMETABLE[selectedDay] || []).map((slot, i) => {
            const isBreak = slot.subject === 'BREAK' || slot.subject === 'LUNCH';
            const colorClass = subjectColors[slot.subject] || 'bg-blue-100 border-blue-300 text-blue-800';
            return (
              <div key={i} className={`flex gap-4 p-4 rounded-xl border ${isBreak ? 'opacity-50 border-slate-100' : colorClass}`}>
                <div className="text-xs font-mono w-32 flex-shrink-0 pt-0.5 text-slate-600">{slot.time}</div>
                <div className="flex-1">
                  <p className={`font-semibold ${isBreak ? 'text-slate-400' : ''}`}>{slot.subject}</p>
                  {!isBreak && slot.teacher && <p className="text-xs opacity-70 mt-0.5">{slot.teacher} · {slot.room}</p>}
                </div>
                {!isBreak && (
                  <button className="text-xs bg-white/60 hover:bg-white text-slate-700 px-3 py-1.5 rounded-lg border border-current/20 font-medium flex-shrink-0 transition-all">
                    Virtual Class
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Timetable;
