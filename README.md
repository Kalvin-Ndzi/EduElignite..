# 🎓 EduManage Pro — School Management System

A complete, production-ready React.js frontend for a multi-school management system, supporting 5 user roles with role-based dashboards, bilingual support, and full API readiness.

---

## 🚀 Quick Start (Windows)

### Prerequisites
- **Node.js** v16+ → Download from https://nodejs.org
- **npm** v8+ (comes with Node.js)
- A modern browser (Chrome, Firefox, Edge)

### Steps

```cmd
:: 1. Extract the zip file to your desired folder
:: 2. Open Command Prompt (cmd) in the extracted folder

:: 3. Install dependencies (requires internet connection)
npm install

:: 4. Copy environment file
copy .env.example .env

:: 5. Start the development server
npm start
```

The app will open automatically at **http://localhost:3000**

---

## 🔑 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| System Admin | sysadmin@edumanage.cm | Admin@123 |
| School Admin | admin@gbhs-yaounde.cm | School@123 |
| Teacher | tabi@gbhs-yaounde.cm | Teacher@123 |
| Student | fatima@student.edu | Student@123 |
| Parent | ibrahim@parent.cm | Parent@123 |

> Click the colored role buttons on the login page to auto-fill credentials!

---

## 📁 Project Structure

```
src/
├── assets/                   # Images, icons, fonts
├── components/
│   ├── common/               # Reusable UI components
│   │   ├── Layout.jsx        # Main layout (sidebar + header)
│   │   ├── Sidebar.jsx       # Role-based navigation sidebar
│   │   ├── Header.jsx        # Top header with notifications
│   │   ├── ProtectedRoute.jsx # Role-based route protection
│   │   ├── DataTable.jsx     # Sortable/paginated data table
│   │   ├── StatCard.jsx      # Dashboard metric cards
│   │   ├── ChartCard.jsx     # Chart wrapper component
│   │   ├── Modal.jsx         # Reusable modal dialog
│   │   ├── FormInput.jsx     # Form input with validation
│   │   ├── FileUpload.jsx    # Drag-and-drop file upload
│   │   ├── NotificationBell.jsx # Notification dropdown
│   │   └── LoadingSpinner.jsx   # Loading indicator
│   └── role-specific/        # Role-specific components
├── pages/
│   ├── auth/                 # Login, Signup, ForgotPassword, ResetPassword
│   ├── system-admin/         # System-level management
│   ├── school-admin/         # School-level management
│   ├── teacher/              # Teacher tools
│   ├── student/              # Student portal
│   └── parent/               # Parent monitoring
├── context/
│   ├── AuthContext.jsx       # Authentication state (Redux-ready)
│   └── ThemeContext.jsx      # Dark mode + language toggle
├── hooks/
│   ├── useAuth.js            # Auth hook
│   ├── useRole.js            # Role-based permissions
│   └── useNotification.js    # Toast notifications
├── utils/
│   ├── constants.js          # Roles, routes, grade scales
│   ├── validators.js         # Yup validation schemas
│   ├── formatters.js         # Date, currency, grade formatting
│   └── mockData.js           # Comprehensive mock data
├── services/
│   ├── api.js               # Axios instance with interceptors
│   └── endpoints.js         # API endpoint definitions
└── styles/
    └── globals.css          # Tailwind + custom styles
```

---

## 👥 User Roles & Features

### 🌐 System Admin
- Multi-school oversight dashboard
- Schools CRUD with status management
- System-wide analytics (revenue, enrollment, regions)
- Admin user management with invitation system
- Subscription plan management

### 🏫 School Admin
- Complete school dashboard with KPI cards
- Teacher, Student, Parent management
- Class and subject configuration
- Timetable management
- Exam and grade oversight
- Fee management with Mobile Money support
- Library management
- Announcements system
- Comprehensive reports

### 👨‍🏫 Teacher
- Personal dashboard with today's schedule
- Physical + virtual class attendance
- Grade entry (0-20 scale, CA 40% + Exam 60%)
- Assignment management
- Online exam creation
- Material uploads
- Student communication

### 👨‍🎓 Student
- Academic dashboard with radar chart
- Weighted average calculation with coefficients
- Timetable (week/day view)
- Grade history and trends
- Assignment submission
- Online exams
- Virtual class access
- Library resources

### 👪 Parent
- Multi-child monitoring with child selector
- Academic progress with grade history charts
- Attendance monitoring
- Fee payment status with Mobile Money integration
- Teacher communication
- School announcements

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React.js | 18.x | UI framework |
| React Router | v6 | Client-side routing |
| Tailwind CSS | 3.x | Styling |
| Recharts | 2.x | Data visualization |
| Formik + Yup | Latest | Form handling & validation |
| React Hook Form | 7.x | Complex forms |
| Axios | 1.x | HTTP client (configured, ready) |
| React Hot Toast | 2.x | Notifications |
| Context API | Built-in | State management (Redux-ready) |

---

## 🔌 Backend Integration Guide

### 1. Update Environment Variables
```env
REACT_APP_API_URL=https://your-backend-api.com/api/v1
```

### 2. Replace Mock Auth in `src/context/AuthContext.jsx`
```javascript
// Find the login function and replace mock with:
const response = await api.post(ENDPOINTS.AUTH.LOGIN, { email, password, role });
```

### 3. Replace Mock Data Calls
Each page has clear comments like:
```javascript
// ---- REPLACE with real API call ----
// const data = await api.get(ENDPOINTS.SCHOOL.STUDENTS);
// ---- END REPLACE ----
```

### 4. Enable Axios Interceptors
The `src/services/api.js` file is fully configured with:
- Token attachment
- Automatic token refresh on 401
- Error handling
- Multi-tenant school ID headers

---

## 🎨 Design System

### Color Palette
- **Primary**: Blue `#2563eb` (professional, trustworthy)
- **Success**: Emerald `#10b981`
- **Warning**: Amber `#f59e0b`
- **Danger**: Red `#ef4444`
- **Neutral**: Slate scale

### Typography
- **Display font**: Sora (headings, titles)
- **Body font**: Plus Jakarta Sans (text, UI)
- **Mono font**: JetBrains Mono (code, times)

### Grading Scale (Cameroon System)
| Score | Grade | Remark |
|-------|-------|--------|
| 18-20 | A+ | Outstanding |
| 16-17.9 | A | Excellent |
| 14-15.9 | B | Good |
| 12-13.9 | C | Average |
| 10-11.9 | D | Below Average |
| 0-9.9 | F | Fail |

---

## 📦 Build for Production

```cmd
npm run build
```

The optimized build will be in the `build/` folder.
You can serve it with any static file server.

---

## 🌍 Multi-Language Support

The app is structured for English/French bilingual support:
- Language toggle in the header (🇬🇧/🇫🇷)
- Language state managed in `ThemeContext`
- Ready for i18n integration (react-i18next)

---

## 📱 PWA Support

The app is PWA-ready:
- Responsive design (mobile-first)
- Service worker structure in place
- Offline support structure (activate in `index.js`)

---

## 🔧 Troubleshooting

**Q: `npm install` fails with network errors**
- Check your internet connection
- Try: `npm install --legacy-peer-deps`

**Q: App shows blank page**
- Make sure you ran `npm install` first
- Check browser console for errors
- Ensure you're using Node.js 16+

**Q: Login doesn't work**
- Use the exact credentials from the table above
- Make sure you selected the correct role

**Q: Tailwind styles not loading**
- Run `npm install` again
- Check that `tailwind.config.js` and `postcss.config.js` exist

---

## 📞 Support

For questions about the codebase:
- Review comments in source files
- Check `src/services/api.js` for backend integration
- See `src/utils/mockData.js` for data structures

---

*Built with ❤️ for Cameroonian schools — EduManage Pro v1.0*
