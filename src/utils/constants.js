// ============================================================
// constants.js - Application-wide constants and configuration
// ============================================================

export const ROLES = {
  SYSTEM_ADMIN: 'system_admin',
  SCHOOL_ADMIN: 'school_admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
  PARENT: 'parent',
};

export const ROLE_LABELS = {
  [ROLES.SYSTEM_ADMIN]: 'System Admin',
  [ROLES.SCHOOL_ADMIN]: 'School Admin',
  [ROLES.TEACHER]: 'Teacher',
  [ROLES.STUDENT]: 'Student',
  [ROLES.PARENT]: 'Parent',
};

export const ROUTES = {
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // System Admin
  SA_DASHBOARD: '/system-admin/dashboard',
  SA_SCHOOLS: '/system-admin/schools',
  SA_ANALYTICS: '/system-admin/analytics',
  SA_ADMINS: '/system-admin/admins',
  SA_SUBSCRIPTIONS: '/system-admin/subscriptions',

  // School Admin
  SCH_DASHBOARD: '/school-admin/dashboard',
  SCH_TEACHERS: '/school-admin/teachers',
  SCH_STUDENTS: '/school-admin/students',
  SCH_PARENTS: '/school-admin/parents',
  SCH_CLASSES: '/school-admin/classes',
  SCH_SUBJECTS: '/school-admin/subjects',
  SCH_TIMETABLE: '/school-admin/timetable',
  SCH_EXAMS: '/school-admin/exams',
  SCH_FEES: '/school-admin/fees',
  SCH_LIBRARY: '/school-admin/library',
  SCH_ANNOUNCEMENTS: '/school-admin/announcements',
  SCH_REPORTS: '/school-admin/reports',

  // Teacher
  TCH_DASHBOARD: '/teacher/dashboard',
  TCH_CLASSES: '/teacher/classes',
  TCH_ATTENDANCE: '/teacher/attendance',
  TCH_GRADES: '/teacher/grades',
  TCH_EXAMS: '/teacher/exams',
  TCH_MATERIALS: '/teacher/materials',
  TCH_VIRTUAL: '/teacher/virtual-class',
  TCH_COMMUNICATION: '/teacher/communication',
  TCH_ANALYTICS: '/teacher/analytics',

  // Student
  STU_DASHBOARD: '/student/dashboard',
  STU_GRADES: '/student/grades',
  STU_ATTENDANCE: '/student/attendance',
  STU_TIMETABLE: '/student/timetable',
  STU_ASSIGNMENTS: '/student/assignments',
  STU_EXAMS: '/student/exams',
  STU_VIRTUAL: '/student/virtual-classes',
  STU_LIBRARY: '/student/library',
  STU_ANNOUNCEMENTS: '/student/announcements',
  STU_COMMUNICATION: '/student/communication',

  // Parent
  PAR_DASHBOARD: '/parent/dashboard',
  PAR_PROGRESS: '/parent/child-progress',
  PAR_ATTENDANCE: '/parent/attendance',
  PAR_FEES: '/parent/fees',
  PAR_COMMUNICATION: '/parent/communication',
  PAR_ANNOUNCEMENTS: '/parent/announcements',
};

export const DEFAULT_ROUTES = {
  [ROLES.SYSTEM_ADMIN]: ROUTES.SA_DASHBOARD,
  [ROLES.SCHOOL_ADMIN]: ROUTES.SCH_DASHBOARD,
  [ROLES.TEACHER]: ROUTES.TCH_DASHBOARD,
  [ROLES.STUDENT]: ROUTES.STU_DASHBOARD,
  [ROLES.PARENT]: ROUTES.PAR_DASHBOARD,
};

export const GRADE_SCALE = {
  A_PLUS:  { min: 18, label: 'A+', remark: 'Outstanding',  color: 'text-emerald-700' },
  A:       { min: 16, label: 'A',  remark: 'Excellent',    color: 'text-emerald-600' },
  B:       { min: 14, label: 'B',  remark: 'Good',         color: 'text-blue-600'    },
  C:       { min: 12, label: 'C',  remark: 'Average',      color: 'text-amber-600'   },
  D:       { min: 10, label: 'D',  remark: 'Below Average',color: 'text-orange-600'  },
  F:       { min: 0,  label: 'F',  remark: 'Fail',         color: 'text-red-600'     },
};

export const getGrade = (score) => {
  if (score >= 18) return GRADE_SCALE.A_PLUS;
  if (score >= 16) return GRADE_SCALE.A;
  if (score >= 14) return GRADE_SCALE.B;
  if (score >= 12) return GRADE_SCALE.C;
  if (score >= 10) return GRADE_SCALE.D;
  return GRADE_SCALE.F;
};

export const SUBSCRIPTION_PLANS = [
  { id: 'basic', name: 'Basic', price: 50000, currency: 'XAF', maxStudents: 300, maxTeachers: 20, features: ['Core management', 'Attendance', 'Basic reports'] },
  { id: 'standard', name: 'Standard', price: 120000, currency: 'XAF', maxStudents: 800, maxTeachers: 60, features: ['All Basic features', 'Online exams', 'Fee management', 'SMS alerts'] },
  { id: 'premium', name: 'Premium', price: 250000, currency: 'XAF', maxStudents: -1, maxTeachers: -1, features: ['All Standard features', 'Virtual classes', 'Analytics', 'API access', 'Priority support'] },
];

export const ACADEMIC_TERMS = ['First Term', 'Second Term', 'Third Term'];
export const CURRENT_TERM = 'First Term';
export const CURRENT_YEAR = '2024/2025';

export const PAYMENT_METHODS = ['MTN Mobile Money', 'Orange Money', 'Cash', 'Bank Transfer', 'Express Union'];
