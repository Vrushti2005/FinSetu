'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mic, AlertCircle, Activity, FileText, PieChart, LayoutDashboard } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col pt-8 pb-6 px-4 h-full z-20">
      <div className="flex items-center gap-3 px-2 mb-10 text-white">
        <div className="bg-blue-600 p-2 rounded-lg"><Activity size={24} /></div>
        <span className="text-xl font-bold tracking-tight">FinSetu</span>
      </div>
      
      <nav className="flex-1 space-y-2">
        <NavItem href="/" active={pathname === '/'} icon={<LayoutDashboard size={20} />} label="Dashboard" />
        <NavItem href="/interaction" active={pathname?.startsWith('/interaction')} icon={<Mic size={20} />} label="Live Interaction" />
        <NavItem href="/kyc" active={pathname?.startsWith('/kyc')} icon={<FileText size={20} />} label="KYC & Workflows" />
        <NavItem href="/compliance" active={pathname?.startsWith('/compliance')} icon={<AlertCircle size={20} />} label="Compliance Alerts" />
        <NavItem href="/analytics" active={pathname?.startsWith('/analytics')} icon={<PieChart size={20} />} label="Analytics" />
      </nav>
      
      <div className="mt-auto px-2 pt-4 border-t border-slate-800">
        <div className="flex items-center gap-3">
           <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-700 shadow-inner"></div>
           <div className="text-sm">
              <p className="text-white font-medium">Branch 01 (Delhi)</p>
              <p className="text-xs text-slate-500">A. Sharma</p>
           </div>
        </div>
      </div>
    </div>
  );
}

function NavItem({ href, active, icon, label }: { href: string; active?: boolean; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
      active ? 'bg-blue-600/10 text-blue-400 font-semibold' : 'text-slate-400 hover:bg-slate-800 hover:text-white font-medium'
    }`}>
      {icon}
      <span className="text-sm">{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>}
    </Link>
  );
}
