import React from 'react';
import { Users, Clock, Globe2, Activity, ArrowRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
      
      {/* Page Header */}
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Overview</h1>
          <p className="text-slate-500 mt-1">Welcome back. Here is your branch's performance today.</p>
        </div>
        <Link 
          href="/interaction" 
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20"
        >
          Start New Interaction
          <ArrowRight size={18} />
        </Link>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          icon={<Users className="text-indigo-600" size={24} />} 
          label="Total Interactions" 
          value="124" 
          trend="+12%" 
          bgClass="bg-indigo-50"
        />
        <StatCard 
          icon={<Globe2 className="text-emerald-600" size={24} />} 
          label="Languages Served" 
          value="4" 
          trend="Hindi, Tamil..." 
          bgClass="bg-emerald-50"
        />
        <StatCard 
          icon={<Clock className="text-amber-600" size={24} />} 
          label="Avg. Session Time" 
          value="4m 12s" 
          trend="-15s" 
          bgClass="bg-amber-50"
        />
        <StatCard 
          icon={<Activity className="text-purple-600" size={24} />} 
          label="AI Automations" 
          value="89%" 
          trend="Forms filled" 
          bgClass="bg-purple-50"
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900">Recent Interactions</h2>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">View All</button>
          </div>
          
          <div className="space-y-4">
            <ActivityRow id="#FS-9021" name="Walk-in" lang="Hindi ↔ English" status="Completed" time="10 mins ago" />
            <ActivityRow id="#FS-9020" name="Rahul Sharma" lang="Tamil ↔ English" status="Needs Review" time="45 mins ago" alert />
            <ActivityRow id="#FS-9019" name="Walk-in" lang="Gujarati ↔ English" status="Completed" time="2 hours ago" />
            <ActivityRow id="#FS-9018" name="S. Gupta" lang="Hindi ↔ English" status="Completed" time="3 hours ago" />
          </div>
        </div>

        {/* AI Insights & System Status */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 shadow-lg shadow-slate-900/10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">System Status</h3>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-3 h-3 bg-green-400 rounded-full shadow-[0_0_12px_rgba(74,222,128,0.8)]"></span>
              <span className="font-medium">All AI Services Operational</span>
            </div>
            
            <div className="space-y-3">
              <ServiceStatus name="Speech-to-Text" latency="120ms" />
              <ServiceStatus name="LLM Translation" latency="345ms" />
              <ServiceStatus name="Document OCR" latency="800ms" />
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
             <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="text-blue-600" size={20} />
                <h3 className="font-bold text-slate-900">Weekly Insight</h3>
             </div>
             <p className="text-slate-600 text-sm leading-relaxed">
                Interactions using regional translation decreased processing time by <strong>18%</strong> on average compared to last week.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, bgClass }: { icon: React.ReactNode, label: string, value: string, trend: string, bgClass: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-4 relative overflow-hidden group">
      <div className="flex justify-between items-start">
        <div className={`p-3 rounded-xl ${bgClass}`}>{icon}</div>
        <span className="text-xs font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded-md">{trend}</span>
      </div>
      <div>
        <h3 className="text-sm font-medium text-slate-500 mb-1">{label}</h3>
        <p className="text-3xl font-bold text-slate-900 tracking-tight">{value}</p>
      </div>
      <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 ${bgClass.replace('50', '500')}`}></div>
    </div>
  );
}

function ActivityRow({ id, name, lang, status, time, alert }: { id: string, name: string, lang: string, status: string, time: string, alert?: boolean }) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-sm">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-slate-900 text-sm">{name}</h4>
          <p className="text-xs text-slate-500">{id} • {lang}</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
          alert ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'
        }`}>
          {status}
        </span>
        <span className="text-xs text-slate-400 w-24 text-right">{time}</span>
      </div>
    </div>
  );
}

function ServiceStatus({ name, latency }: { name: string, latency: string }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-slate-300">{name}</span>
      <span className="text-slate-400 font-mono text-xs">{latency}</span>
    </div>
  );
}
