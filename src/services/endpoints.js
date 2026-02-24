// ============================================================
// endpoints.js - API endpoint definitions
// All endpoints are commented to be ready for backend integration
// ============================================================

export const ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN:          '/auth/login',
    LOGOUT:         '/auth/logout',
    SIGNUP:         '/auth/register',
    REFRESH:        '/auth/refresh',
    FORGOT_PW:      '/auth/forgot-password',
    RESET_PW:       '/auth/reset-password',
    VERIFY_EMAIL:   '/auth/verify-email',
    ME:             '/auth/me',
  },

  // System Admin
  SYSTEM: {
    SCHOOLS:        '/system/schools',
    SCHOOL_BY_ID:   (id) => `/system/schools/${id}`,
    ADMINS:         '/system/admins',
    ANALYTICS:      '/system/analytics',
    SUBSCRIPTIONS:  '/system/subscriptions',
    AUDIT_LOGS:     '/system/audit-logs',
  },

  // School Admin
  SCHOOL: {
    DASHBOARD:      '/school/dashboard',
    TEACHERS:       '/school/teachers',
    TEACHER_BY_ID:  (id) => `/school/teachers/${id}`,
    STUDENTS:       '/school/students',
    STUDENT_BY_ID:  (id) => `/school/students/${id}`,
    PARENTS:        '/school/parents',
    CLASSES:        '/school/classes',
    SUBJECTS:       '/school/subjects',
    TIMETABLE:      '/school/timetable',
    EXAMS:          '/school/exams',
    FEES:           '/school/fees',
    LIBRARY:        '/school/library',
    ANNOUNCEMENTS:  '/school/announcements',
    REPORTS:        '/school/reports',
    REPORT_CARD:    (studentId) => `/school/reports/student/${studentId}`,
  },

  // Teacher
  TEACHER: {
    DASHBOARD:      '/teacher/dashboard',
    MY_CLASSES:     '/teacher/classes',
    ATTENDANCE:     '/teacher/attendance',
    GRADES:         '/teacher/grades',
    GRADE_ENTRY:    '/teacher/grades/entry',
    ASSIGNMENTS:    '/teacher/assignments',
    MATERIALS:      '/teacher/materials',
    VIRTUAL_CLASS:  '/teacher/virtual-classes',
    COMMUNICATION:  '/teacher/messages',
  },

  // Student
  STUDENT: {
    DASHBOARD:      '/student/dashboard',
    GRADES:         '/student/grades',
    ATTENDANCE:     '/student/attendance',
    TIMETABLE:      '/student/timetable',
    ASSIGNMENTS:    '/student/assignments',
    SUBMIT_ASSIGN:  (id) => `/student/assignments/${id}/submit`,
    EXAMS:          '/student/exams',
    LIBRARY:        '/student/library',
    ANNOUNCEMENTS:  '/student/announcements',
    MESSAGES:       '/student/messages',
  },

  // Parent
  PARENT: {
    DASHBOARD:      '/parent/dashboard',
    CHILDREN:       '/parent/children',
    CHILD_PROGRESS: (id) => `/parent/children/${id}/progress`,
    CHILD_ATTEND:   (id) => `/parent/children/${id}/attendance`,
    FEES:           '/parent/fees',
    PAY_FEE:        '/parent/fees/pay',
    MESSAGES:       '/parent/messages',
    ANNOUNCEMENTS:  '/parent/announcements',
  },
};
