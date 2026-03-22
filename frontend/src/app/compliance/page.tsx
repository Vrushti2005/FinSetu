import React from 'react';
import { AlertCircle, ShieldAlert } from 'lucide-react';

export default function CompliancePage() {
  return (
    <div className="flex-1 p-8 bg-slate-50 overflow-y-auto w-full h-full">
      <header className="mb-8 border-b border-slate-200 pb-6 flex items-center gap-3">
        <div className="bg-amber-100 text-amber-600 p-2 rounded-xl"><ShieldAlert size={28} /></div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Compliance & Trust</h1>
          <p className="text-slate-500 mt-1">Real-time alerts and missed regulatory disclosures.</p>
        </div>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Severity</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Interaction ID</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Alert Details</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            <tr className="hover:bg-slate-50">
              <td className="px-6 py-4"><span className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-bold text-xs">High</span></td>
              <td className="px-6 py-4 font-mono text-slate-600">#FS-9002</td>
              <td className="px-6 py-4 text-slate-800">Missed minimum balance disclosure for Business Account.</td>
              <td className="px-6 py-4"><button className="text-blue-600 font-semibold hover:underline">Review</button></td>
            </tr>
            <tr className="hover:bg-slate-50">
              <td className="px-6 py-4"><span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-bold text-xs">Medium</span></td>
              <td className="px-6 py-4 font-mono text-slate-600">#FS-8991</td>
              <td className="px-6 py-4 text-slate-800">Customer showed high frustration. Sentiment alert.</td>
              <td className="px-6 py-4"><button className="text-blue-600 font-semibold hover:underline">Review</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
