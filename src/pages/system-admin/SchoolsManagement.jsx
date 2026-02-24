import React, { useState } from 'react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import { MOCK_SCHOOLS } from '../../utils/mockData';
import { useNotification } from '../../hooks/useNotification';

const SchoolsManagement = () => {
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { success } = useNotification();

  const columns = [
    { key: 'name', label: 'School Name', render: (v, r) => (
      <div>
        <p className="font-semibold text-slate-900 text-sm">{v}</p>
        <p className="text-xs text-slate-400">{r.admin}</p>
      </div>
    )},
    { key: 'location', label: 'Location' },
    { key: 'type', label: 'Type', render: v => <span className="badge-neutral text-xs">{v}</span> },
    { key: 'students', label: 'Students', render: v => v.toLocaleString() },
    { key: 'teachers', label: 'Teachers' },
    { key: 'subscription', label: 'Plan', render: v => (
      <span className={`badge ${v === 'Premium' ? 'bg-purple-100 text-purple-700' : v === 'Standard' ? 'badge-info' : 'badge-neutral'}`}>{v}</span>
    )},
    { key: 'status', label: 'Status', render: v => (
      <span className={v === 'Active' ? 'badge-success' : 'badge-danger'}>{v}</span>
    )},
    { key: 'id', label: 'Actions', sortable: false, render: (_, row) => (
      <div className="flex gap-2">
        <button onClick={() => { setSelected(row); setModalOpen(true); }}
          className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-lg hover:bg-primary-100 font-medium">View</button>
        <button className="text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded-lg hover:bg-amber-100 font-medium">Edit</button>
        <button onClick={() => success(`${row.status === 'Active' ? 'Suspended' : 'Activated'}: ${row.name}`)}
          className="text-xs bg-slate-50 text-slate-700 px-2 py-1 rounded-lg hover:bg-slate-100 font-medium">
          {row.status === 'Active' ? 'Suspend' : 'Activate'}
        </button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Schools Management</h1>
          <p className="text-slate-500 text-sm">Manage all registered schools on the platform</p>
        </div>
        <button className="btn-primary text-sm">+ Register New School</button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Schools', value: MOCK_SCHOOLS.length, color: 'bg-blue-50 border-blue-100' },
          { label: 'Active', value: MOCK_SCHOOLS.filter(s => s.status === 'Active').length, color: 'bg-emerald-50 border-emerald-100' },
          { label: 'Suspended', value: MOCK_SCHOOLS.filter(s => s.status === 'Suspended').length, color: 'bg-red-50 border-red-100' },
          { label: 'Premium Plan', value: MOCK_SCHOOLS.filter(s => s.subscription === 'Premium').length, color: 'bg-purple-50 border-purple-100' },
        ].map(c => (
          <div key={c.label} className={`card p-4 border ${c.color}`}>
            <p className="text-2xl font-bold text-slate-900">{c.value}</p>
            <p className="text-sm text-slate-500 mt-0.5">{c.label}</p>
          </div>
        ))}
      </div>

      <DataTable columns={columns} data={MOCK_SCHOOLS} title="All Schools" pageSize={8} />

      {/* Detail modal */}
      {selected && (
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={selected.name} size="lg"
          footer={<><button onClick={() => setModalOpen(false)} className="btn-secondary">Close</button><button className="btn-primary">Edit School</button></>}>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Location', value: selected.location },
              { label: 'School Type', value: selected.type },
              { label: 'Founded', value: selected.founded },
              { label: 'Phone', value: selected.phone },
              { label: 'Total Students', value: selected.students.toLocaleString() },
              { label: 'Total Teachers', value: selected.teachers },
              { label: 'Total Classes', value: selected.classes },
              { label: 'Subscription', value: selected.subscription },
              { label: 'Subscription Expiry', value: selected.subscriptionExpiry },
              { label: 'Status', value: selected.status },
              { label: 'Admin', value: selected.admin },
              { label: 'Admin Email', value: selected.adminEmail },
            ].map(item => (
              <div key={item.label} className="bg-slate-50 rounded-xl p-3">
                <p className="text-xs text-slate-500 font-medium">{item.label}</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default SchoolsManagement;
