import React from 'react';
import { PieChart, TrendingUp, BarChart, Download, ArrowUpRight } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="flex-1 p-8 bg-slate-50 overflow-y-auto w-full h-full">
      <header className="mb-8 border-b border-slate-200 pb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Analytics & Insights</h1>
          <p className="text-slate-500 mt-1">Branch performance and translation impact metrics.</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-50 shadow-sm transition-colors">
          <Download size={16} />
          Export Report
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Language Distribution */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-100 text-indigo-600 p-2 text-sm rounded-lg"><PieChart size={20} /></div>
              <h2 className="text-lg font-bold text-slate-900">Language Distribution</h2>
            </div>
          </div>
          
          <div className="flex-1 flex flex-col justify-center gap-6 mt-2">
            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
                <span>Hindi (Live Sessions)</span>
                <span>45%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div className="bg-indigo-500 h-3 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
                <span>Tamil</span>
                <span>20%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div className="bg-blue-400 h-3 rounded-full" style={{ width: '20%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
                <span>Marathi</span>
                <span>15%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div className="bg-cyan-400 h-3 rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
                <span>Bengali</span>
                <span>10%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div className="bg-teal-400 h-3 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Sentiment Trends */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-100 text-emerald-600 p-2 text-sm rounded-lg"><TrendingUp size={20} /></div>
              <h2 className="text-lg font-bold text-slate-900">Sentiment Trends (MoM)</h2>
            </div>
            <div className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full text-sm">
              <ArrowUpRight size={16} /> 12%
            </div>
          </div>
          
          {/* Bar Chart Mockup */}
          <div className="flex-1 flex items-end justify-between gap-4 h-48 mt-4 pt-4 border-b border-slate-100 pb-2">
            <div className="flex flex-col items-center gap-2 group flex-1">
              <div className="w-full bg-emerald-100 hover:bg-emerald-200 rounded-t-lg transition-all h-[40%]" title="Jan: 40% Positive"></div>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-600 cursor-default">Jan</span>
            </div>
            <div className="flex flex-col items-center gap-2 group flex-1">
              <div className="w-full bg-emerald-200 hover:bg-emerald-300 rounded-t-lg transition-all h-[55%]" title="Feb: 55% Positive"></div>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-600 cursor-default">Feb</span>
            </div>
            <div className="flex flex-col items-center gap-2 group flex-1">
              <div className="w-full bg-emerald-300 hover:bg-emerald-400 rounded-t-lg transition-all h-[65%]" title="Mar: 65% Positive"></div>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-600 cursor-default">Mar</span>
            </div>
            <div className="flex flex-col items-center gap-2 group flex-1">
              <div className="w-full bg-emerald-400 hover:bg-emerald-500 rounded-t-lg transition-all h-[50%]" title="Apr: 50% Positive"></div>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-600 cursor-default">Apr</span>
            </div>
            <div className="flex flex-col items-center gap-2 group flex-1">
              <div className="w-full bg-emerald-500 hover:bg-emerald-600 rounded-t-lg transition-all h-[80%]" title="May: 80% Positive"></div>
              <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-600 cursor-default">May</span>
            </div>
            <div className="flex flex-col items-center gap-2 group flex-1">
              <div className="w-full bg-emerald-600 hover:bg-emerald-700 shadow-sm shadow-emerald-200 rounded-t-lg transition-all h-[95%]" title="Jun: 95% Positive"></div>
              <span className="text-xs font-bold text-emerald-600 cursor-default">Jun</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
