// ParentManagement.jsx
import React, { useState } from 'react';
import DataTable from '../../components/common/DataTable';
import { useNotification } from '../../hooks/useNotification';

const MOCK_PARENTS = [
  { id: 'P001', name: 'Ibrahim Oumarou', email: 'ibrahim@parent.cm', phone: '+237 677 100 005', children: 2, childrenNames: 'Fatima, Boukar', status: 'Active' },
  { id: 'P002', name: 'Victor Nguele', email: 'victor@example.cm', phone: '+237 677 100 002', children: 1, childrenNames: 'Eric Nguele', status: 'Active' },
  { id: 'P003', name: 'Bernadette Ngassa', email: 'bernadette@example.cm', phone: '+237 677 100 005', children: 1, childrenNames: 'Cecile Ngassa', status: 'Active' },
  { id: 'P004', name: 'Simon Atem', email: 'simon@example.cm', phone: '+237 677 100 006', children: 1, childrenNames: 'David Atem', status: 'Active' },
];

const ParentManagement = () => {
  const { success } = useNotification();
  const columns = [
    { key: 'name', label: 'Parent Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'childrenNames', label: 'Children' },
    { key: 'children', label: 'Count', render: v => `${v} ${v === 1 ? 'child' : 'children'}` },
    { key: 'status', label: 'Status', render: v => <span className="badge-success">{v}</span> },
    { key: 'id', label: 'Actions', sortable: false, render: (_, r) => (
      <button onClick={() => success(`Message sent to ${r.name}`)} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-lg font-medium hover:bg-blue-100">Message</button>
    )},
  ];
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="page-title">Parent Management</h1><p className="text-slate-500 text-sm">Manage parent and guardian accounts</p></div>
        <button className="btn-primary text-sm">+ Add Parent</button>
      </div>
      <DataTable title="Registered Parents" columns={columns} data={MOCK_PARENTS} />
    </div>
  );
};

export default ParentManagement;
