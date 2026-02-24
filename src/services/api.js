// ============================================================
// api.js - Axios instance with interceptors (READY FOR BACKEND)
// Uncomment and configure baseURL when backend is available
// ============================================================

import axios from 'axios';

// ----------------------------------------------------------------
// Axios instance configuration
// Set REACT_APP_API_URL in .env file before backend integration
// ----------------------------------------------------------------
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    // 'Accept-Language': 'en', // For bilingual support
  },
});

// ----------------------------------------------------------------
// Request Interceptor - Attach Authorization token
// ----------------------------------------------------------------
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Add school ID header for multi-tenant requests
    const schoolId = localStorage.getItem('schoolId');
    if (schoolId) {
      config.headers['X-School-ID'] = schoolId;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ----------------------------------------------------------------
// Response Interceptor - Handle token refresh & errors
// ----------------------------------------------------------------
api.interceptors.response.use(
  (response) => {
    return response.data; // Return data directly for cleaner usage
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 - Token expired, attempt refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await axios.post(
            `${process.env.REACT_APP_API_URL}/auth/refresh`,
            { refreshToken }
          );
          const { accessToken } = response.data;
          localStorage.setItem('accessToken', accessToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed - clear tokens and redirect to login
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }

    // Handle other errors
    const errorMessage = error.response?.data?.message || 'An unexpected error occurred';
    return Promise.reject({ message: errorMessage, status: error.response?.status, data: error.response?.data });
  }
);

export default api;

// ----------------------------------------------------------------
// NOTE: Mock API simulation for development (remove when using real API)
// ----------------------------------------------------------------
export const simulateApiCall = (data, delay = 600) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true, data }), delay);
  });
};

export const simulateApiError = (message, delay = 600) => {
  return new Promise((_, reject) => {
    setTimeout(() => reject({ message }), delay);
  });
};
