import React from 'react';
import { formatCurrency } from '../../utils/formatters';
import { SUBSCRIPTION_PLANS } from '../../utils/constants';

const SubscriptionPlans = () => (
  <div className="space-y-6">
    <div><h1 className="page-title">Subscription Plans</h1><p className="text-slate-500 text-sm">Manage platform pricing and features</p></div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {SUBSCRIPTION_PLANS.map((plan, i) => (
        <div key={plan.id} className={`card p-6 relative ${i === 1 ? 'ring-2 ring-primary-500 shadow-lg' : ''}`}>
          {i === 1 && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>}
          <h2 className="text-xl font-bold text-slate-900">{plan.name}</h2>
          <div className="mt-3 mb-5">
            <span className="text-3xl font-bold text-primary-700">{formatCurrency(plan.price)}</span>
            <span className="text-slate-400 text-sm">/year</span>
          </div>
          <div className="space-y-2 mb-6">
            <p className="text-sm text-slate-600">
              <span className="font-semibold">Students:</span> {plan.maxStudents === -1 ? 'Unlimited' : `Up to ${plan.maxStudents}`}
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-semibold">Teachers:</span> {plan.maxTeachers === -1 ? 'Unlimited' : `Up to ${plan.maxTeachers}`}
            </p>
          </div>
          <ul className="space-y-2 mb-6">
            {plan.features.map(f => (
              <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                <span className="text-emerald-500">✓</span> {f}
              </li>
            ))}
          </ul>
          <button className={i === 1 ? 'btn-primary w-full' : 'btn-secondary w-full'}>Edit Plan</button>
        </div>
      ))}
    </div>
  </div>
);

export default SubscriptionPlans;
