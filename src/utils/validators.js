// ============================================================
// validators.js - Yup validation schemas for all forms
// ============================================================
import * as Yup from 'yup';

export const loginSchema = Yup.object({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  role: Yup.string()
    .required('Please select your role'),
});

export const signupSchema = Yup.object({
  firstName: Yup.string().min(2, 'Too short').required('First name is required'),
  lastName: Yup.string().min(2, 'Too short').required('Last name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string().matches(/^\+?[0-9\s-]{9,15}$/, 'Invalid phone number').required('Phone is required'),
  password: Yup.string()
    .min(8, 'At least 8 characters')
    .matches(/[A-Z]/, 'Must contain an uppercase letter')
    .matches(/[0-9]/, 'Must contain a number')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
  terms: Yup.boolean()
    .oneOf([true], 'You must accept the terms and conditions'),
});

export const forgotPasswordSchema = Yup.object({
  email: Yup.string().email('Invalid email').required('Email is required'),
});

export const resetPasswordSchema = Yup.object({
  password: Yup.string()
    .min(8, 'At least 8 characters')
    .matches(/[A-Z]/, 'Must contain uppercase letter')
    .matches(/[0-9]/, 'Must contain a number')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});

export const studentSchema = Yup.object({
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  dateOfBirth: Yup.date().required('Date of birth is required'),
  gender: Yup.string().oneOf(['Male', 'Female']).required('Gender is required'),
  classId: Yup.string().required('Class is required'),
  parentPhone: Yup.string().matches(/^\+?[0-9\s-]{9,15}$/, 'Invalid phone').required('Parent phone is required'),
});

export const teacherSchema = Yup.object({
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string().matches(/^\+?[0-9\s-]{9,15}$/, 'Invalid phone').required('Phone is required'),
  subjects: Yup.array().min(1, 'At least one subject is required'),
  qualification: Yup.string().required('Qualification is required'),
});

export const gradeSchema = Yup.object({
  caScore: Yup.number()
    .min(0, 'Min is 0').max(20, 'Max is 20')
    .required('CA score is required'),
  examScore: Yup.number()
    .min(0, 'Min is 0').max(20, 'Max is 20')
    .required('Exam score is required'),
});

export const announcementSchema = Yup.object({
  title: Yup.string().min(5, 'Too short').max(100, 'Too long').required('Title is required'),
  content: Yup.string().min(20, 'Content too short').required('Content is required'),
  target: Yup.string().required('Target audience is required'),
  priority: Yup.string().required('Priority is required'),
});

export const feeSchema = Yup.object({
  studentId: Yup.string().required('Student is required'),
  amount: Yup.number().min(1000, 'Minimum 1,000 XAF').required('Amount is required'),
  method: Yup.string().required('Payment method is required'),
  reference: Yup.string(),
});
