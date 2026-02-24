import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Providers
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Common Components
import Layout from './components/common/Layout';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoadingSpinner from './components/common/LoadingSpinner';

// Auth Pages
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

// System Admin Pages
import SystemAdminDashboard from './pages/system-admin/Dashboard';
import SchoolsManagement from './pages/system-admin/SchoolsManagement';
import SystemAnalytics from './pages/system-admin/SystemAnalytics';
import AdminManagement from './pages/system-admin/AdminManagement';
import SubscriptionPlans from './pages/system-admin/SubscriptionPlans';

// School Admin Pages
import SchoolAdminDashboard from './pages/school-admin/Dashboard';
import TeacherManagement from './pages/school-admin/TeacherManagement';
import StudentManagement from './pages/school-admin/StudentManagement';
import ParentManagement from './pages/school-admin/ParentManagement';
import ClassManagement from './pages/school-admin/ClassManagement';
import SubjectManagement from './pages/school-admin/SubjectManagement';
import TimetableManagement from './pages/school-admin/TimetableManagement';
import ExamManagement from './pages/school-admin/ExamManagement';
import FeeManagement from './pages/school-admin/FeeManagement';
import LibraryManagement from './pages/school-admin/LibraryManagement';
import SchoolAnnouncements from './pages/school-admin/Announcements';
import Reports from './pages/school-admin/Reports';

// Teacher Pages
import TeacherDashboard from './pages/teacher/Dashboard';
import TeacherAttendance from './pages/teacher/Attendance';
import GradeEntry from './pages/teacher/GradeEntry';
import MyClasses from './pages/teacher/MyClasses';
import OnlineExams from './pages/teacher/OnlineExams';
import Materials from './pages/teacher/Materials';
import VirtualClass from './pages/teacher/VirtualClass';
import StudentCommunication from './pages/teacher/StudentCommunication';
import PerformanceAnalytics from './pages/teacher/PerformanceAnalytics';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import MyGrades from './pages/student/MyGrades';
import StudentAttendance from './pages/student/Attendance';
import Timetable from './pages/student/Timetable';
import Assignments from './pages/student/Assignments';
import StudentExams from './pages/student/OnlineExams';
import VirtualClasses from './pages/student/VirtualClasses';
import Library from './pages/student/Library';
import StudentAnnouncements from './pages/student/Announcements';
import Communication from './pages/student/Communication';

// Parent Pages
import ParentDashboard from './pages/parent/Dashboard';
import ChildProgress from './pages/parent/ChildProgress';
import ChildAttendance from './pages/parent/ChildAttendance';
import FeeStatus from './pages/parent/FeeStatus';
import TeacherCommunication from './pages/parent/TeacherCommunication';
import ParentAnnouncements from './pages/parent/Announcements';

import { ROLES, ROUTES } from './utils/constants';
import './styles/globals.css';

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Toaster position="top-right" />
          <Suspense fallback={<LoadingSpinner fullScreen text="Loading..." />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Default redirect */}
              <Route path="/" element={<Navigate to="/login" replace />} />

              {/* ── System Admin Routes ── */}
              <Route path="/system-admin" element={
                <ProtectedRoute allowedRoles={[ROLES.SYSTEM_ADMIN]}>
                  <Layout />
                </ProtectedRoute>
              }>
                <Route path="dashboard"     element={<SystemAdminDashboard />} />
                <Route path="schools"       element={<SchoolsManagement />} />
                <Route path="analytics"     element={<SystemAnalytics />} />
                <Route path="admins"        element={<AdminManagement />} />
                <Route path="subscriptions" element={<SubscriptionPlans />} />
                <Route index element={<Navigate to="dashboard" replace />} />
              </Route>

              {/* ── School Admin Routes ── */}
              <Route path="/school-admin" element={
                <ProtectedRoute allowedRoles={[ROLES.SCHOOL_ADMIN]}>
                  <Layout />
                </ProtectedRoute>
              }>
                <Route path="dashboard"    element={<SchoolAdminDashboard />} />
                <Route path="teachers"     element={<TeacherManagement />} />
                <Route path="students"     element={<StudentManagement />} />
                <Route path="parents"      element={<ParentManagement />} />
                <Route path="classes"      element={<ClassManagement />} />
                <Route path="subjects"     element={<SubjectManagement />} />
                <Route path="timetable"    element={<TimetableManagement />} />
                <Route path="exams"        element={<ExamManagement />} />
                <Route path="fees"         element={<FeeManagement />} />
                <Route path="library"      element={<LibraryManagement />} />
                <Route path="announcements" element={<SchoolAnnouncements />} />
                <Route path="reports"      element={<Reports />} />
                <Route index element={<Navigate to="dashboard" replace />} />
              </Route>

              {/* ── Teacher Routes ── */}
              <Route path="/teacher" element={
                <ProtectedRoute allowedRoles={[ROLES.TEACHER]}>
                  <Layout />
                </ProtectedRoute>
              }>
                <Route path="dashboard"     element={<TeacherDashboard />} />
                <Route path="classes"       element={<MyClasses />} />
                <Route path="attendance"    element={<TeacherAttendance />} />
                <Route path="grades"        element={<GradeEntry />} />
                <Route path="exams"         element={<OnlineExams />} />
                <Route path="materials"     element={<Materials />} />
                <Route path="virtual-class" element={<VirtualClass />} />
                <Route path="communication" element={<StudentCommunication />} />
                <Route path="analytics"     element={<PerformanceAnalytics />} />
                <Route index element={<Navigate to="dashboard" replace />} />
              </Route>

              {/* ── Student Routes ── */}
              <Route path="/student" element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
                  <Layout />
                </ProtectedRoute>
              }>
                <Route path="dashboard"      element={<StudentDashboard />} />
                <Route path="grades"         element={<MyGrades />} />
                <Route path="attendance"     element={<StudentAttendance />} />
                <Route path="timetable"      element={<Timetable />} />
                <Route path="assignments"    element={<Assignments />} />
                <Route path="exams"          element={<StudentExams />} />
                <Route path="virtual-classes" element={<VirtualClasses />} />
                <Route path="library"        element={<Library />} />
                <Route path="announcements"  element={<StudentAnnouncements />} />
                <Route path="communication"  element={<Communication />} />
                <Route index element={<Navigate to="dashboard" replace />} />
              </Route>

              {/* ── Parent Routes ── */}
              <Route path="/parent" element={
                <ProtectedRoute allowedRoles={[ROLES.PARENT]}>
                  <Layout />
                </ProtectedRoute>
              }>
                <Route path="dashboard"     element={<ParentDashboard />} />
                <Route path="child-progress" element={<ChildProgress />} />
                <Route path="attendance"    element={<ChildAttendance />} />
                <Route path="fees"          element={<FeeStatus />} />
                <Route path="communication" element={<TeacherCommunication />} />
                <Route path="announcements" element={<ParentAnnouncements />} />
                <Route index element={<Navigate to="dashboard" replace />} />
              </Route>

              {/* 404 Fallback */}
              <Route path="*" element={
                <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                  <div className="text-center max-w-md">
                    <div className="text-7xl mb-4">🔍</div>
                    <h1 className="text-3xl font-bold text-slate-900 font-display mb-2">Page Not Found</h1>
                    <p className="text-slate-500 mb-6">The page you're looking for doesn't exist or you don't have access.</p>
                    <a href="/login" className="btn-primary">← Go to Login</a>
                  </div>
                </div>
              } />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
