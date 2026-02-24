import React, { useState } from 'react';
import { relativeTime } from '../../utils/formatters';

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'New grade posted', body: 'Mathematics score for Term 1 has been posted.', time: '2024-11-28T09:00:00', read: false, type: 'grade' },
  { id: 2, title: 'Attendance alert', body: 'Fatima Oumarou was marked absent today.', time: '2024-11-28T08:30:00', read: false, type: 'attendance' },
  { id: 3, title: 'Fee reminder', body: 'Fee payment due in 7 days.', time: '2024-11-27T12:00:00', read: true, type: 'fee' },
  { id: 4, title: 'New announcement', body: 'Exam timetable for First Term has been released.', time: '2024-11-27T10:00:00', read: true, type: 'announcement' },
];

const typeIcons = {
  grade:       { bg: 'bg-blue-100', text: 'text-blue-600', emoji: '📝' },
  attendance:  { bg: 'bg-amber-100', text: 'text-amber-600', emoji: '📋' },
  fee:         { bg: 'bg-green-100', text: 'text-green-600', emoji: '💰' },
  announcement:{ bg: 'bg-purple-100', text: 'text-purple-600', emoji: '📢' },
};

const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const unread = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  return (
    <div className="relative">
      <button onClick={() => setOpen(o => !o)}
        className="relative p-2 rounded-xl hover:bg-slate-100 transition-colors" aria-label="Notifications">
        <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {unread > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-12 z-40 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 animate-fade-in overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Notifications</h3>
              {unread > 0 && (
                <button onClick={markAllRead} className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                  Mark all read
                </button>
              )}
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.map(n => {
                const icon = typeIcons[n.type] || typeIcons.announcement;
                return (
                  <div key={n.id} onClick={() => markRead(n.id)}
                    className={`p-4 flex gap-3 hover:bg-slate-50 cursor-pointer border-b border-slate-50 transition-colors ${!n.read ? 'bg-blue-50/40' : ''}`}>
                    <div className={`${icon.bg} ${icon.text} w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0`}>
                      {icon.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <p className={`text-sm font-semibold text-slate-800 ${!n.read ? 'text-primary-900' : ''}`}>{n.title}</p>
                        {!n.read && <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0 mt-1" />}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{n.body}</p>
                      <p className="text-[11px] text-slate-400 mt-1">{relativeTime(n.time)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="p-3 text-center">
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                View all notifications
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationBell;
