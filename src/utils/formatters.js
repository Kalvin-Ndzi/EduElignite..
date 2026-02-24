// ============================================================
// formatters.js - Date, currency, grade formatting utilities
// ============================================================

export const formatDate = (dateString, options = {}) => {
  if (!dateString) return '—';
  const date = new Date(dateString);
  const defaultOptions = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-GB', { ...defaultOptions, ...options });
};

export const formatDateShort = (dateString) => {
  if (!dateString) return '—';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

export const formatTime = (timeString) => {
  if (!timeString) return '—';
  return timeString;
};

export const formatCurrency = (amount, currency = 'XAF') => {
  if (amount === null || amount === undefined) return '—';
  return new Intl.NumberFormat('fr-CM', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatGrade = (score) => {
  if (score === null || score === undefined) return '—';
  return parseFloat(score).toFixed(1);
};

export const formatPercentage = (value, decimals = 1) => {
  if (value === null || value === undefined) return '—';
  return `${parseFloat(value).toFixed(decimals)}%`;
};

export const calculateWeightedAverage = (grades) => {
  if (!grades || grades.length === 0) return 0;
  let totalWeighted = 0;
  let totalCoefficients = 0;
  grades.forEach(g => {
    const total = (g.ca * 0.4) + (g.exam * 0.6);
    totalWeighted += total * (g.coefficient || 1);
    totalCoefficients += (g.coefficient || 1);
  });
  return totalCoefficients > 0 ? (totalWeighted / totalCoefficients).toFixed(2) : 0;
};

export const getAttendanceColor = (rate) => {
  if (rate >= 90) return 'text-emerald-600';
  if (rate >= 75) return 'text-amber-600';
  return 'text-red-600';
};

export const getAttendanceBg = (rate) => {
  if (rate >= 90) return 'bg-emerald-100 text-emerald-700';
  if (rate >= 75) return 'bg-amber-100 text-amber-700';
  return 'bg-red-100 text-red-700';
};

export const truncate = (str, length = 40) => {
  if (!str) return '';
  return str.length > length ? `${str.substring(0, length)}...` : str;
};

export const getInitials = (name) => {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
};

export const relativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return formatDate(dateString);
};
