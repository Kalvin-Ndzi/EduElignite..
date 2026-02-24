import React, { useState } from 'react';
import { MOCK_GRADES } from '../../utils/mockData';
import { getGrade } from '../../utils/constants';

const MyGrades = () => {
  const [term, setTerm] = useState('First Term');

  const weightedAvg = () => {
    let wTotal = 0, wCoeff = 0;
    MOCK_GRADES.forEach(g => {
      const total = g.ca * 0.4 + g.exam * 0.6;
      wTotal += total * g.coefficient;
      wCoeff += g.coefficient;
    });
    return (wTotal / wCoeff).toFixed(2);
  };

  const avg = weightedAvg();
  const gradeInfo = getGrade(parseFloat(avg));
  const totalCoeff = MOCK_GRADES.reduce((a, g) => a + g.coefficient, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="page-title">My Grades</h1><p className="text-slate-500 text-sm">Academic performance — 0-20 grading scale with coefficients</p></div>
        <div className="flex gap-3">
          <select className="input-field w-40" value={term} onChange={e => setTerm(e.target.value)}>
            <option>First Term</option><option>Second Term</option><option>Third Term</option>
          </select>
          <button className="btn-secondary text-sm">🖨️ Print Report Card</button>
        </div>
      </div>

      {/* Summary */}
      <div className="card p-6 bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-indigo-200 font-medium">Weighted Average — {term}</p>
            <div className="text-5xl font-bold font-display mt-1">{avg}<span className="text-2xl text-indigo-300">/20</span></div>
            <div className="flex items-center gap-3 mt-3">
              <span className="bg-white/20 text-white text-sm font-bold px-3 py-1 rounded-full">{gradeInfo.label} — {gradeInfo.remark}</span>
              <span className="text-indigo-200 text-sm">Rank: 3rd / 52 students</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-indigo-200 text-sm">Total Coefficient Points</p>
            <p className="text-3xl font-bold">{(parseFloat(avg) * totalCoeff).toFixed(1)}</p>
            <p className="text-indigo-300 text-sm mt-1">Total coefficients: {totalCoeff}</p>
          </div>
        </div>
      </div>

      {/* Grades Table */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="section-title">Subject-wise Performance</h3>
          <span className="text-sm text-slate-500">Term: {term}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="table-th">Subject</th>
                <th className="table-th text-center">Coeff.</th>
                <th className="table-th text-center">CA (40%)</th>
                <th className="table-th text-center">Exam (60%)</th>
                <th className="table-th text-center">Total</th>
                <th className="table-th text-center">Weighted Pts</th>
                <th className="table-th text-center">Grade</th>
                <th className="table-th">Remark</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_GRADES.map((g, i) => {
                const total = (g.ca * 0.4 + g.exam * 0.6).toFixed(1);
                const info = getGrade(parseFloat(total));
                return (
                  <tr key={i} className="table-row">
                    <td className="table-td font-medium text-slate-900">{g.subject}</td>
                    <td className="table-td text-center">
                      <span className="bg-slate-100 text-slate-700 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center mx-auto">{g.coefficient}</span>
                    </td>
                    <td className="table-td text-center">{g.ca}/20</td>
                    <td className="table-td text-center">{g.exam}/20</td>
                    <td className="table-td text-center">
                      <span className={`font-bold text-base ${info.color}`}>{total}</span>
                    </td>
                    <td className="table-td text-center font-semibold">
                      {(parseFloat(total) * g.coefficient).toFixed(1)}
                    </td>
                    <td className="table-td text-center">
                      <span className={`font-bold ${info.color}`}>{info.label}</span>
                    </td>
                    <td className="table-td">
                      <span className={`badge ${info.label.startsWith('A') ? 'badge-success' : info.label === 'B' ? 'badge-info' : info.label === 'C' ? 'badge-warning' : 'badge-danger'}`}>
                        {info.remark}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-slate-50 border-t-2 border-slate-200">
              <tr>
                <td className="table-td font-bold text-slate-900">TOTAL / AVERAGE</td>
                <td className="table-td text-center font-bold">{totalCoeff}</td>
                <td className="table-td text-center">—</td>
                <td className="table-td text-center">—</td>
                <td className="table-td text-center font-bold text-lg text-indigo-700">{avg}/20</td>
                <td className="table-td text-center font-bold">{(parseFloat(avg) * totalCoeff).toFixed(1)}</td>
                <td className="table-td text-center font-bold text-indigo-700">{gradeInfo.label}</td>
                <td className="table-td"><span className="badge-success font-semibold">{gradeInfo.remark}</span></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyGrades;
