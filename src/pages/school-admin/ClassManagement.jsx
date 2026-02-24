import React, { useState } from 'react';
import DataTable from '../../components/common/DataTable';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';
import { MOCK_CLASSES } from '../../utils/mockData';
import { useNotification } from '../../hooks/useNotification';

const ClassManagement = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { success } = useNotification();
  const columns = [
    { key: 'name', label: 'Class Name', render: v => <span className="font-semibold text-slate-900">{v}</span> },
    { key: 'level', label: 'Level' },
    { key: 'stream', label: 'Stream', render: v => <span className="badge-info">{v}</span> },
    { key: 'students', label: 'Students' },
    { key: 'teacher', label: 'Class Teacher' },
    { key: 'room', label: 'Room' },
    { key: 'id', label: 'Actions', sortable: false, render: () => (
      <div className="flex gap-2">
        <button className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-lg font-medium hover:bg-primary-100">View</button>
        <button className="text-xs bg-slate-50 text-slate-700 px-2 py-1 rounded-lg font-medium hover:bg-slate-100">Edit</button>
      </div>
    )},
  ];
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="page-title">Class Management</h1><p className="text-slate-500 text-sm">Manage school classes and sections</p></div>
        <button onClick={() => setModalOpen(true)} className="btn-primary text-sm">+ Create Class</button>
      </div>
      <DataTable title="All Classes" columns={columns} data={MOCK_CLASSES} />
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create New Class"
        footer={<><button onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
          <button onClick={() => { success('Class created!'); setModalOpen(false); }} className="btn-primary">Create Class</button></>}>
        <div className="space-y-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="mb-4"><label className="label">Level <span className="text-red-500">*</span></label>
              <select className="input-field"><option>Select level...</option><option>Form 1</option><option>Form 2</option><option>Form 3</option><option>Form 4</option><option>Form 5</option><option>Lower Sixth</option><option>Upper Sixth</option></select>
            </div>
            <div className="mb-4"><label className="label">Section</label>
              <select className="input-field"><option>A</option><option>B</option><option>C</option><option>D</option></select>
            </div>
          </div>
          <div className="mb-4"><label className="label">Stream</label>
            <select className="input-field"><option>Science</option><option>Arts</option><option>General</option><option>Commercial</option></select>
          </div>
          <FormInput label="Room/Building" name="room" placeholder="Block A - Room 12" />
        </div>
      </Modal>
    </div>
  );
};
export default ClassManagement;
