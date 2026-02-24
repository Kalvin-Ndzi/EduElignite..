import React from 'react';

const FormInput = ({
  label, name, type = 'text', placeholder, value, onChange, onBlur,
  error, touched, required, disabled, hint, icon, children, className = ''
}) => {
  const hasError = error && touched;
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label htmlFor={name} className="label">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}
        {type === 'select' ? (
          <select
            id={name} name={name} value={value} onChange={onChange} onBlur={onBlur}
            disabled={disabled}
            className={`input-field ${icon ? 'pl-10' : ''} ${hasError ? 'error' : ''} ${disabled ? 'bg-slate-50 cursor-not-allowed' : ''}`}
          >
            {children}
          </select>
        ) : type === 'textarea' ? (
          <textarea
            id={name} name={name} value={value} onChange={onChange} onBlur={onBlur}
            placeholder={placeholder} disabled={disabled} rows={4}
            className={`input-field resize-none ${hasError ? 'error' : ''} ${disabled ? 'bg-slate-50 cursor-not-allowed' : ''}`}
          />
        ) : (
          <input
            id={name} name={name} type={type} value={value} onChange={onChange}
            onBlur={onBlur} placeholder={placeholder} disabled={disabled}
            className={`input-field ${icon ? 'pl-10' : ''} ${hasError ? 'error' : ''} ${disabled ? 'bg-slate-50 cursor-not-allowed' : ''}`}
          />
        )}
      </div>
      {hasError && <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
        </svg>
        {error}
      </p>}
      {hint && !hasError && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
};

export default FormInput;
