import React, { useState } from 'react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import { useNotification } from '../../hooks/useNotification';

const MOCK_ADMINS = [
  { id: 1, name: 'Marie-Claire Fouda', email: 'admin@gbhs-yaounde.cm', school: 'GBHS Yaoundé', phone: '+237 677 000 002', status: 'Active', lastLogin: '2024-11-28' },
  { id: 2, name: 'Père Antoine Mbarga', email: 'admin@laretraite.cm', school: 'La Retraite Douala', phone: '+237 677 000 010', status: 'Active', lastLogin: '2024-11-27' },
  { id: 3, name: 'Dr. Roseline Tankeu', email: 'admin@lcb-bafoussam.cm', school: 'Lycée Classique Bafoussam', phone: '+237 677 000 011', status: 'Active', lastLogin: '2024-11-26' },
  { id: 4, name: 'Brother Francis Nfor', email: 'admin@shc-bamenda.cm', school: 'Sacred Heart Bamenda', phone: '+237 677 000 012', status: 'Inactive', lastLogin: '2024-10-15' },
  { id: 5, name: 'Mrs. Aminatou Bello', email: 'admin@isg-garoua.cm', school: 'Int. School Garoua', phone: '+237 677 000 013', status: 'Active', lastLogin: '2024-11-25' },
];

const AdminManagement = () => {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', school: '', phone: '' });
  const { success } = useNotification();

  const columns = [
    { key: 'name', label: 'Admin Name', render: (v, r) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-primary-700 text-xs font-bold flex-shrink-0">
          {v.split(' ').map(n => n[0]).join('').substring(0, 2)}
        </div>
        <div><p className="font-semibold text-sm text-slate-900">{v}</p><p className="text-xs text-slate-400">{r.email}</p></div>
      </div>
    )},
    { key: 'school', label: 'School' },
    { key: 'phone', label: 'Phone' },
    { key: 'lastLogin', label: 'Last Login' },
    { key: 'status', label: 'Status', render: v => <span className={v === 'Active' ? 'badge-success' : 'badge-neutral'}>{v}</span> },
    { key: 'id', label: 'Actions', sortable: false, render: (_, r) => (
      <div className="flex gap-2">
        <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">Edit</button>
        <button onClick={() => success('Email sent!')} className="text-xs text-slate-500 hover:text-slate-700">Reset PW</button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="page-title">Admin Management</h1><p className="text-slate-500 text-sm">Manage school administrator accounts</p></div>
        <button onClick={() => setInviteOpen(true)} className="btn-primary text-sm">+ Invite Admin</button>
      </div>
      <DataTable title="School Administrators" columns={columns} data={MOCK_ADMINS} />

      <Modal isOpen={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite School Admin"
        footer={<><button onClick={() => setInviteOpen(false)} className="btn-secondary">Cancel</button>
          <button onClick={() => { success('Invitation sent!'); setInviteOpen(false); }} className="btn-primary">Send Invitation</button></>}>
        <div className="space-y-1">
          <FormInput label="Full Name" name="name" placeholder="Jean Mbarga" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          <FormInput label="Email Address" name="email" type="email" placeholder="admin@school.cm" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
          <FormInput label="Phone" name="phone" type="tel" placeholder="+237 6XX XXX XXX" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} required />
          <div><label className="label">Assign School</label>
            <select className="input-field" value={form.school} onChange={e => setForm(f => ({ ...f, school: e.target.value }))}>
              <option value="">Select school...</option>
              <option>Government Bilingual High School Yaoundé</option>
              <option>Collège La Retraite Douala</option>
              <option>New School (to be registered)</option>
            </select>
          </div>
          <p className="text-xs text-slate-400 mt-3 bg-blue-50 rounded-lg p-3">
            📧 An invitation email will be sent with login credentials and setup instructions.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default AdminManagement;
