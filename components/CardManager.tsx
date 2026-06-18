
import React, { useState } from 'react';
import { Card, Transaction } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wifi, X, CheckCircle2, RefreshCw, Plus, CreditCard, Loader2, ArrowRightLeft, Shield, ChevronLeft, ChevronRight, Coins, Layers, Eye, EyeOff, Copy, ShoppingCart, Globe, Lock, Mail, ExternalLink, CreditCard as StripeIcon, Send as PayPalIcon, Terminal, Fingerprint, ShieldCheck, Zap
} from 'lucide-react';

interface CardManagerProps {
  cards: Card[];
  vaultBalance: number;
  transactions: Transaction[];
  onAddCard: () => void;
  onAction: (type: string, payload?: any) => void;
  isAuthorized: boolean;
}

const isValidLuhn = (number: string) => {
  let sum = 0;
  let shouldDouble = false;
  const cleaned = number.replace(/\D/g, '');
  if (cleaned.length < 13) return false;
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned.charAt(i));
    if (shouldDouble) {
      if ((digit *= 2) > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
};

const CardManager: React.FC<CardManagerProps> = ({ cards, vaultBalance, transactions, onAction }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showSyncModal, setShowSyncModal] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCardNumber, setShowCardNumber] = useState(false);
  
  // Checkout Terminal State
  const [checkoutStep, setCheckoutStep] = useState<'gateway' | 'details' | 'processing' | 'success'>('gateway');
  const [checkoutGateway, setCheckoutGateway] = useState<'terminal' | 'stripe' | 'paypal'>('terminal');
  const [checkoutMerchant, setCheckoutMerchant] = useState('Apple Store');
  const [checkoutAmount, setCheckoutAmount] = useState('1499.00');
  
  // Input fields for different gateways
  const [checkoutInputNumber, setCheckoutInputNumber] = useState('');
  const [checkoutInputCvv, setCheckoutInputCvv] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('joffytrophy@tiggybank.com');
  const [paypalPassword, setPaypalPassword] = useState('');

  // Create Card State
  const [newCardName, setNewCardName] = useState('');
  const [newCardNumber, setNewCardNumber] = useState('4532 8821 0034 5512');
  const [newCardTheme, setNewCardTheme] = useState<'teal' | 'slate' | 'red' | 'gold' | 'purple'>('teal');

  const [syncAmount, setSyncAmount] = useState('500.00');

  const currentCard = cards[activeIndex] || cards[0];

  const handleCreate = () => {
    if (!newCardName) return;
    if (!isValidLuhn(newCardNumber)) {
      alert("Institutional Reject: Invalid Luhn Checksum.");
      return;
    }
    onAction('create_card', { name: newCardName, theme: newCardTheme, number: newCardNumber });
    setShowCreateModal(false);
    setNewCardName('');
  };

  const handleLoad = () => {
    const amt = parseFloat(syncAmount);
    if (isNaN(amt) || amt <= 0) return;
    onAction('sync_vault_to_card', { cardId: currentCard.id, amount: amt });
    setShowSyncModal(false);
  };

  const handleCheckoutSubmit = async () => {
    // Basic validation based on gateway
    if (checkoutGateway !== 'paypal') {
      if (checkoutInputNumber.replace(/\s/g, '') !== currentCard.cardNumber.replace(/\s/g, '')) {
        alert("Terminal Rejection: Node Mismatch.");
        return;
      }
      if (checkoutInputCvv !== currentCard.cvv) {
        alert("Terminal Rejection: Security Code Error.");
        return;
      }
    } else {
      if (!paypalEmail.includes('@') || paypalPassword.length < 4) {
        alert("PayPal Rejection: Authentication Failure.");
        return;
      }
    }

    setCheckoutStep('processing');
    await new Promise(r => setTimeout(r, 2000));
    
    onAction('card_payment', { 
      cardId: currentCard.id, 
      merchant: checkoutMerchant, 
      amount: parseFloat(checkoutAmount),
      gateway: checkoutGateway
    });
    
    setCheckoutStep('success');
    setTimeout(() => {
      setShowCheckoutModal(false);
      setCheckoutStep('gateway');
    }, 2000);
  };

  const openSyncForCard = (index: number) => {
    setActiveIndex(index);
    setIsFlipped(false);
    setShowSyncModal(true);
  };

  const startCheckout = () => {
    setCheckoutStep('gateway');
    setShowCheckoutModal(true);
  };

  return (
    <div className="space-y-8 pb-10">
      <header className="flex justify-between items-center px-1">
        <div>
          <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">Node Inventory</h2>
          <p className="text-[10px] text-teal-400 font-bold uppercase tracking-widest">Mainnet Node Management</p>
        </div>
        <button onClick={() => setShowCreateModal(true)} className="p-3 bg-teal-500/10 text-teal-400 rounded-2xl border border-teal-500/20">
          <Plus className="w-5 h-5" />
        </button>
      </header>

      {/* 3D Card Display */}
      <div className="relative h-64 w-full flex items-center justify-center perspective-1000">
         <div className={`relative w-80 h-56 transition-all duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            <div 
              onClick={() => setIsFlipped(true)}
              className={`absolute inset-0 backface-hidden rounded-[2.5rem] p-8 flex flex-col justify-between shadow-2xl border border-white/10 cursor-pointer 
                ${currentCard.theme === 'purple' ? 'bg-indigo-700' : currentCard.theme === 'slate' ? 'bg-slate-800' : 'bg-teal-600'}
              `}
            >
              <div className="flex justify-between items-start">
                 <div className="bg-white/20 px-3 py-1 rounded text-[10px] font-black text-white uppercase italic tracking-tighter">Live Node</div>
                 <Wifi className="w-5 h-5 text-white/40" />
              </div>
              <div>
                 <p className="text-[8px] font-black uppercase tracking-widest text-white/50 mb-1">Current Liquidity</p>
                 <p className="text-4xl font-black text-white italic tracking-tighter">${currentCard.balance.toLocaleString()}</p>
              </div>
              <div className="flex justify-between items-end font-mono text-xs text-white/90">
                <span>{showCardNumber ? currentCard.cardNumber : `•••• •••• •••• ${currentCard.last4}`}</span>
                <span className="text-[8px] uppercase">Exp: {currentCard.expiry}</span>
              </div>
            </div>

            <div 
              onClick={() => setIsFlipped(false)}
              className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-100 rounded-[2.5rem] p-8 flex flex-col justify-between shadow-2xl border cursor-pointer text-slate-900"
            >
              <div className="h-10 bg-slate-900 -mx-8"></div>
              <div className="flex justify-end pr-4">
                 <div className="bg-slate-200 px-4 py-2 font-mono text-sm shadow-inner rounded">{currentCard.cvv}</div>
              </div>
              <p className="text-[8px] text-slate-400 font-black uppercase tracking-[0.3em] text-right">Provisioned Element v3.1</p>
            </div>
         </div>
      </div>

      {/* Global Actions */}
      <div className="grid grid-cols-2 gap-4">
         <button onClick={() => setShowSyncModal(true)} className="p-4 rounded-2xl glass border-white/5 flex flex-col items-center gap-2 group hover:bg-teal-500/5">
           <RefreshCw className="w-6 h-6 text-teal-400" />
           <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Sync Vault Funds</span>
         </button>
         <button onClick={startCheckout} className="p-4 rounded-2xl glass border-white/5 flex flex-col items-center gap-2 group hover:bg-teal-500/5">
           <ShoppingCart className="w-6 h-6 text-teal-400" />
           <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Online Checkout</span>
         </button>
      </div>

      {/* Node Inventory List */}
      <div className="space-y-4">
         <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 px-1">Active Production Nodes</h3>
         <div className="space-y-3">
            {cards.map((card, idx) => (
               <div key={card.id} className="p-5 rounded-3xl glass border border-white/5 flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                     <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border border-white/10 ${card.theme === 'purple' ? 'bg-purple-600/20 text-purple-400' : 'bg-teal-500/20 text-teal-400'}`}>
                           <CreditCard className="w-6 h-6" />
                        </div>
                        <div>
                           <p className="text-sm font-black text-white uppercase italic leading-none mb-1">{card.name}</p>
                           <p className="text-[10px] font-mono text-slate-500">{card.cardNumber}</p>
                        </div>
                     </div>
                     <div className="text-right">
                        <p className="text-lg font-black text-white italic">${card.balance.toLocaleString()}</p>
                        <span className="text-[8px] font-bold text-teal-500 uppercase tracking-widest">Connected</span>
                     </div>
                  </div>
                  <button 
                     onClick={() => openSyncForCard(idx)}
                     className="w-full py-3 bg-teal-500 text-slate-950 rounded-xl flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest"
                  >
                     <RefreshCw className="w-4 h-4" /> Sync Vault Funds
                  </button>
               </div>
            ))}
         </div>
      </div>

      <AnimatePresence>
        {showCheckoutModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1600] bg-slate-950/98 flex items-center justify-center p-6 backdrop-blur-3xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-sm glass rounded-[3rem] p-10 space-y-8 relative border-teal-500/30 shadow-2xl overflow-hidden"
            >
              <button onClick={() => setShowCheckoutModal(false)} className="absolute top-10 right-10 text-slate-500 z-50 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
              
              <AnimatePresence mode="wait">
                {checkoutStep === 'gateway' && (
                  <motion.div 
                    key="gateway"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-8"
                  >
                    <div className="text-center space-y-2">
                       <div className="w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center mx-auto border border-teal-500/20">
                         <Globe className="w-8 h-8 text-teal-400" />
                       </div>
                       <h3 className="text-2xl font-black italic uppercase text-white tracking-tighter">Checkout Terminal</h3>
                       <p className="text-[10px] text-teal-500/80 font-black uppercase tracking-[0.3em]">Select Settlement Rail</p>
                    </div>
                    
                    <div className="space-y-4">
                       <button 
                         onClick={() => { setCheckoutGateway('terminal'); setCheckoutStep('details'); }}
                         className="w-full p-6 bg-slate-900 border border-white/5 rounded-3xl flex items-center gap-4 hover:border-teal-500/50 transition-all group hover:bg-slate-800/50"
                       >
                         <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform">
                           <Terminal className="w-6 h-6" />
                         </div>
                         <div className="text-left">
                            <p className="text-sm font-black text-white uppercase italic">Direct Node</p>
                            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Protocol-Level Transfer</p>
                         </div>
                       </button>

                       <button 
                         onClick={() => { setCheckoutGateway('stripe'); setCheckoutStep('details'); }}
                         className="w-full p-6 bg-slate-900 border border-white/5 rounded-3xl flex items-center gap-4 hover:border-blue-500/50 transition-all group hover:bg-slate-800/50"
                       >
                         <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                           <StripeIcon className="w-6 h-6" />
                         </div>
                         <div className="text-left">
                            <p className="text-sm font-black text-white uppercase italic">Stripe Elemental</p>
                            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">High-Fidelity Gateway Simulation</p>
                         </div>
                       </button>

                       <button 
                         onClick={() => { setCheckoutGateway('paypal'); setCheckoutStep('details'); }}
                         className="w-full p-6 bg-slate-900 border border-white/5 rounded-3xl flex items-center gap-4 hover:border-amber-500/50 transition-all group hover:bg-slate-800/50"
                       >
                         <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                           <PayPalIcon className="w-6 h-6" />
                         </div>
                         <div className="text-left">
                            <p className="text-sm font-black text-white uppercase italic">PayPal Smart Pay</p>
                            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Secure Account Handshake</p>
                         </div>
                       </button>
                    </div>
                  </motion.div>
                )}

                {checkoutStep === 'details' && (
                  <motion.div 
                    key="details"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3">
                      <button onClick={() => setCheckoutStep('gateway')} className="p-2 text-slate-500 hover:text-white transition-colors">
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <div>
                        <h3 className="text-xl font-black italic uppercase text-white leading-none">
                          {checkoutGateway === 'stripe' ? 'Stripe Elements' : checkoutGateway === 'paypal' ? 'PayPal Smart Checkout' : 'Protocol Node'}
                        </h3>
                        <p className="text-[8px] text-teal-500 font-black uppercase tracking-widest">Auth Level: Nexus Prime</p>
                      </div>
                    </div>

                    <div className="p-5 bg-white/5 rounded-3xl border border-white/5 space-y-4">
                       <div className="flex justify-between items-center">
                          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Order Amount</span>
                          <span className="text-xl font-black text-teal-400 italic">${checkoutAmount}</span>
                       </div>
                       <div className="h-px bg-white/5 w-full"></div>
                       <div className="flex justify-between items-center">
                          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Merchant</span>
                          <span className="text-sm font-bold text-white">{checkoutMerchant}</span>
                       </div>
                    </div>

                    {checkoutGateway === 'paypal' ? (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-500 uppercase px-1">PayPal ID</label>
                          <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500 group-focus-within:scale-110 transition-transform" />
                            <input 
                              type="email" 
                              value={paypalEmail} 
                              onChange={e => setPaypalEmail(e.target.value)}
                              className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 pl-12 text-sm text-white outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all" 
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-500 uppercase px-1">Institutional Password</label>
                          <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500 group-focus-within:scale-110 transition-transform" />
                            <input 
                              type="password" 
                              value={paypalPassword} 
                              onChange={e => setPaypalPassword(e.target.value)}
                              placeholder="••••••••"
                              className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 pl-12 text-sm text-white outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 transition-all" 
                            />
                          </div>
                        </div>
                        <div className="flex items-center gap-2 px-1">
                          <ShieldCheck className="w-3 h-3 text-amber-500" />
                          <span className="text-[8px] text-slate-500 font-bold uppercase">Encrypted by PayPal OneTouch Protocol</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-500 uppercase px-1">Card Tokenization</label>
                          <div className="relative group">
                            <CreditCard className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 group-focus-within:scale-110 transition-transform ${checkoutGateway === 'stripe' ? 'text-blue-500' : 'text-teal-400'}`} />
                            <input 
                              type="text" 
                              value={checkoutInputNumber} 
                              onChange={e => setCheckoutInputNumber(e.target.value)}
                              placeholder="0000 0000 0000 0000"
                              className={`w-full bg-slate-900 border border-white/10 rounded-2xl p-4 pl-12 text-xs font-mono text-white outline-none transition-all ${checkoutGateway === 'stripe' ? 'focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20' : 'focus:border-teal-400 focus:ring-1 focus:ring-teal-400/20'}`} 
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[9px] font-black text-slate-500 uppercase px-1">Expiry</label>
                            <input 
                              type="text" 
                              placeholder="MM/YY"
                              className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 text-xs font-mono text-white outline-none focus:border-white/20 transition-all" 
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[9px] font-black text-slate-500 uppercase px-1">CVV / Security</label>
                            <input 
                              type="password" 
                              value={checkoutInputCvv} 
                              onChange={e => setCheckoutInputCvv(e.target.value)}
                              maxLength={3}
                              placeholder="•••"
                              className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 text-xs font-mono text-white outline-none focus:border-white/20 transition-all" 
                            />
                          </div>
                        </div>
                        <div className="flex items-center gap-2 px-1">
                          <Fingerprint className={`w-3 h-3 ${checkoutGateway === 'stripe' ? 'text-blue-500' : 'text-teal-400'}`} />
                          <span className="text-[8px] text-slate-500 font-bold uppercase">{checkoutGateway === 'stripe' ? 'Stripe Radar Anti-Fraud Active' : 'AES-256 AES Hardware Encrypted'}</span>
                        </div>
                      </div>
                    )}

                    <button 
                      onClick={handleCheckoutSubmit} 
                      className={`w-full py-5 rounded-3xl font-black uppercase text-[10px] tracking-[0.3em] transition-all shadow-xl shadow-black/40 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95
                        ${checkoutGateway === 'stripe' ? 'bg-blue-600 text-white' : checkoutGateway === 'paypal' ? 'bg-amber-500 text-slate-900' : 'bg-teal-500 text-slate-950'}
                      `}
                    >
                      {checkoutGateway === 'paypal' ? (
                        <>Authorize PayPal Smart Pay <PayPalIcon className="w-4 h-4" /></>
                      ) : (
                        <>Execute Payment <Zap className="w-4 h-4" /></>
                      )}
                    </button>
                  </motion.div>
                )}

                {checkoutStep === 'processing' && (
                  <motion.div 
                    key="processing"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    className="py-20 flex flex-col items-center space-y-6"
                  >
                    <div className="relative">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        className={`w-16 h-16 rounded-full border-4 border-t-transparent ${checkoutGateway === 'stripe' ? 'border-blue-500' : checkoutGateway === 'paypal' ? 'border-amber-500' : 'border-teal-400'}`}
                      />
                      <div className="absolute inset-0 blur-xl opacity-20 bg-current"></div>
                    </div>
                    <div className="text-center space-y-2">
                       <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white">Handshaking Gateways...</p>
                       <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{checkoutGateway === 'stripe' ? 'Stripe API 2024-04-10 Secure Tunnel' : checkoutGateway === 'paypal' ? 'PayPal Identity Relay Active' : 'Internal Node Consensus Propagation'}</p>
                    </div>
                  </motion.div>
                )}

                {checkoutStep === 'success' && (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-20 flex flex-col items-center space-y-8"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 10, stiffness: 100 }}
                      className={`w-20 h-20 rounded-full flex items-center justify-center border-4 ${checkoutGateway === 'stripe' ? 'border-blue-500 bg-blue-500/10' : checkoutGateway === 'paypal' ? 'border-amber-500 bg-amber-500/10' : 'border-teal-400 bg-teal-400/10'}`}
                    >
                      <CheckCircle2 className={`w-10 h-10 ${checkoutGateway === 'stripe' ? 'text-blue-500' : checkoutGateway === 'paypal' ? 'text-amber-500' : 'text-teal-400'}`} />
                    </motion.div>
                    <div className="text-center space-y-1">
                      <h4 className="text-3xl font-black uppercase italic text-white tracking-tighter leading-none">Transaction Settled</h4>
                      <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Reference ID: TB-{Math.random().toString(36).substring(7).toUpperCase()}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 w-full text-center">
                       <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Receipt Transmitted to</p>
                       <p className="text-xs font-bold text-white">{paypalEmail}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sync Modal */}
      {showSyncModal && (
        <div className="fixed inset-0 z-[1600] bg-slate-950/98 flex items-center justify-center p-6 backdrop-blur-3xl">
           <div className="w-full max-w-sm glass rounded-[3rem] p-10 space-y-8 relative border-teal-500/30">
              <button onClick={() => setShowSyncModal(false)} className="absolute top-10 right-10 text-slate-500"><X className="w-6 h-6" /></button>
              <div className="text-center space-y-2">
                 <RefreshCw className="w-12 h-12 text-teal-400 mx-auto" />
                 <h3 className="text-2xl font-black italic uppercase text-white">Vault Settlement</h3>
                 <p className="text-[10px] text-teal-500 font-black uppercase tracking-widest">Provisioning Node {currentCard.last4}</p>
              </div>
              <div className="space-y-6">
                 <input 
                   type="number" value={syncAmount} onChange={e => setSyncAmount(e.target.value)} 
                   className="w-full bg-slate-900 border border-white/10 rounded-2xl p-6 text-3xl font-black text-white text-center italic outline-none" 
                 />
                 <button onClick={handleLoad} className="w-full py-5 bg-teal-500 text-slate-950 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px]">Commit Sync</button>
              </div>
           </div>
        </div>
      )}

      {/* Create Card Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[1600] bg-slate-950/98 flex items-center justify-center p-6 backdrop-blur-3xl">
           <div className="w-full max-w-sm glass rounded-[3rem] p-10 space-y-8 relative border-teal-500/30">
              <button onClick={() => setShowCreateModal(false)} className="absolute top-10 right-10 text-slate-500"><X className="w-6 h-6" /></button>
              <div className="text-center space-y-2">
                 <Plus className="w-12 h-12 text-teal-400 mx-auto" />
                 <h3 className="text-2xl font-black italic uppercase text-white">Provision Node</h3>
                 <p className="text-[10px] text-teal-500 font-black uppercase tracking-widest">Create Production Asset</p>
              </div>
              <div className="space-y-4">
                 <input 
                   type="text" placeholder="Node Name" value={newCardName} onChange={e => setNewCardName(e.target.value)}
                   className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 text-white outline-none" 
                 />
                 <input 
                   type="text" placeholder="Card Number" value={newCardNumber} onChange={e => setNewCardNumber(e.target.value)}
                   className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 font-mono text-white outline-none" 
                 />
                 <div className="flex gap-2">
                   {(['teal', 'slate', 'red', 'gold', 'purple'] as const).map(t => (
                     <button 
                       key={t} onClick={() => setNewCardTheme(t)}
                       className={`w-8 h-8 rounded-full border-2 ${newCardTheme === t ? 'border-white' : 'border-transparent'} 
                         ${t === 'teal' ? 'bg-teal-600' : t === 'slate' ? 'bg-slate-800' : t === 'red' ? 'bg-red-600' : t === 'gold' ? 'bg-amber-500' : 'bg-purple-600'}`}
                     />
                   ))}
                 </div>
                 <button onClick={handleCreate} className="w-full py-5 bg-teal-500 text-slate-950 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px]">Deploy Node</button>
              </div>
           </div>
        </div>
      )}

      <style>{`.perspective-1000 { perspective: 1000px; } .preserve-3d { transform-style: preserve-3d; } .backface-hidden { backface-visibility: hidden; } .rotate-y-180 { transform: rotateY(180deg); }`}</style>
    </div>
  );
};

export default CardManager;
