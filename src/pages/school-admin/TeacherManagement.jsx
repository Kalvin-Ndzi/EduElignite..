import React, { useState } from 'react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import { MOCK_TEACHERS } from '../../utils/mockData';
import { useNotification } from '../../hooks/useNotification';

const TeacherManagement = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const { success } = useNotification();

  const columns = [
    { key: 'name', label: 'Teacher', render: (v, r) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-emerald-100 text-emerald-700 rounded-xl text-xs font-bold flex items-center justify-center flex-shrink-0">
          {v.split(' ').map(n=>n[0]).join('').substring(0,2)}
        </div>
        <div><p className="font-semibold text-sm text-slate-900">{v}</p><p className="text-xs text-slate-400">{r.email}</p></div>
      </div>
    )},
    { key: 'subject', label: 'Subject(s)' },
    { key: 'classes', label: 'Classes', render: v => `${v} classes` },
    { key: 'qualification', label: 'Qualification' },
    { key: 'experience', label: 'Experience', render: v => `${v} yrs` },
    { key: 'phone', label: 'Phone' },
    { key: 'status', label: 'Status', render: v => <span className={v === 'Active' ? 'badge-success' : 'badge-warning'}>{v}</span> },
    { key: 'id', label: 'Actions', sortable: false, render: (_, r) => (
      <div className="flex gap-2">
        <button onClick={() => { setSelected(r); setModalOpen(true); }} className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-lg font-medium hover:bg-primary-100">View</button>
        <button className="text-xs bg-slate-50 text-slate-700 px-2 py-1 rounded-lg font-medium hover:bg-slate-100">Edit</button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="page-title">Teacher Management</h1><p className="text-slate-500 text-sm">Manage all teachers and their assignments</p></div>
        <button onClick={() => { setSelected(null); setModalOpen(true); }} className="btn-primary text-sm">+ Add Teacher</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Teachers', value: MOCK_TEACHERS.length, color: 'bg-blue-50 border-blue-100' },
          { label: 'Active', value: MOCK_TEACHERS.filter(t => t.status === 'Active').length, color: 'bg-emerald-50 border-emerald-100' },
          { label: 'On Leave', value: MOCK_TEACHERS.filter(t => t.status === 'On Leave').length, color: 'bg-amber-50 border-amber-100' },
          { label: 'Avg Experience', value: `${Math.round(MOCK_TEACHERS.reduce((a, t) => a + t.experience, 0) / MOCK_TEACHERS.length)} yrs`, color: 'bg-purple-50 border-purple-100' },
        ].map(c => (
          <div key={c.label} className={`card p-4 border ${c.color}`}>
            <p className="text-2xl font-bold text-slate-900">{c.value}</p>
            <p className="text-sm text-slate-500 mt-0.5">{c.label}</p>
          </div>
        ))}
      </div>

      <DataTable title="All Teachers" columns={columns} data={MOCK_TEACHERS} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}
        title={selected ? selected.name : 'Add New Teacher'} size="lg"
        footer={<><button onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
          <button onClick={() => { success(selected ? 'Teacher updated!' : 'Teacher added!'); setModalOpen(false); }} className="btn-primary">
            {selected ? 'Update' : 'Add Teacher'}
          </button></>}>
        {selected ? (
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Full Name', value: selected.name },
              { label: 'Email', value: selected.email },
              { label: 'Phone', value: selected.phone },
              { label: 'Subject(s)', value: selected.subject },
              { label: 'Qualification', value: selected.qualification },
              { label: 'Experience', value: `${selected.experience} years` },
              { label: 'Classes', value: `${selected.classes} assigned` },
              { label: 'Status', value: selected.status },
            ].map(i => (
              <div key={i.label} className="bg-slate-50 rounded-xl p-3">
                <p className="text-xs text-slate-500">{i.label}</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">{i.value}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            <div className="grid grid-cols-2 gap-4">
              <FormInput label="First Name" name="firstName" placeholder="Emmanuel" required />
              <FormInput label="Last Name" name="lastName" placeholder="Tabi" required />
            </div>
            <FormInput label="Email" name="email" type="email" placeholder="teacher@school.cm" required />
            <FormInput label="Phone" name="phone" placeholder="+237 6XX XXX XXX" required />
            <FormInput label="Qualification" name="qualification" placeholder="M.Sc. Mathematics" required />
            <div className="mb-4">
              <label className="label">Subject(s) <span className="text-red-500">*</span></label>
              <select className="input-field"><option>Select subject...</option><option>Mathematics</option><option>Physics</option><option>Chemistry</option><option>English Language</option><option>French Language</option><option>Biology</option></select>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TeacherManagement;
