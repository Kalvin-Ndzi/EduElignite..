import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useNotification } from '../../hooks/useNotification';
import FormInput from '../../components/common/FormInput';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ResetPassword = () => {
  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const { success, error } = useNotification();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { error('Passwords do not match'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    success('Password reset successfully!');
    navigate('/login');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900 font-display">Reset Password</h1>
          <p className="text-slate-500 text-sm mt-1">Enter your new password below</p>
        </div>
        <form onSubmit={handleSubmit}>
          <FormInput label="New Password" name="password" type="password" placeholder="Min. 8 characters"
            value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required />
          <FormInput label="Confirm New Password" name="confirmPassword" type="password" placeholder="Repeat password"
            value={form.confirmPassword} onChange={e => setForm(f => ({ ...f, confirmPassword: e.target.value }))} required />
          <button type="submit" disabled={!form.password || !form.confirmPassword || loading}
            className="btn-primary w-full py-3 mt-2 flex items-center justify-center gap-2 disabled:opacity-50">
            {loading ? <><LoadingSpinner size="sm" /> Resetting...</> : 'Reset Password'}
          </button>
          <p className="text-center mt-4 text-sm text-slate-500">
            <Link to="/login" className="text-primary-600 font-medium hover:underline">← Back to Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
