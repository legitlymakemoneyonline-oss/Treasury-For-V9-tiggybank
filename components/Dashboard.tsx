
import React, { useState, useEffect } from 'react';
import { UserState, Transaction, Card } from '../types';
import { 
  Zap, Globe, Terminal, RefreshCw, Activity, ShieldCheck, Lock, PlusCircle, KeyRound, Database, Crown, ChevronRight, ArrowDownCircle, Building, Mail, CheckCircle2, Copy, ExternalLink, QrCode, Link as LinkIcon, CreditCard, AlertTriangle, ArrowUpRight, X, SendHorizontal, Wallet, ShieldAlert, Fingerprint, Cpu, Bitcoin, Download, Share2, Loader2, Shield, Layers, Network, ArrowRightLeft, FileSearch, Server, Eye, EyeOff, User as UserIcon, QrCode as QrIcon, Store, ReceiptText, Smartphone, LayoutDashboard, TrendingUp, Settings, Wifi
} from 'lucide-react';

interface DashboardProps {
  state: UserState;
  onAction: (type: string, payload?: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, onAction }) => {
  const [showGodQR, setShowGodQR] = useState(false);
  const [showBridgeModal, setShowBridgeModal] = useState(false);
  const [mtSyncStatus, setMtSyncStatus] = useState<'idle' | 'syncing' | 'reconciled'>('idle');
  const [solflareSyncing, setSolflareSyncing] = useState(false);
  const [drawAmount, setDrawAmount] = useState('1000');
  const [bridgeSolAmount, setBridgeSolAmount] = useState('10.0');

  // Find Solflare card for the shortcut
  const solflareCard = state.cards.find(c => c.id === 'card-solflare') || state.cards[0];

  // PRODUCTION CONSTANTS
  const MT_ORG_ID = "05ff81ef-2942-40ab-ac97-f6ff04f76040";

  const handleMTSync = async () => {
    // Now triggers the structured Modern Treasury withdrawal rail
    onAction('OPEN_WITHDRAWAL_TERMINAL');
  };

  const handleSolflareSync = async () => {
    setSolflareSyncing(true);
    await new Promise(r => setTimeout(r, 1500));
    setSolflareSyncing(false);
  };

  const handleDraw = () => {
    const amt = parseFloat(drawAmount);
    if (isNaN(amt) || amt <= 0) return;
    onAction('credit_draw', { amount: amt });
    setShowBridgeModal(false);
  };

  const handleBridge = () => {
    const amt = parseFloat(bridgeSolAmount);
    if (isNaN(amt) || amt <= 0) return;
    onAction('bridge_sol_to_card', { cardId: solflareCard.id, solAmount: amt });
    setShowBridgeModal(false);
  };

  const creditUsedPercent = (state.creditUsed / state.creditLimit) * 100;

  return (
    <div className="space-y-8 pb-10">
      {/* SOLFLARE NEXUS SECTION */}
      <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
         <div className="flex justify-between items-center px-1">
            <h3 className="text-sm font-black text-white uppercase italic tracking-tighter">Solflare Account Reflection</h3>
            <button 
              onClick={handleSolflareSync}
              className={`flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest ${solflareSyncing ? 'text-purple-400' : 'text-slate-500'}`}
            >
              {solflareSyncing ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
              {solflareSyncing ? 'Network Syncing...' : 'Sync Live Rails'}
            </button>
         </div>

         <div className="relative group">
            <div className={`relative w-full aspect-[1.6/1] rounded-[2.5rem] bg-gradient-to-br from-purple-600 to-indigo-800 p-8 flex flex-col justify-between shadow-2xl overflow-hidden border border-white/10 transition-all ${solflareSyncing ? 'brightness-110 scale-[1.01]' : ''}`}>
               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.8),transparent)]"></div>
               
               <div className="flex justify-between items-start z-10">
                  <div className="flex flex-col gap-1">
                     <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-lg px-4 py-1.5 text-[10px] font-black text-white italic tracking-tighter">
                        SOL ACCOUNT
                     </div>
                     <span className="text-[7px] font-bold text-purple-200 uppercase tracking-[0.3em]">Network: Solana Mainnet</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <div className={`w-2 h-2 rounded-full ${solflareSyncing ? 'bg-white animate-ping' : 'bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]'}`}></div>
                     <Wifi className="w-6 h-6 rotate-90 text-white/40" />
                  </div>
               </div>

               <div className="z-10 mt-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Available USD Balance</p>
                  <p className="text-5xl font-black text-white italic tracking-tighter shadow-sm">
                    ${solflareCard.balance.toLocaleString()}
                  </p>
               </div>

               <div className="z-10 flex justify-between items-end border-t border-white/10 pt-4">
                  <div className="space-y-1">
                     <p className="text-[8px] font-black uppercase tracking-widest text-white/40">Node Address</p>
                     <p className="text-xs font-mono text-white/90 tracking-widest">{solflareCard.cardNumber}</p>
                  </div>
                  <div className="text-right">
                     <p className="text-[8px] font-black uppercase tracking-widest text-white/40">Status</p>
                     <p className="text-[10px] font-black text-green-400 uppercase tracking-widest italic">Live Rail</p>
                  </div>
               </div>
            </div>
         </div>

         <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => setShowBridgeModal(true)}
              className="py-4 bg-purple-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <ArrowRightLeft className="w-4 h-4" /> Bridge SOL
            </button>
            <button 
              className="py-4 bg-slate-900 border border-white/5 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
            >
              <ExternalLink className="w-4 h-4" /> Solscan
            </button>
         </div>
      </section>

      {/* PRIMARY VAULT STATS */}
      <section className="relative overflow-hidden p-8 rounded-[3rem] border border-white/5 bg-gradient-to-br from-slate-900 to-slate-950 shadow-2xl">
        <div className="absolute top-0 right-0 p-6 opacity-20">
           <LayoutDashboard className="w-32 h-32 text-white/10" />
        </div>
        <div className="space-y-5 relative z-10">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500">Institutional Liquidity</p>
          <div className="space-y-1">
             <h2 className="text-7xl font-black tracking-tighter italic text-white">${state.balance.toLocaleString()}</h2>
             <div className="flex items-center gap-2 text-[10px] font-bold text-teal-400 uppercase tracking-widest">
                <Activity className="w-3 h-3" /> Rail Reconciliation Active
             </div>
          </div>
          <div className="flex gap-3 pt-6">
             <button onClick={() => setShowGodQR(true)} className="flex-1 py-5 rounded-[1.5rem] bg-red-600 text-white font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-red-600/20">
                <QrIcon className="w-4 h-4" /> Static Rail
             </button>
             <button onClick={handleMTSync} className="flex-1 py-5 rounded-[1.5rem] bg-[#0055ff] text-white font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-blue-600/20">
                <Network className="w-4 h-4" /> Modern Treasury
             </button>
          </div>
        </div>
      </section>

      {/* TREASURY OVERVIEW */}
      <section className="grid grid-cols-2 gap-4">
         <div className="p-6 rounded-[2.5rem] bg-slate-900 border border-white/5 space-y-4 shadow-lg">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                  <Bitcoin className="w-4 h-4" />
               </div>
               <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Treasury SOL</p>
            </div>
            <p className="text-2xl font-black text-white italic tracking-tighter">{state.treasury.solBalance} <span className="text-[10px] not-italic text-slate-500">SOL</span></p>
         </div>
         <div className="p-6 rounded-[2.5rem] bg-slate-900 border border-white/5 space-y-4 shadow-lg">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                  <Database className="w-4 h-4" />
               </div>
               <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Treasury ETH</p>
            </div>
            <p className="text-2xl font-black text-white italic tracking-tighter">{state.treasury.ethBalance} <span className="text-[10px] not-italic text-slate-500">ETH</span></p>
         </div>
      </section>

      {/* BRIDGE MODAL */}
      {showBridgeModal && (
        <div className="fixed inset-0 z-[1100] bg-slate-950/95 flex items-center justify-center p-6 backdrop-blur-xl">
           <div className="w-full max-w-sm glass rounded-[3rem] p-8 space-y-8 relative border-purple-500/20 animate-in zoom-in-95 duration-500 shadow-2xl">
              <button onClick={() => setShowBridgeModal(false)} className="absolute top-8 right-8 text-slate-500 hover:text-white p-2"><X className="w-6 h-6" /></button>
              <div className="text-center space-y-2">
                 <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto border border-purple-500/20">
                    <ArrowRightLeft className="w-8 h-8 text-purple-400" />
                 </div>
                 <h3 className="text-xl font-black text-white italic uppercase tracking-tighter">Treasury Bridge</h3>
                 <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em]">SOL &rarr; Solflare Node</p>
              </div>
              <div className="space-y-6">
                 <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex justify-between items-center">
                    <span className="text-[9px] font-black text-slate-500 uppercase">Available SOL</span>
                    <span className="text-sm font-black text-purple-400">{state.treasury.solBalance} SOL</span>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[8px] font-black text-slate-500 uppercase px-1">Bridge Amount</label>
                    <div className="relative">
                       <span className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-400 font-black text-xs">SOL</span>
                       <input 
                         type="number" 
                         value={bridgeSolAmount} 
                         onChange={e => setBridgeSolAmount(e.target.value)} 
                         className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 text-2xl font-black text-white outline-none focus:border-purple-500/50"
                       />
                    </div>
                 </div>
                 <button onClick={handleBridge} className="w-full py-5 bg-purple-600 text-white rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] active:scale-95 transition-all">
                    Initiate Node Sync
                 </button>
              </div>
           </div>
        </div>
      )}

      {showGodQR && (
        <div className="fixed inset-0 z-[1100] bg-slate-950/95 flex items-center justify-center p-6 backdrop-blur-xl">
           <div className="w-full max-w-sm glass rounded-[4.5rem] p-12 space-y-12 relative border-red-500/20 animate-in zoom-in-95 duration-500 shadow-2xl">
              <button onClick={() => setShowGodQR(false)} className="absolute top-12 right-12 text-slate-500 hover:text-white p-2"><X className="w-7 h-7" /></button>
              <div className="text-center space-y-4">
                 <h3 className="text-5xl font-black text-white italic uppercase tracking-tighter leading-none">Sovereign Rail</h3>
                 <p className="text-[11px] text-red-500 font-black uppercase tracking-[0.6em]">Static Token Active</p>
              </div>
              <div className="flex justify-center p-8 bg-white rounded-[4rem] shadow-xl">
                 <div className="w-60 h-60 flex flex-wrap gap-[1px]">
                    {Array.from({length: 1024}).map((_, i) => (
                      <div key={i} className={`w-[3.125%] h-[3.125%] ${Math.random() > 0.5 ? 'bg-slate-950' : 'bg-white'}`}></div>
                    ))}
                 </div>
              </div>
              <div className="text-center">
                 <p className="text-[12px] text-slate-500 font-mono tracking-[0.4em] uppercase bg-black/60 px-6 py-3 rounded-2xl border border-white/5">TOKEN: gmq31STATICTOKEN</p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
