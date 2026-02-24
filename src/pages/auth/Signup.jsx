import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useNotification } from '../../hooks/useNotification';
import FormInput from '../../components/common/FormInput';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const STEPS = ['Account Type', 'Personal Info', 'Institution', 'Verification'];

const getPasswordStrength = (password) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
};

const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const strengthColors = ['', 'bg-red-500', 'bg-amber-500', 'bg-blue-500', 'bg-emerald-500'];

const Signup = () => {
  const navigate = useNavigate();
  const { success, error } = useNotification();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    role: '', firstName: '', lastName: '', email: '', phone: '',
    password: '', confirmPassword: '', schoolName: '', schoolCode: '',
    region: '', terms: false,
  });

  const roles = [
    { id: 'School Admin', icon: '🏫', desc: 'Manage your school, teachers, and students' },
    { id: 'Teacher', icon: '👨‍🏫', desc: 'Manage classes, grades, and assignments' },
    { id: 'Student', icon: '👨‍🎓', desc: 'Track your grades and academic progress' },
    { id: 'Parent', icon: '👪', desc: "Monitor your child's academic performance" },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(s => s - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    success('Account created! Please check your email for verification.');
    navigate('/login');
    setLoading(false);
  };

  const strength = getPasswordStrength(form.password);
  const regions = ['Centre', 'Littoral', 'West', 'North-West', 'South-West', 'South', 'East', 'North', 'Adamawa', 'Far North'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 p-8 text-white">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="font-bold text-sm">E</span>
            </div>
            <span className="font-bold font-display">EduManage Pro</span>
          </div>
          <h1 className="text-2xl font-bold font-display mb-1">Create your account</h1>
          <p className="text-blue-200 text-sm">Join the school management platform</p>

          {/* Steps */}
          <div className="flex items-center gap-2 mt-6">
            {STEPS.map((s, i) => (
              <React.Fragment key={s}>
                <div className={`flex items-center gap-1.5 ${i <= step ? 'text-white' : 'text-white/40'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2
                    ${i < step ? 'bg-white text-primary-700 border-white'
                    : i === step ? 'bg-primary-500 border-white text-white'
                    : 'border-white/30 text-white/50'}`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className="text-xs hidden sm:block font-medium">{s}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 ${i < step ? 'bg-white' : 'bg-white/20'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Step 0: Account Type */}
          {step === 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4">What is your role?</h2>
              <div className="grid grid-cols-1 gap-3">
                {roles.map(r => (
                  <button key={r.id} onClick={() => { setForm(f => ({ ...f, role: r.id })); }}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200
                      ${form.role === r.id ? 'border-primary-500 bg-primary-50' : 'border-slate-100 hover:border-slate-300'}`}>
                    <span className="text-3xl">{r.icon}</span>
                    <div>
                      <p className="font-semibold text-slate-900">{r.id}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
                    </div>
                    {form.role === r.id && (
                      <div className="ml-auto w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Personal Info */}
          {step === 1 && (
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4">Personal Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <FormInput label="First Name" name="firstName" placeholder="Jean" value={form.firstName} onChange={handleChange} required />
                <FormInput label="Last Name" name="lastName" placeholder="Mbarga" value={form.lastName} onChange={handleChange} required />
              </div>
              <FormInput label="Email Address" name="email" type="email" placeholder="jean@example.com" value={form.email} onChange={handleChange} required />
              <FormInput label="Phone Number" name="phone" type="tel" placeholder="+237 6XX XXX XXX" value={form.phone} onChange={handleChange} required />

              <div className="mb-4">
                <label className="label">Password <span className="text-red-500">*</span></label>
                <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Min. 8 characters" className="input-field" />
                {form.password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${i <= strength ? strengthColors[strength] : 'bg-slate-100'}`} />
                      ))}
                    </div>
                    <p className={`text-xs font-medium ${['', 'text-red-600', 'text-amber-600', 'text-blue-600', 'text-emerald-600'][strength]}`}>
                      {strengthLabels[strength]} password
                    </p>
                  </div>
                )}
              </div>
              <FormInput label="Confirm Password" name="confirmPassword" type="password" placeholder="Repeat password" value={form.confirmPassword} onChange={handleChange} required />
            </div>
          )}

          {/* Step 2: Institution */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                {form.role === 'School Admin' ? 'School Details' : 'Institutional Affiliation'}
              </h2>
              {form.role === 'School Admin' ? (
                <>
                  <FormInput label="School Name" name="schoolName" placeholder="Government Bilingual High School..." value={form.schoolName} onChange={handleChange} required />
                  <div className="mb-4">
                    <label className="label">Region <span className="text-red-500">*</span></label>
                    <select name="region" value={form.region} onChange={handleChange} className="input-field">
                      <option value="">Select region...</option>
                      {regions.map(r => <option key={r} value={r}>{r} Region</option>)}
                    </select>
                  </div>
                  <FormInput label="School Type" name="schoolType" value={form.schoolType || ''} onChange={handleChange}>
                    <option value="">Select type...</option>
                    {['Public', 'Private', 'Mission / Catholic', 'International'].map(t => <option key={t}>{t}</option>)}
                  </FormInput>
                </>
              ) : (
                <FormInput label="School Access Code" name="schoolCode" placeholder="Enter the code provided by your school admin" value={form.schoolCode} onChange={handleChange} required
                  hint="Your school administrator will provide this code for you to join their school." />
              )}
            </div>
          )}

          {/* Step 3: Verification */}
          {step === 3 && (
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">Almost there!</h2>
              <p className="text-slate-500 text-sm mb-6">Review your information and agree to our terms.</p>
              <div className="bg-slate-50 rounded-2xl p-5 space-y-3 mb-6">
                {[
                  { label: 'Role', value: form.role },
                  { label: 'Name', value: `${form.firstName} ${form.lastName}` },
                  { label: 'Email', value: form.email },
                  { label: 'Phone', value: form.phone },
                  form.schoolName ? { label: 'School', value: form.schoolName } : null,
                ].filter(Boolean).map(item => (
                  <div key={item.label} className="flex justify-between text-sm">
                    <span className="text-slate-500 font-medium">{item.label}</span>
                    <span className="text-slate-800 font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange}
                  className="w-4 h-4 mt-0.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                <span className="text-sm text-slate-600">
                  I agree to the <button className="text-primary-600 font-semibold hover:underline">Terms of Service</button> and{' '}
                  <button className="text-primary-600 font-semibold hover:underline">Privacy Policy</button>
                </span>
              </label>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <button onClick={handleBack} className="btn-secondary flex-1">← Back</button>
            )}
            {step < STEPS.length - 1 ? (
              <button onClick={handleNext} disabled={step === 0 && !form.role}
                className="btn-primary flex-1 disabled:opacity-50">
                Continue →
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={!form.terms || loading}
                className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50">
                {loading ? <><LoadingSpinner size="sm" /> Creating account...</> : '🎉 Create Account'}
              </button>
            )}
          </div>

          <p className="text-center mt-4 text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
