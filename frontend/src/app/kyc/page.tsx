import React from 'react';
import { Camera, FileText, CheckCircle2 } from 'lucide-react';

export default function KYCPage() {
  return (
    <div className="flex-1 p-8 bg-slate-50 overflow-y-auto w-full h-full">
      <header className="mb-8 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">KYC & Onboarding Workflows</h1>
        <p className="text-slate-500 mt-2">AI-assisted form filling and automatic ID verification.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Document Upload */}
        <div className="bg-white rounded-2xl border border-slate-200 border-dashed p-10 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <Camera size={28} />
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-2">Upload Identity Documents</h2>
          <p className="text-sm text-slate-500 mb-6 max-w-sm">
            Drag and drop customer Pan Card or Aadhaar here. FinSetu OCR will auto-extract all details instantly.
          </p>
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-slate-800 transition-colors">
            Browse Files
          </button>
        </div>

        {/* Smart Form */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          <div className="flex items-center gap-2 mb-6 text-indigo-700 font-semibold bg-indigo-50 px-4 py-2 rounded-lg inline-flex">
            <CheckCircle2 size={18} />
             Auto-filling from Live Interaction...
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
              <input type="text" value="Rahul Sharma" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800" readOnly />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Account Type Requested</label>
              <input type="text" value="Current / Business" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800" readOnly />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
