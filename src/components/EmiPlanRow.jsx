import React from 'react';

export default function EmiPlanRow({ plan, selected, onSelect }) {
  return (
    <div className={`flex items-center justify-between p-3 rounded border ${selected ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200'}`}>
      <div>
        <div className="text-sm font-medium">{plan.tenureMonths} months · ₹{plan.monthlyAmount}/mo</div>
        <div className="text-xs text-gray-500">Interest: {plan.interestRate}%</div>
      </div>
      <div>
        <button onClick={onSelect} className={`px-3 py-1 rounded ${selected ? 'bg-indigo-600 text-white' : 'bg-white border'} border-gray-300`} >
          {selected ? 'Selected' : 'Select'}
        </button>
      </div>
    </div>
  );
}
