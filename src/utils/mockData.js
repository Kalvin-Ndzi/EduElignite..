// ============================================================
// mockData.js - Comprehensive mock data for UI development
// Replace with real API calls when backend is ready
// ============================================================

export const MOCK_USERS = {
  systemAdmin: {
    id: 'SA001',
    name: 'Jean-Baptiste Nkemdirim',
    email: 'admin@edumanage.cm',
    role: 'system_admin',
    avatar: null,
    phone: '+237 677 000 001',
  },
  schoolAdmin: {
    id: 'SCH001',
    name: 'Marie-Claire Fouda',
    email: 'admin@gbhs-yaounde.cm',
    role: 'school_admin',
    avatar: null,
    schoolId: 'SCH001',
    phone: '+237 677 000 002',
  },
  teacher: {
    id: 'TCH001',
    name: 'Emmanuel Tabi',
    email: 'tabi@gbhs-yaounde.cm',
    role: 'teacher',
    avatar: null,
    schoolId: 'SCH001',
    subjects: ['Mathematics', 'Physics'],
    phone: '+237 677 000 003',
  },
  student: {
    id: 'STU001',
    name: 'Fatima Oumarou',
    email: 'fatima@student.edu',
    role: 'student',
    avatar: null,
    schoolId: 'SCH001',
    classId: 'CLS001',
    admissionNo: '2024/SCH/001',
    phone: '+237 677 000 004',
  },
  parent: {
    id: 'PAR001',
    name: 'Ibrahim Oumarou',
    email: 'ibrahim@parent.cm',
    role: 'parent',
    avatar: null,
    children: ['STU001', 'STU002'],
    phone: '+237 677 000 005',
  },
};

export const MOCK_SCHOOLS = [
  {
    id: 'SCH001',
    name: 'Government Bilingual High School Yaoundé',
    short: 'GBHS Yaoundé',
    location: 'Yaoundé, Centre Region',
    type: 'Public',
    admin: 'Marie-Claire Fouda',
    adminEmail: 'admin@gbhs-yaounde.cm',
    students: 1240,
    teachers: 68,
    classes: 24,
    subscription: 'Premium',
    subscriptionExpiry: '2025-08-31',
    status: 'Active',
    phone: '+237 222 000 001',
    founded: 1962,
    logo: null,
  },
  {
    id: 'SCH002',
    name: 'Collège La Retraite Douala',
    short: 'La Retraite',
    location: 'Douala, Littoral Region',
    type: 'Private Catholic',
    admin: 'Père Antoine Mbarga',
    adminEmail: 'admin@laretraite.cm',
    students: 850,
    teachers: 45,
    classes: 18,
    subscription: 'Standard',
    subscriptionExpiry: '2025-06-30',
    status: 'Active',
    phone: '+237 233 000 002',
    founded: 1948,
    logo: null,
  },
  {
    id: 'SCH003',
    name: 'Lycée Classique de Bafoussam',
    short: 'LCB',
    location: 'Bafoussam, West Region',
    type: 'Public',
    admin: 'Dr. Roseline Tankeu',
    adminEmail: 'admin@lcb-bafoussam.cm',
    students: 980,
    teachers: 52,
    classes: 20,
    subscription: 'Premium',
    subscriptionExpiry: '2025-12-31',
    status: 'Active',
    phone: '+237 233 100 003',
    founded: 1970,
    logo: null,
  },
  {
    id: 'SCH004',
    name: 'Sacred Heart College Bamenda',
    short: 'SHC Bamenda',
    location: 'Bamenda, North-West Region',
    type: 'Private Mission',
    admin: 'Brother Francis Nfor',
    adminEmail: 'admin@shc-bamenda.cm',
    students: 620,
    teachers: 34,
    classes: 14,
    subscription: 'Basic',
    subscriptionExpiry: '2025-03-31',
    status: 'Active',
    phone: '+237 233 200 004',
    founded: 1955,
    logo: null,
  },
  {
    id: 'SCH005',
    name: 'International School of Garoua',
    short: 'ISG',
    location: 'Garoua, North Region',
    type: 'International',
    admin: 'Mrs. Aminatou Bello',
    adminEmail: 'admin@isg-garoua.cm',
    students: 320,
    teachers: 28,
    classes: 10,
    subscription: 'Standard',
    subscriptionExpiry: '2025-09-30',
    status: 'Suspended',
    phone: '+237 222 300 005',
    founded: 2005,
    logo: null,
  },
];

export const MOCK_CLASSES = [
  { id: 'CLS001', name: 'Form 5 Science A', level: 'Form 5', section: 'A', stream: 'Science', students: 52, teacher: 'Emmanuel Tabi', room: 'Block A - Room 12' },
  { id: 'CLS002', name: 'Form 5 Science B', level: 'Form 5', section: 'B', stream: 'Science', students: 50, teacher: 'Grace Nkeng', room: 'Block A - Room 13' },
  { id: 'CLS003', name: 'Form 5 Arts A', level: 'Form 5', section: 'A', stream: 'Arts', students: 48, teacher: 'Paul Essomba', room: 'Block B - Room 5' },
  { id: 'CLS004', name: 'Form 4 Science A', level: 'Form 4', section: 'A', stream: 'Science', students: 55, teacher: 'Alice Mbenga', room: 'Block A - Room 10' },
  { id: 'CLS005', name: 'Form 3 General A', level: 'Form 3', section: 'A', stream: 'General', students: 60, teacher: 'Robert Fai', room: 'Block C - Room 1' },
  { id: 'CLS006', name: 'Form 2 A', level: 'Form 2', section: 'A', stream: 'General', students: 65, teacher: 'Esther Ngwa', room: 'Block C - Room 4' },
];

export const MOCK_SUBJECTS = [
  { id: 'SUB001', name: 'Mathematics', code: 'MATH', coefficient: 4, teacher: 'Emmanuel Tabi', classes: ['Form 5 Science A', 'Form 5 Science B'] },
  { id: 'SUB002', name: 'Physics', code: 'PHY', coefficient: 3, teacher: 'Emmanuel Tabi', classes: ['Form 5 Science A'] },
  { id: 'SUB003', name: 'Chemistry', code: 'CHEM', coefficient: 3, teacher: 'Grace Nkeng', classes: ['Form 5 Science A', 'Form 5 Science B'] },
  { id: 'SUB004', name: 'Biology', code: 'BIO', coefficient: 3, teacher: 'Alice Mbenga', classes: ['Form 5 Science A'] },
  { id: 'SUB005', name: 'English Language', code: 'ENG', coefficient: 4, teacher: 'Paul Essomba', classes: ['Form 5 Science A', 'Form 5 Arts A'] },
  { id: 'SUB006', name: 'French Language', code: 'FRE', coefficient: 4, teacher: 'Josephine Biya', classes: ['Form 5 Science A', 'Form 5 Arts A'] },
  { id: 'SUB007', name: 'History', code: 'HIST', coefficient: 2, teacher: 'Robert Fai', classes: ['Form 5 Arts A'] },
  { id: 'SUB008', name: 'Geography', code: 'GEO', coefficient: 2, teacher: 'Esther Ngwa', classes: ['Form 5 Science A', 'Form 5 Arts A'] },
  { id: 'SUB009', name: 'Computer Science', code: 'CS', coefficient: 2, teacher: 'Denis Kamga', classes: ['Form 5 Science A', 'Form 5 Science B'] },
  { id: 'SUB010', name: 'Physical Education', code: 'PE', coefficient: 1, teacher: 'Marc Bello', classes: ['Form 5 Science A'] },
];

export const MOCK_STUDENTS = [
  { id: 'STU001', name: 'Fatima Oumarou', admissionNo: '2024/001', class: 'Form 5 Science A', gender: 'Female', dob: '2007-03-15', parent: 'Ibrahim Oumarou', phone: '+237 677 100 001', status: 'Active', avg: 15.2 },
  { id: 'STU002', name: 'Eric Nguele', admissionNo: '2024/002', class: 'Form 5 Science A', gender: 'Male', dob: '2007-07-22', parent: 'Victor Nguele', phone: '+237 677 100 002', status: 'Active', avg: 13.8 },
  { id: 'STU003', name: 'Amina Bello', admissionNo: '2024/003', class: 'Form 5 Science B', gender: 'Female', dob: '2006-11-30', parent: 'Hassan Bello', phone: '+237 677 100 003', status: 'Active', avg: 16.5 },
  { id: 'STU004', name: 'Jean-Paul Mvondo', admissionNo: '2024/004', class: 'Form 5 Arts A', gender: 'Male', dob: '2007-01-10', parent: 'Pierre Mvondo', phone: '+237 677 100 004', status: 'Active', avg: 12.3 },
  { id: 'STU005', name: 'Cecile Ngassa', admissionNo: '2024/005', class: 'Form 4 Science A', gender: 'Female', dob: '2008-05-18', parent: 'Bernadette Ngassa', phone: '+237 677 100 005', status: 'Active', avg: 14.7 },
  { id: 'STU006', name: 'David Atem', admissionNo: '2024/006', class: 'Form 3 General A', gender: 'Male', dob: '2009-09-05', parent: 'Simon Atem', phone: '+237 677 100 006', status: 'Active', avg: 11.9 },
  { id: 'STU007', name: 'Grace Fon', admissionNo: '2024/007', class: 'Form 2 A', gender: 'Female', dob: '2010-04-23', parent: 'Mary Fon', phone: '+237 677 100 007', status: 'Inactive', avg: 9.5 },
  { id: 'STU008', name: 'Boukar Abba', admissionNo: '2024/008', class: 'Form 5 Science A', gender: 'Male', dob: '2007-12-01', parent: 'Mallam Abba', phone: '+237 677 100 008', status: 'Active', avg: 17.1 },
];

export const MOCK_TEACHERS = [
  { id: 'TCH001', name: 'Emmanuel Tabi', email: 'tabi@school.cm', subject: 'Mathematics / Physics', classes: 4, phone: '+237 677 200 001', status: 'Active', qualification: 'M.Sc. Mathematics', experience: 8 },
  { id: 'TCH002', name: 'Grace Nkeng', email: 'nkeng@school.cm', subject: 'Chemistry', classes: 3, phone: '+237 677 200 002', status: 'Active', qualification: 'B.Sc. Chemistry', experience: 5 },
  { id: 'TCH003', name: 'Paul Essomba', email: 'essomba@school.cm', subject: 'English Language', classes: 5, phone: '+237 677 200 003', status: 'Active', qualification: 'B.A. English', experience: 12 },
  { id: 'TCH004', name: 'Alice Mbenga', email: 'mbenga@school.cm', subject: 'Biology', classes: 3, phone: '+237 677 200 004', status: 'Active', qualification: 'M.Sc. Biology', experience: 7 },
  { id: 'TCH005', name: 'Robert Fai', email: 'fai@school.cm', subject: 'History', classes: 4, phone: '+237 677 200 005', status: 'On Leave', qualification: 'B.A. History', experience: 15 },
  { id: 'TCH006', name: 'Esther Ngwa', email: 'ngwa@school.cm', subject: 'Geography', classes: 3, phone: '+237 677 200 006', status: 'Active', qualification: 'B.Sc. Geography', experience: 6 },
];

export const MOCK_GRADES = [
  { subject: 'Mathematics', coefficient: 4, ca: 16, exam: 14, total: 14.8, grade: 'B', remark: 'Good' },
  { subject: 'Physics', coefficient: 3, ca: 13, exam: 12, total: 12.4, grade: 'C', remark: 'Average' },
  { subject: 'Chemistry', coefficient: 3, ca: 15, exam: 17, total: 16.2, grade: 'A', remark: 'Excellent' },
  { subject: 'Biology', coefficient: 3, ca: 18, exam: 16, total: 16.8, grade: 'A', remark: 'Excellent' },
  { subject: 'English Language', coefficient: 4, ca: 14, exam: 15, total: 14.6, grade: 'B', remark: 'Good' },
  { subject: 'French Language', coefficient: 4, ca: 12, exam: 11, total: 11.4, grade: 'C', remark: 'Average' },
  { subject: 'Geography', coefficient: 2, ca: 16, exam: 14, total: 14.8, grade: 'B', remark: 'Good' },
  { subject: 'Computer Science', coefficient: 2, ca: 19, exam: 18, total: 18.4, grade: 'A+', remark: 'Outstanding' },
  { subject: 'Physical Education', coefficient: 1, ca: 17, exam: 16, total: 16.4, grade: 'A', remark: 'Excellent' },
];

export const MOCK_ATTENDANCE = {
  monthly: [
    { month: 'Sep', present: 22, absent: 0, late: 2 },
    { month: 'Oct', present: 20, absent: 2, late: 1 },
    { month: 'Nov', present: 19, absent: 3, late: 0 },
    { month: 'Dec', present: 15, absent: 1, late: 2 },
    { month: 'Jan', present: 21, absent: 1, late: 1 },
    { month: 'Feb', present: 18, absent: 0, late: 2 },
  ],
  today: [
    { id: 'STU001', name: 'Fatima Oumarou', status: 'present', time: '07:45' },
    { id: 'STU002', name: 'Eric Nguele', status: 'present', time: '07:50' },
    { id: 'STU003', name: 'Amina Bello', status: 'absent', time: null },
    { id: 'STU004', name: 'Jean-Paul Mvondo', status: 'late', time: '08:15' },
    { id: 'STU005', name: 'Cecile Ngassa', status: 'present', time: '07:40' },
    { id: 'STU006', name: 'David Atem', status: 'present', time: '07:55' },
    { id: 'STU007', name: 'Grace Fon', status: 'absent', time: null },
    { id: 'STU008', name: 'Boukar Abba', status: 'present', time: '07:30' },
  ]
};

export const MOCK_FEE_RECORDS = [
  { id: 'FEE001', student: 'Fatima Oumarou', class: 'Form 5 Sci A', totalFee: 85000, paid: 85000, balance: 0, status: 'Paid', lastPayment: '2024-09-05', method: 'MTN Mobile Money' },
  { id: 'FEE002', student: 'Eric Nguele', class: 'Form 5 Sci A', totalFee: 85000, paid: 60000, balance: 25000, status: 'Partial', lastPayment: '2024-11-10', method: 'Orange Money' },
  { id: 'FEE003', student: 'Amina Bello', class: 'Form 5 Sci B', totalFee: 85000, paid: 85000, balance: 0, status: 'Paid', lastPayment: '2024-09-01', method: 'Cash' },
  { id: 'FEE004', student: 'Jean-Paul Mvondo', class: 'Form 5 Arts A', totalFee: 75000, paid: 0, balance: 75000, status: 'Unpaid', lastPayment: null, method: null },
  { id: 'FEE005', student: 'Cecile Ngassa', class: 'Form 4 Sci A', totalFee: 80000, paid: 40000, balance: 40000, status: 'Partial', lastPayment: '2024-10-15', method: 'MTN Mobile Money' },
];

export const MOCK_ANNOUNCEMENTS = [
  { id: 'ANN001', title: 'First Term Examination Timetable Released', content: 'The first term examination timetable has been released. Students and teachers should check their respective schedules. Exams begin on December 4th, 2024.', author: 'School Administration', date: '2024-11-28', target: 'All', priority: 'High', read: false },
  { id: 'ANN002', title: 'Parent-Teacher Meeting - December 15', content: 'We invite all parents to attend the Parent-Teacher Conference on December 15th, 2024, from 9:00 AM to 4:00 PM. This is an opportunity to discuss your child\'s academic progress.', author: 'Principal', date: '2024-11-25', target: 'Parents', priority: 'Medium', read: false },
  { id: 'ANN003', title: 'National Day Celebration Activities', content: 'In celebration of National Day on May 20th, the school will organize various cultural activities. All students are expected to participate in their respective activities.', author: 'Cultural Committee', date: '2024-11-20', target: 'All', priority: 'Low', read: true },
  { id: 'ANN004', title: 'Library New Arrivals - Science Section', content: 'The school library has received new textbooks and reference materials for Science students. These include updated Biology, Chemistry, and Physics textbooks aligned with the GCE curriculum.', author: 'Library', date: '2024-11-18', target: 'Students', priority: 'Low', read: true },
];

export const MOCK_TIMETABLE = {
  Monday: [
    { time: '07:30 - 08:30', subject: 'Mathematics', teacher: 'E. Tabi', room: 'A12' },
    { time: '08:30 - 09:30', subject: 'Physics', teacher: 'E. Tabi', room: 'A12' },
    { time: '09:30 - 10:00', subject: 'BREAK', teacher: '', room: '' },
    { time: '10:00 - 11:00', subject: 'English Language', teacher: 'P. Essomba', room: 'A12' },
    { time: '11:00 - 12:00', subject: 'Chemistry', teacher: 'G. Nkeng', room: 'Lab 1' },
    { time: '12:00 - 13:00', subject: 'LUNCH', teacher: '', room: '' },
    { time: '13:00 - 14:00', subject: 'French Language', teacher: 'J. Biya', room: 'A12' },
    { time: '14:00 - 15:00', subject: 'Geography', teacher: 'E. Ngwa', room: 'A12' },
  ],
  Tuesday: [
    { time: '07:30 - 08:30', subject: 'Biology', teacher: 'A. Mbenga', room: 'Lab 2' },
    { time: '08:30 - 09:30', subject: 'Mathematics', teacher: 'E. Tabi', room: 'A12' },
    { time: '09:30 - 10:00', subject: 'BREAK', teacher: '', room: '' },
    { time: '10:00 - 11:00', subject: 'Computer Science', teacher: 'D. Kamga', room: 'ICT Lab' },
    { time: '11:00 - 12:00', subject: 'French Language', teacher: 'J. Biya', room: 'A12' },
    { time: '12:00 - 13:00', subject: 'LUNCH', teacher: '', room: '' },
    { time: '13:00 - 14:00', subject: 'Physics', teacher: 'E. Tabi', room: 'A12' },
    { time: '14:00 - 15:00', subject: 'Physical Education', teacher: 'M. Bello', room: 'Field' },
  ],
  Wednesday: [
    { time: '07:30 - 08:30', subject: 'Chemistry', teacher: 'G. Nkeng', room: 'Lab 1' },
    { time: '08:30 - 09:30', subject: 'English Language', teacher: 'P. Essomba', room: 'A12' },
    { time: '09:30 - 10:00', subject: 'BREAK', teacher: '', room: '' },
    { time: '10:00 - 11:00', subject: 'Mathematics', teacher: 'E. Tabi', room: 'A12' },
    { time: '11:00 - 12:00', subject: 'Biology', teacher: 'A. Mbenga', room: 'Lab 2' },
    { time: '12:00 - 13:00', subject: 'LUNCH', teacher: '', room: '' },
    { time: '13:00 - 15:00', subject: 'Sports / Club Activities', teacher: 'Various', room: 'Field' },
  ],
  Thursday: [
    { time: '07:30 - 08:30', subject: 'French Language', teacher: 'J. Biya', room: 'A12' },
    { time: '08:30 - 09:30', subject: 'Chemistry', teacher: 'G. Nkeng', room: 'Lab 1' },
    { time: '09:30 - 10:00', subject: 'BREAK', teacher: '', room: '' },
    { time: '10:00 - 11:00', subject: 'Geography', teacher: 'E. Ngwa', room: 'A12' },
    { time: '11:00 - 12:00', subject: 'Mathematics', teacher: 'E. Tabi', room: 'A12' },
    { time: '12:00 - 13:00', subject: 'LUNCH', teacher: '', room: '' },
    { time: '13:00 - 14:00', subject: 'English Language', teacher: 'P. Essomba', room: 'A12' },
    { time: '14:00 - 15:00', subject: 'Computer Science', teacher: 'D. Kamga', room: 'ICT Lab' },
  ],
  Friday: [
    { time: '07:30 - 08:30', subject: 'Biology', teacher: 'A. Mbenga', room: 'Lab 2' },
    { time: '08:30 - 09:30', subject: 'Physics', teacher: 'E. Tabi', room: 'A12' },
    { time: '09:30 - 10:00', subject: 'BREAK', teacher: '', room: '' },
    { time: '10:00 - 11:00', subject: 'French Language', teacher: 'J. Biya', room: 'A12' },
    { time: '11:00 - 12:00', subject: 'English Language', teacher: 'P. Essomba', room: 'A12' },
    { time: '12:00 - 13:00', subject: 'LUNCH', teacher: '', room: '' },
    { time: '13:00 - 14:00', subject: 'Geography', teacher: 'E. Ngwa', room: 'A12' },
    { time: '14:00 - 15:00', subject: 'Physical Education', teacher: 'M. Bello', room: 'Field' },
  ],
};

export const MOCK_ANALYTICS = {
  enrollmentTrend: [
    { year: '2020', students: 900 },
    { year: '2021', students: 980 },
    { year: '2022', students: 1050 },
    { year: '2023', students: 1140 },
    { year: '2024', students: 1240 },
  ],
  attendanceTrend: [
    { month: 'Sep', rate: 96 },
    { month: 'Oct', rate: 93 },
    { month: 'Nov', rate: 91 },
    { month: 'Dec', rate: 89 },
    { month: 'Jan', rate: 94 },
    { month: 'Feb', rate: 95 },
  ],
  performanceBySubject: [
    { subject: 'Maths', avg: 13.2 },
    { subject: 'Physics', avg: 12.8 },
    { subject: 'Chemistry', avg: 14.1 },
    { subject: 'Biology', avg: 15.3 },
    { subject: 'English', avg: 13.7 },
    { subject: 'French', avg: 12.5 },
    { subject: 'Geography', avg: 14.8 },
    { subject: 'CS', avg: 16.2 },
  ],
  feeCollection: [
    { name: 'Paid', value: 68, fill: '#10b981' },
    { name: 'Partial', value: 22, fill: '#f59e0b' },
    { name: 'Unpaid', value: 10, fill: '#ef4444' },
  ],
  genderBreakdown: [
    { name: 'Male', value: 648, fill: '#3b82f6' },
    { name: 'Female', value: 592, fill: '#ec4899' },
  ],
  systemRevenue: [
    { month: 'Sep', revenue: 2500000 },
    { month: 'Oct', revenue: 2800000 },
    { month: 'Nov', revenue: 3100000 },
    { month: 'Dec', revenue: 2900000 },
    { month: 'Jan', revenue: 3400000 },
    { month: 'Feb', revenue: 3700000 },
  ],
  schoolsByRegion: [
    { name: 'Centre', value: 32, fill: '#3b82f6' },
    { name: 'Littoral', value: 28, fill: '#8b5cf6' },
    { name: 'West', value: 18, fill: '#06b6d4' },
    { name: 'NW/SW', value: 14, fill: '#f59e0b' },
    { name: 'Others', value: 8, fill: '#10b981' },
  ],
};

export const MOCK_ASSIGNMENTS = [
  { id: 'ASS001', title: 'Chapter 5 - Quadratic Equations', subject: 'Mathematics', class: 'Form 5 Science A', dueDate: '2024-12-05', submitted: 38, total: 52, status: 'Active' },
  { id: 'ASS002', title: 'Lab Report - Titration Experiment', subject: 'Chemistry', class: 'Form 5 Science A', dueDate: '2024-12-03', submitted: 45, total: 52, status: 'Active' },
  { id: 'ASS003', title: 'Essay - The Industrial Revolution', subject: 'History', class: 'Form 5 Arts A', dueDate: '2024-11-30', submitted: 48, total: 48, status: 'Closed' },
  { id: 'ASS004', title: 'Digestive System Diagram', subject: 'Biology', class: 'Form 5 Science B', dueDate: '2024-12-10', submitted: 12, total: 50, status: 'Active' },
];

export const MOCK_EXAMS = [
  { id: 'EXA001', title: 'First Term Mathematics Exam', subject: 'Mathematics', class: 'Form 5 Science A', date: '2024-12-04', duration: 180, total: 20, status: 'Upcoming' },
  { id: 'EXA002', title: 'First Term Physics Exam', subject: 'Physics', class: 'Form 5 Science A', date: '2024-12-05', duration: 120, total: 20, status: 'Upcoming' },
  { id: 'EXA003', title: 'Mid-Term Chemistry Test', subject: 'Chemistry', class: 'Form 5 Science B', date: '2024-11-15', duration: 90, total: 20, status: 'Completed' },
  { id: 'EXA004', title: 'English Language CA2', subject: 'English', class: 'Form 5 Science A', date: '2024-11-20', duration: 90, total: 20, status: 'Completed' },
];

export const DEMO_CREDENTIALS = [
  { role: 'System Admin', email: 'sysadmin@edumanage.cm', password: 'Admin@123', description: 'Full system control, manage all schools' },
  { role: 'School Admin', email: 'admin@gbhs-yaounde.cm', password: 'School@123', description: 'Manage GBHS Yaoundé school' },
  { role: 'Teacher', email: 'tabi@gbhs-yaounde.cm', password: 'Teacher@123', description: 'Mathematics & Physics teacher' },
  { role: 'Student', email: 'fatima@student.edu', password: 'Student@123', description: 'Form 5 Science A student' },
  { role: 'Parent', email: 'ibrahim@parent.cm', password: 'Parent@123', description: 'Parent with 2 children enrolled' },
];
