import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import { useAuth } from '../../hooks/useAuth';
import { useNotification } from '../../hooks/useNotification';
import { loginSchema } from '../../utils/validators';
import { DEMO_CREDENTIALS } from '../../utils/mockData';
import FormInput from '../../components/common/FormInput';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const Login = () => {
  const { login } = useAuth();
  const { success, error } = useNotification();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState(null);

  const formik = useFormik({
    initialValues: { email: '', password: '', role: '', rememberMe: false },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      const result = await login(values.email, values.password, values.role);
      if (result.success) {
        success('Welcome back! Redirecting...');
        navigate(result.redirectTo);
      } else {
        error(result.error || 'Login failed. Please try again.');
      }
    },
  });

  const fillDemo = (demo) => {
    setSelectedDemo(demo.role);
    formik.setValues({
      email: demo.email,
      password: demo.password,
      role: demo.role,
      rememberMe: false,
    });
  };

  const roleColors = {
    'System Admin': 'border-purple-300 bg-purple-50 text-purple-700',
    'School Admin': 'border-blue-300 bg-blue-50 text-blue-700',
    'Teacher':      'border-emerald-300 bg-emerald-50 text-emerald-700',
    'Student':      'border-amber-300 bg-amber-50 text-amber-700',
    'Parent':       'border-pink-300 bg-pink-50 text-pink-700',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-950 to-slate-900 flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-primary-400 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-400 rounded-full blur-3xl" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center border border-white/20">
            <span className="text-white text-lg font-bold">E</span>
          </div>
          <div>
            <span className="text-white text-xl font-bold font-display">EduManage Pro</span>
            <p className="text-blue-300 text-xs">School Management System</p>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative">
          <h1 className="text-5xl font-bold text-white font-display leading-tight mb-6">
            Empowering<br />
            <span className="text-primary-300">Education</span><br />
            in Cameroon
          </h1>
          <p className="text-blue-200 text-lg leading-relaxed mb-8">
            A complete school management platform supporting English & French education systems with tools for every stakeholder.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '🏫', label: '100+ Schools', sub: 'Across all regions' },
              { icon: '👨‍🎓', label: '50K+ Students', sub: 'Actively enrolled' },
              { icon: '📊', label: 'Real-time Analytics', sub: 'Data-driven decisions' },
              { icon: '📱', label: 'Mobile Ready', sub: 'Works on any device' },
            ].map(f => (
              <div key={f.label} className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10">
                <span className="text-2xl">{f.icon}</span>
                <p className="text-white font-semibold text-sm mt-1">{f.label}</p>
                <p className="text-blue-300 text-xs">{f.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-blue-400 text-sm">© 2024 EduManage Pro. All rights reserved.</p>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-white lg:rounded-l-3xl">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">E</span>
            </div>
            <span className="text-xl font-bold text-slate-900 font-display">EduManage Pro</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 font-display">Welcome back</h2>
            <p className="text-slate-500 mt-1">Sign in to your account to continue</p>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-1">
            {/* Role Selection */}
            <div className="mb-4">
              <label className="label">Sign in as <span className="text-red-500">*</span></label>
              <select
                name="role" value={formik.values.role}
                onChange={formik.handleChange} onBlur={formik.handleBlur}
                className={`input-field ${formik.errors.role && formik.touched.role ? 'error' : ''}`}>
                <option value="">Select your role...</option>
                <option value="System Admin">System Admin</option>
                <option value="School Admin">School Admin</option>
                <option value="Teacher">Teacher</option>
                <option value="Student">Student</option>
                <option value="Parent">Parent</option>
              </select>
              {formik.errors.role && formik.touched.role && (
                <p className="mt-1 text-xs text-red-600">{formik.errors.role}</p>
              )}
            </div>

            <FormInput
              label="Email Address" name="email" type="email"
              placeholder="your@email.com"
              value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}
              error={formik.errors.email} touched={formik.touched.email} required
              icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
            />

            <div className="mb-4 relative">
              <label className="label">Password <span className="text-red-500">*</span></label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password" placeholder="Enter your password"
                  value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}
                  className={`input-field pl-10 pr-10 ${formik.errors.password && formik.touched.password ? 'error' : ''}`}
                />
                <button type="button" onClick={() => setShowPassword(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {showPassword
                      ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      : <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></>
                    }
                  </svg>
                </button>
              </div>
              {formik.errors.password && formik.touched.password && (
                <p className="mt-1 text-xs text-red-600">{formik.errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="rememberMe" checked={formik.values.rememberMe}
                  onChange={formik.handleChange}
                  className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                <span className="text-sm text-slate-600">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                Forgot password?
              </Link>
            </div>

            <button type="submit" disabled={formik.isSubmitting}
              className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2">
              {formik.isSubmitting ? (
                <><LoadingSpinner size="sm" /> Signing in...</>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary-600 hover:text-primary-700 font-semibold">Sign up</Link>
          </p>

          {/* Demo Credentials */}
          <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-700 mb-3 flex items-center gap-1.5">
              <span>🔑</span> Demo Credentials — Click to auto-fill
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {DEMO_CREDENTIALS.map(d => (
                <button key={d.role} onClick={() => fillDemo(d)}
                  className={`text-left px-3 py-2 rounded-xl border text-xs transition-all duration-150 ${selectedDemo === d.role ? roleColors[d.role] : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'}`}>
                  <span className="font-bold">{d.role}:</span>{' '}
                  <span className="opacity-75">{d.description}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
