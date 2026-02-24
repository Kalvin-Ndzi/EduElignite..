import React, { useState } from 'react';
import { MOCK_STUDENTS, MOCK_SUBJECTS } from '../../utils/mockData';
import { useNotification } from '../../hooks/useNotification';
import { getGrade } from '../../utils/constants';

const GradeEntry = () => {
  const { success } = useNotification();
  const [selectedSubject, setSelectedSubject] = useState('SUB001');
  const [selectedClass, setSelectedClass] = useState('Form 5 Science A');
  const [grades, setGrades] = useState(
    MOCK_STUDENTS.reduce((acc, s) => ({
      ...acc,
      [s.id]: { ca: '', exam: '' }
    }), {})
  );

  const updateGrade = (studentId, field, value) => {
    const num = Math.max(0, Math.min(20, parseFloat(value) || ''));
    setGrades(prev => ({ ...prev, [studentId]: { ...prev[studentId], [field]: num } }));
  };

  const calcTotal = (ca, exam) => {
    if (!ca && !exam) return null;
    return ((parseFloat(ca) * 0.4) + (parseFloat(exam) * 0.6)).toFixed(1);
  };

  const filteredStudents = MOCK_STUDENTS.filter(s => s.class === selectedClass);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="page-title">Grade Entry</h1><p className="text-slate-500 text-sm">Enter CA (40%) and Exam (60%) scores on 0-20 scale</p></div>
        <div className="flex gap-3">
          <button className="btn-secondary text-sm">📥 Import CSV</button>
          <button onClick={() => success('Grades saved successfully!')} className="btn-primary text-sm">💾 Save Grades</button>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-4">
        <div className="flex-1 min-w-40">
          <label className="label">Class</label>
          <select className="input-field" value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
            <option>Form 5 Science A</option><option>Form 5 Science B</option><option>Form 4 Science A</option>
          </select>
        </div>
        <div className="flex-1 min-w-40">
          <label className="label">Subject</label>
          <select className="input-field" value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)}>
            {MOCK_SUBJECTS.slice(0, 4).map(s => <option key={s.id} value={s.id}>{s.name} (Coeff. {s.coefficient})</option>)}
          </select>
        </div>
        <div className="flex-1 min-w-40">
          <label className="label">Term</label>
          <select className="input-field"><option>First Term</option><option>Second Term</option><option>Third Term</option></select>
        </div>
      </div>

      {/* Grade table */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50">
          <p className="text-sm font-semibold text-slate-700">
            Entering grades for: <span className="text-primary-700">{MOCK_SUBJECTS.find(s=>s.id===selectedSubject)?.name}</span> · {selectedClass}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">Total = (CA × 40%) + (Exam × 60%) · All scores out of 20</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="table-th w-8">#</th>
                <th className="table-th">Student</th>
                <th className="table-th">CA Score (40%) <span className="text-slate-400 font-normal">/20</span></th>
                <th className="table-th">Exam Score (60%) <span className="text-slate-400 font-normal">/20</span></th>
                <th className="table-th">Total <span className="text-slate-400 font-normal">/20</span></th>
                <th className="table-th">Grade</th>
                <th className="table-th">Remark</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, i) => {
                const g = grades[student.id] || { ca: '', exam: '' };
                const total = calcTotal(g.ca, g.exam);
                const gradeInfo = total ? getGrade(parseFloat(total)) : null;
                return (
                  <tr key={student.id} className="table-row">
                    <td className="table-td text-slate-400 text-xs">{i + 1}</td>
                    <td className="table-td">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-primary-100 text-primary-700 rounded-lg text-xs font-bold flex items-center justify-center flex-shrink-0">
                          {student.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
                        </div>
                        <span className="font-medium text-slate-900">{student.name}</span>
                      </div>
                    </td>
                    <td className="table-td">
                      <input type="number" min="0" max="20" step="0.5"
                        value={g.ca} onChange={e => updateGrade(student.id, 'ca', e.target.value)}
                        placeholder="0-20"
                        className="w-20 px-2 py-1.5 border border-slate-200 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </td>
                    <td className="table-td">
                      <input type="number" min="0" max="20" step="0.5"
                        value={g.exam} onChange={e => updateGrade(student.id, 'exam', e.target.value)}
                        placeholder="0-20"
                        className="w-20 px-2 py-1.5 border border-slate-200 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </td>
                    <td className="table-td">
                      {total ? <span className="font-bold text-slate-900">{total}</span> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="table-td">
                      {gradeInfo ? <span className={`font-bold ${gradeInfo.color}`}>{gradeInfo.label}</span> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="table-td">
                      {gradeInfo ? <span className="text-sm text-slate-500">{gradeInfo.remark}</span> : <span className="text-slate-300">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 flex justify-between items-center">
          <p className="text-xs text-slate-500">
            {filteredStudents.filter(s => grades[s.id]?.ca || grades[s.id]?.exam).length} / {filteredStudents.length} students have grades entered
          </p>
          <button onClick={() => success('Grades saved successfully!')} className="btn-primary">
            💾 Save All Grades
          </button>
        </div>
      </div>
    </div>
  );
};

export default GradeEntry;
