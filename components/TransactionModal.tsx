
import React, { useState } from 'react';
import { X, Building2, Landmark, ArrowRightLeft, ShieldCheck, Loader2, CheckCircle2, ChevronRight, Zap, Coins } from 'lucide-react';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: any) => void;
  balance: number;
}

const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose, onConfirm, balance }) => {
  const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');
  const [amount, setAmount] = useState('5000');
  const [provider, setProvider] = useState<'VAULT' | 'MODERN_TREASURY' | 'PAYPAL' | 'KRAKEN'>('MODERN_TREASURY');
  
  // Modern Treasury specific fields
  const [routingNumber, setRoutingNumber] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountType, setAccountType] = useState<'checking' | 'savings'>('checking');

  // Kraken specific fields
  const [krakenAddress, setKrakenAddress] = useState('');

  if (!isOpen) return null;

  const handleExecute = async () => {
    if (provider === 'MODERN_TREASURY' && (!routingNumber || !accountNumber)) {
      alert("Institutional Reject: Routing and Account details required for Modern Treasury Wire.");
      return;
    }

    if (provider === 'KRAKEN' && !krakenAddress) {
      alert("Institutional Reject: Valid Kraken withdrawal address required.");
      return;
    }

    setStep('processing');
    // Simulate high-fidelity network handshake
    await new Promise(r => setTimeout(r, 2500));
    
    onConfirm({
      type: provider === 'MODERN_TREASURY' ? 'mt_wire_transfer' : provider === 'KRAKEN' ? 'kraken_withdrawal' : 'fiat_withdrawal',
      amount: parseFloat(amount),
      provider,
      metadata: {
        ...(provider === 'MODERN_TREASURY' ? { routingNumber, accountNumber, accountType } : {}),
        ...(provider === 'KRAKEN' ? { krakenAddress } : {})
      }
    });
    
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-slate-950/90 flex items-center justify-center p-6 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="w-full max-w-lg glass rounded-[3.5rem] p-10 relative border-teal-500/20 shadow-2xl overflow-hidden">
        {step !== 'processing' && (
          <button onClick={onClose} className="absolute top-10 right-10 text-slate-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        )}

        {step === 'details' && (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center mx-auto border border-teal-500/20">
                <ArrowRightLeft className="w-8 h-8 text-teal-400" />
              </div>
              <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">Fiat Settlement Rail</h3>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em]">Provisioning Production Payout</p>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {(['MODERN_TREASURY', 'KRAKEN', 'VAULT', 'PAYPAL'] as const).map(p => (
                  <button 
                    key={p}
                    onClick={() => setProvider(p)}
                    className={`py-4 rounded-2xl border transition-all text-[8px] font-black uppercase tracking-widest ${provider === p ? 'bg-teal-500/10 border-teal-500 text-teal-400 shadow-[0_0_15px_rgba(20,184,166,0.2)]' : 'bg-white/5 border-white/5 text-slate-500'}`}
                  >
                    {p.replace('_', ' ')}
                  </button>
                ))}
              </div>

              <div className="space-y-4 p-6 bg-black/40 rounded-3xl border border-white/5">
                <div className="space-y-2">
                  <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest px-1">Settlement Amount</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-400 font-black text-xl">$</span>
                    <input 
                      type="number" 
                      value={amount} 
                      onChange={e => setAmount(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 pl-10 text-2xl font-black text-white outline-none focus:border-teal-500/50 transition-all"
                    />
                  </div>
                </div>

                {provider === 'MODERN_TREASURY' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="h-px bg-white/5 my-2"></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest px-1">ABA Routing</label>
                        <div className="relative">
                          <Landmark className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                          <input 
                            type="text" 
                            placeholder="000000000"
                            value={routingNumber}
                            onChange={e => setRoutingNumber(e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-2xl p-3 pl-10 text-xs font-mono text-white outline-none focus:border-teal-500/50"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest px-1">Account No.</label>
                        <div className="relative">
                          <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                          <input 
                            type="text" 
                            placeholder="0000000000"
                            value={accountNumber}
                            onChange={e => setAccountNumber(e.target.value)}
                            className="w-full bg-slate-900 border border-white/10 rounded-2xl p-3 pl-10 text-xs font-mono text-white outline-none focus:border-teal-500/50"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={() => setAccountType('checking')} className={`flex-1 py-3 rounded-xl border text-[8px] font-black uppercase tracking-widest transition-all ${accountType === 'checking' ? 'border-teal-500 text-teal-400 bg-teal-500/5' : 'border-white/5 text-slate-500'}`}>Checking</button>
                      <button onClick={() => setAccountType('savings')} className={`flex-1 py-3 rounded-xl border text-[8px] font-black uppercase tracking-widest transition-all ${accountType === 'savings' ? 'border-teal-500 text-teal-400 bg-teal-500/5' : 'border-white/5 text-slate-500'}`}>Savings</button>
                    </div>
                  </div>
                )}

                {provider === 'KRAKEN' && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="h-px bg-white/5 my-2"></div>
                    <div className="space-y-2">
                      <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest px-1">Kraken Withdrawal Address</label>
                      <div className="relative">
                        <Coins className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                        <input 
                          type="text" 
                          placeholder="Node Address (BTC/ETH/USDT)"
                          value={krakenAddress}
                          onChange={e => setKrakenAddress(e.target.value)}
                          className="w-full bg-slate-900 border border-white/10 rounded-2xl p-3 pl-10 text-xs font-mono text-white outline-none focus:border-teal-500/50"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button 
                onClick={handleExecute}
                className="w-full py-6 bg-teal-500 text-slate-950 rounded-[2rem] font-black uppercase tracking-[0.4em] text-xs shadow-xl shadow-teal-500/20 active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                <Zap className="w-4 h-4 fill-current" /> Execute Payout
              </button>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="py-20 flex flex-col items-center space-y-8 animate-in zoom-in-95 duration-500">
            <div className="relative">
              <Loader2 className="w-20 h-20 text-teal-400 animate-spin" />
              <div className="absolute inset-0 blur-2xl opacity-20 bg-teal-400"></div>
            </div>
            <div className="text-center space-y-3">
              <h4 className="text-xl font-black text-white italic uppercase tracking-tighter">Handshake Syncing</h4>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.5em] animate-pulse">Relaying to {provider.replace('_', ' ')} Node...</p>
              <div className="flex gap-2 justify-center pt-4">
                <div className="w-2 h-2 rounded-full bg-teal-500 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-teal-500 animate-bounce delay-100"></div>
                <div className="w-2 h-2 rounded-full bg-teal-500 animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="py-20 flex flex-col items-center space-y-8 animate-in zoom-in-95 duration-700">
            <div className="w-24 h-24 rounded-full border-4 border-teal-500 bg-teal-500/10 flex items-center justify-center shadow-[0_0_30px_rgba(20,184,166,0.3)]">
              <CheckCircle2 className="w-12 h-12 text-teal-400" />
            </div>
            <div className="text-center space-y-2">
              <h4 className="text-4xl font-black text-white italic uppercase tracking-tighter leading-none">Manifested</h4>
              <p className="text-[10px] text-teal-500 font-black uppercase tracking-[0.3em]">Transaction Relay Successful</p>
            </div>
            <div className="p-6 bg-white/5 border border-white/5 rounded-3xl w-full text-center space-y-1">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{provider.replace('_', ' ')} ID</p>
              <p className="text-xs font-mono text-white">{provider === 'KRAKEN' ? 'kr_' : 'mt_'}payout_{Math.random().toString(36).substring(7).toUpperCase()}</p>
            </div>
            <button 
              onClick={onClose}
              className="px-10 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/10 transition-all"
            >
              Close Ledger
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionModal;
