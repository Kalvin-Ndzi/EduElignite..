import React, { useState } from 'react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import { MOCK_STUDENTS } from '../../utils/mockData';
import { useNotification } from '../../hooks/useNotification';
import { formatDate } from '../../utils/formatters';

const StudentManagement = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const { success } = useNotification();

  const columns = [
    { key: 'name', label: 'Student', render: (v, r) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-xl text-xs font-bold flex items-center justify-center flex-shrink-0">
          {v.split(' ').map(n=>n[0]).join('').substring(0,2)}
        </div>
        <div><p className="font-semibold text-sm text-slate-900">{v}</p><p className="text-xs text-slate-400">{r.admissionNo}</p></div>
      </div>
    )},
    { key: 'class', label: 'Class' },
    { key: 'gender', label: 'Gender', render: v => (
      <span className={`badge ${v === 'Male' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'}`}>{v}</span>
    )},
    { key: 'dob', label: 'Date of Birth', render: v => formatDate(v) },
    { key: 'parent', label: 'Parent/Guardian' },
    { key: 'avg', label: 'Average', render: v => (
      <span className={`font-bold ${v >= 14 ? 'text-emerald-600' : v >= 10 ? 'text-amber-600' : 'text-red-600'}`}>{v}/20</span>
    )},
    { key: 'status', label: 'Status', render: v => <span className={v === 'Active' ? 'badge-success' : 'badge-neutral'}>{v}</span> },
    { key: 'id', label: 'Actions', sortable: false, render: (_, r) => (
      <div className="flex gap-2">
        <button onClick={() => { setSelected(r); setModalOpen(true); }} className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-lg font-medium hover:bg-primary-100">View</button>
        <button className="text-xs bg-slate-50 text-slate-700 px-2 py-1 rounded-lg font-medium hover:bg-slate-100">Report Card</button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="page-title">Student Management</h1><p className="text-slate-500 text-sm">Manage all enrolled students</p></div>
        <div className="flex gap-3">
          <button className="btn-secondary text-sm">📥 Import CSV</button>
          <button onClick={() => { setSelected(null); setModalOpen(true); }} className="btn-primary text-sm">+ Register Student</button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Students', value: '1,240', color: 'bg-blue-50 border-blue-100' },
          { label: 'Male', value: '648 (52%)', color: 'bg-blue-50 border-blue-100' },
          { label: 'Female', value: '592 (48%)', color: 'bg-pink-50 border-pink-100' },
          { label: 'Active', value: '1,225', color: 'bg-emerald-50 border-emerald-100' },
        ].map(c => (
          <div key={c.label} className={`card p-4 border ${c.color}`}>
            <p className="text-2xl font-bold text-slate-900">{c.value}</p>
            <p className="text-sm text-slate-500 mt-0.5">{c.label}</p>
          </div>
        ))}
      </div>

      <DataTable title="All Students" columns={columns} data={MOCK_STUDENTS} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}
        title={selected ? `${selected.name} - Profile` : 'Register New Student'} size="lg"
        footer={<><button onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
          <button onClick={() => { success(selected ? 'Updated!' : 'Student registered!'); setModalOpen(false); }} className="btn-primary">
            {selected ? 'Save Changes' : 'Register Student'}
          </button></>}>
        {selected ? (
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Full Name', value: selected.name },
              { label: 'Admission No.', value: selected.admissionNo },
              { label: 'Class', value: selected.class },
              { label: 'Gender', value: selected.gender },
              { label: 'Date of Birth', value: formatDate(selected.dob) },
              { label: 'Parent/Guardian', value: selected.parent },
              { label: 'Phone', value: selected.phone },
              { label: 'Current Average', value: `${selected.avg}/20` },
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
              <FormInput label="First Name" name="firstName" placeholder="Fatima" required />
              <FormInput label="Last Name" name="lastName" placeholder="Oumarou" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormInput label="Date of Birth" name="dob" type="date" required />
              <div className="mb-4">
                <label className="label">Gender <span className="text-red-500">*</span></label>
                <select className="input-field"><option value="">Select...</option><option>Male</option><option>Female</option></select>
              </div>
            </div>
            <div className="mb-4">
              <label className="label">Assign Class <span className="text-red-500">*</span></label>
              <select className="input-field"><option>Select class...</option><option>Form 5 Science A</option><option>Form 5 Science B</option><option>Form 4 Science A</option></select>
            </div>
            <FormInput label="Parent/Guardian Name" name="parentName" placeholder="Ibrahim Oumarou" required />
            <FormInput label="Parent Phone" name="parentPhone" type="tel" placeholder="+237 6XX XXX XXX" required />
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StudentManagement;
