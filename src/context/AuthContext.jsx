// ============================================================
// AuthContext.jsx - Authentication state management
// Ready for Redux migration - just move state to Redux store
// ============================================================
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { ROLES, DEFAULT_ROUTES } from '../utils/constants';
import { MOCK_USERS, DEMO_CREDENTIALS } from '../utils/mockData';

const AuthContext = createContext(null);

// ----------------------------------------------------------------
// Mock authentication - Replace with real API calls
// ----------------------------------------------------------------
const mockLogin = async (email, password, role) => {
  await new Promise(r => setTimeout(r, 800)); // Simulate network delay

  const demo = DEMO_CREDENTIALS.find(d => d.email === email && d.password === password);
  if (!demo) throw new Error('Invalid email or password');

  const roleMap = {
    'System Admin': ROLES.SYSTEM_ADMIN,
    'School Admin': ROLES.SCHOOL_ADMIN,
    'Teacher':      ROLES.TEACHER,
    'Student':      ROLES.STUDENT,
    'Parent':       ROLES.PARENT,
  };

  const userRole = roleMap[demo.role];
  const userKey = Object.keys(MOCK_USERS).find(k => MOCK_USERS[k].role === userRole);
  const userData = MOCK_USERS[userKey];

  return {
    user: { ...userData, role: userRole },
    accessToken:  'mock_access_token_' + Date.now(),
    refreshToken: 'mock_refresh_token_' + Date.now(),
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Restore session from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('accessToken');
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      } catch {
        localStorage.removeItem('user');
        localStorage.removeItem('accessToken');
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password, role) => {
    setLoading(true);
    try {
      // ---- REPLACE with real API call ----
      // const response = await api.post(ENDPOINTS.AUTH.LOGIN, { email, password, role });
      const response = await mockLogin(email, password, role);
      // ------------------------------------

      const { user: userData, accessToken, refreshToken } = response;

      localStorage.setItem('accessToken',  accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('user',         JSON.stringify(userData));
      if (userData.schoolId) {
        localStorage.setItem('schoolId', userData.schoolId);
      }

      setUser(userData);
      setIsAuthenticated(true);
      return { success: true, redirectTo: DEFAULT_ROUTES[userData.role] };
    } catch (err) {
      return { success: false, error: err.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    localStorage.removeItem('schoolId');
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  const updateUser = useCallback((updates) => {
    setUser(prev => {
      const updated = { ...prev, ...updates };
      localStorage.setItem('user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const hasRole = useCallback((roles) => {
    if (!user) return false;
    const roleList = Array.isArray(roles) ? roles : [roles];
    return roleList.includes(user.role);
  }, [user]);

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    updateUser,
    hasRole,
    isSystemAdmin: user?.role === ROLES.SYSTEM_ADMIN,
    isSchoolAdmin: user?.role === ROLES.SCHOOL_ADMIN,
    isTeacher:     user?.role === ROLES.TEACHER,
    isStudent:     user?.role === ROLES.STUDENT,
    isParent:      user?.role === ROLES.PARENT,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuthContext must be used within AuthProvider');
  return context;
};

export default AuthContext;
