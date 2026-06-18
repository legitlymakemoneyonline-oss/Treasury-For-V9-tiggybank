
import React from 'react';
import { AppTab } from '../types';
import { LayoutDashboard, CreditCard, ShieldCheck, ScrollText } from 'lucide-react';

interface LayoutProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ activeTab, setActiveTab, children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white pb-24">
      <header className="px-6 pt-8 pb-4 flex justify-between items-center sticky top-0 bg-slate-950/80 backdrop-blur-md z-50">
        <div>
          <h1 className="text-2xl font-black tracking-tighter text-teal-400">TIGGYBANK</h1>
          <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">Nexus Prime Active • v3.1</p>
        </div>
        <div className="flex gap-2">
           <div className="w-10 h-10 rounded-full border border-teal-500/30 flex items-center justify-center bg-teal-500/10">
              <ShieldCheck className="w-5 h-5 text-teal-500" />
           </div>
        </div>
      </header>

      <main className="flex-1 px-6">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 h-20 glass border-t border-white/5 flex items-center justify-around px-4 z-50">
        <NavButton 
          active={activeTab === AppTab.DASHBOARD} 
          onClick={() => setActiveTab(AppTab.DASHBOARD)}
          icon={<LayoutDashboard className="w-6 h-6" />}
          label="Vault"
        />
        <NavButton 
          active={activeTab === AppTab.CARDS} 
          onClick={() => setActiveTab(AppTab.CARDS)}
          icon={<CreditCard className="w-6 h-6" />}
          label="Cards"
        />
        <NavButton 
          active={activeTab === AppTab.LORE} 
          onClick={() => setActiveTab(AppTab.LORE)}
          icon={<ScrollText className="w-6 h-6" />}
          label="Lore"
        />
        <NavButton 
          active={activeTab === AppTab.AUDIT} 
          onClick={() => setActiveTab(AppTab.AUDIT)}
          icon={<ShieldCheck className="w-6 h-6" />}
          label="Audit"
        />
      </nav>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all duration-300 ${active ? 'text-teal-400' : 'text-slate-500 hover:text-slate-300'}`}
  >
    <div className={`p-2 rounded-xl transition-all duration-300 ${active ? 'bg-teal-500/10 shadow-[0_0_15px_rgba(20,184,166,0.15)]' : ''}`}>
      {icon}
    </div>
    <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
  </button>
);

export default Layout;
