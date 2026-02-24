import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { ROLES, ROUTES } from '../../utils/constants';

const NAV_CONFIG = {
  [ROLES.SYSTEM_ADMIN]: [
    { label: 'Dashboard',          path: ROUTES.SA_DASHBOARD,     icon: '🏠' },
    { label: 'Schools',            path: ROUTES.SA_SCHOOLS,       icon: '🏫' },
    { label: 'Analytics',          path: ROUTES.SA_ANALYTICS,     icon: '📊' },
    { label: 'Admin Users',        path: ROUTES.SA_ADMINS,        icon: '👥' },
    { label: 'Subscriptions',      path: ROUTES.SA_SUBSCRIPTIONS, icon: '💳' },
  ],
  [ROLES.SCHOOL_ADMIN]: [
    { label: 'Dashboard',          path: ROUTES.SCH_DASHBOARD,    icon: '🏠' },
    { label: 'Teachers',           path: ROUTES.SCH_TEACHERS,     icon: '👨‍🏫' },
    { label: 'Students',           path: ROUTES.SCH_STUDENTS,     icon: '👨‍🎓' },
    { label: 'Parents',            path: ROUTES.SCH_PARENTS,      icon: '👪' },
    { label: 'Classes',            path: ROUTES.SCH_CLASSES,      icon: '🏛️' },
    { label: 'Subjects',           path: ROUTES.SCH_SUBJECTS,     icon: '📚' },
    { label: 'Timetable',          path: ROUTES.SCH_TIMETABLE,    icon: '🗓️' },
    { label: 'Exams & Grades',     path: ROUTES.SCH_EXAMS,        icon: '📝' },
    { label: 'Fee Management',     path: ROUTES.SCH_FEES,         icon: '💰' },
    { label: 'Library',            path: ROUTES.SCH_LIBRARY,      icon: '📖' },
    { label: 'Announcements',      path: ROUTES.SCH_ANNOUNCEMENTS,icon: '📢' },
    { label: 'Reports',            path: ROUTES.SCH_REPORTS,      icon: '📋' },
  ],
  [ROLES.TEACHER]: [
    { label: 'Dashboard',          path: ROUTES.TCH_DASHBOARD,    icon: '🏠' },
    { label: 'My Classes',         path: ROUTES.TCH_CLASSES,      icon: '🏛️' },
    { label: 'Attendance',         path: ROUTES.TCH_ATTENDANCE,   icon: '✅' },
    { label: 'Grade Entry',        path: ROUTES.TCH_GRADES,       icon: '📝' },
    { label: 'Online Exams',       path: ROUTES.TCH_EXAMS,        icon: '💻' },
    { label: 'Materials',          path: ROUTES.TCH_MATERIALS,    icon: '📁' },
    { label: 'Virtual Class',      path: ROUTES.TCH_VIRTUAL,      icon: '🎥' },
    { label: 'Communication',      path: ROUTES.TCH_COMMUNICATION,icon: '💬' },
    { label: 'Analytics',          path: ROUTES.TCH_ANALYTICS,    icon: '📊' },
  ],
  [ROLES.STUDENT]: [
    { label: 'Dashboard',          path: ROUTES.STU_DASHBOARD,    icon: '🏠' },
    { label: 'My Grades',          path: ROUTES.STU_GRADES,       icon: '📝' },
    { label: 'Attendance',         path: ROUTES.STU_ATTENDANCE,   icon: '✅' },
    { label: 'Timetable',          path: ROUTES.STU_TIMETABLE,    icon: '🗓️' },
    { label: 'Assignments',        path: ROUTES.STU_ASSIGNMENTS,  icon: '📋' },
    { label: 'Online Exams',       path: ROUTES.STU_EXAMS,        icon: '💻' },
    { label: 'Virtual Classes',    path: ROUTES.STU_VIRTUAL,      icon: '🎥' },
    { label: 'Library',            path: ROUTES.STU_LIBRARY,      icon: '📖' },
    { label: 'Announcements',      path: ROUTES.STU_ANNOUNCEMENTS,icon: '📢' },
    { label: 'Communication',      path: ROUTES.STU_COMMUNICATION,icon: '💬' },
  ],
  [ROLES.PARENT]: [
    { label: 'Dashboard',          path: ROUTES.PAR_DASHBOARD,    icon: '🏠' },
    { label: 'Child Progress',     path: ROUTES.PAR_PROGRESS,     icon: '📈' },
    { label: 'Attendance',         path: ROUTES.PAR_ATTENDANCE,   icon: '✅' },
    { label: 'Fee Status',         path: ROUTES.PAR_FEES,         icon: '💰' },
    { label: 'Communication',      path: ROUTES.PAR_COMMUNICATION,icon: '💬' },
    { label: 'Announcements',      path: ROUTES.PAR_ANNOUNCEMENTS,icon: '📢' },
  ],
};

const ROLE_LABELS = {
  [ROLES.SYSTEM_ADMIN]: { label: 'System Admin', color: 'bg-purple-100 text-purple-700' },
  [ROLES.SCHOOL_ADMIN]: { label: 'School Admin', color: 'bg-blue-100 text-blue-700' },
  [ROLES.TEACHER]:      { label: 'Teacher',       color: 'bg-emerald-100 text-emerald-700' },
  [ROLES.STUDENT]:      { label: 'Student',       color: 'bg-amber-100 text-amber-700' },
  [ROLES.PARENT]:       { label: 'Parent',        color: 'bg-pink-100 text-pink-700' },
};

const Sidebar = ({ collapsed, onToggle }) => {
  const { user } = useAuth();
  const location = useLocation();
  const navItems = NAV_CONFIG[user?.role] || [];
  const roleInfo = ROLE_LABELS[user?.role];

  const getInitials = (name) => name?.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || '?';

  return (
    <aside className={`fixed top-0 left-0 h-full bg-white border-r border-slate-100 shadow-sm
      flex flex-col transition-all duration-300 z-40
      ${collapsed ? 'w-16' : 'w-64'}`}>

      {/* Logo */}
      <div className="h-16 flex items-center px-4 border-b border-slate-100 flex-shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
            <span className="text-white text-sm font-bold font-display">E</span>
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <span className="text-base font-bold text-slate-900 font-display block leading-none">EduManage</span>
              <span className="text-[10px] text-slate-400 font-medium">Pro</span>
            </div>
          )}
        </div>
        <button onClick={onToggle}
          className="ml-auto p-1.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-400 flex-shrink-0"
          aria-label="Toggle sidebar">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d={collapsed ? 'M13 5l7 7-7 7M5 5l7 7-7 7' : 'M11 19l-7-7 7-7m8 14l-7-7 7-7'} />
          </svg>
        </button>
      </div>

      {/* User Info */}
      {!collapsed && user && (
        <div className="px-4 py-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {getInitials(user.name)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
              <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${roleInfo?.color}`}>
                {roleInfo?.label}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 overflow-y-auto space-y-0.5">
        {navItems.map(item => (
          <NavLink key={item.path} to={item.path}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`
            }
            title={collapsed ? item.label : undefined}>
            <span className="text-lg leading-none flex-shrink-0">{item.icon}</span>
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-slate-100">
        {!collapsed ? (
          <div className="text-center">
            <p className="text-[10px] text-slate-400">EduManage Pro v1.0</p>
            <p className="text-[10px] text-slate-300">© 2024 EduManage</p>
          </div>
        ) : (
          <div className="flex justify-center">
            <span className="text-sm">⚙️</span>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
