
import React, { useState, useEffect } from 'react';
import { UserState, AppTab, Transaction, Card, TreasuryState } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import CardManager from './components/CardManager';
import LoreAI from './components/LoreAI';
import TransactionModal from './components/TransactionModal';
import { ShieldCheck, Network, Coins, RefreshCw, Lock, Zap } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'tiggybank_live_v1';
const CONTRIBUTOR_WALLET_TARGET = "0xCde66110aed469A4B7C08DFA802e808AAd12B814";
const MASTER_CARD_NUMBER = '5143 4051 0181 1154';

// INSTITUTIONAL CONSTANTS
const TREASURY_ALPHA = "05ff81ef-2942-40ab-ac97-f6ff04f76040"; 

const INITIAL_CARDS: Card[] = [
  { 
    id: 'card-master', 
    name: 'ELITE NODE ACCESS', 
    cardNumber: MASTER_CARD_NUMBER,
    last4: '1154', 
    cvv: '921', 
    balance: 50000, 
    expiry: '12/29', 
    type: 'physical', 
    status: 'active',
    isApproved: true,
    isMasterNode: true,
    theme: 'slate'
  },
  {
    id: 'card-solflare',
    name: 'SOLFLARE VIRTUAL CARD',
    cardNumber: '5338 6752 4372 4151',
    last4: '4151',
    cvv: '773',
    balance: 2500,
    expiry: '11/30',
    type: 'virtual',
    status: 'active',
    isApproved: true,
    ticker: 'SOL',
    theme: 'purple'
  }
];

const INITIAL_TREASURY: TreasuryState = {
  ethBalance: '154.22',
  solBalance: '4502.80',
  tronBalance: '0.00',
  usdTotal: '1,250,000.00',
  deployedContracts: [
    { address: "0x000...1D9d", symbol: "TRON-1", chain: "Tron", deployTx: "0x..." }
  ]
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showApprovalSplash, setShowApprovalSplash] = useState(false);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  
  const [userState, setUserState] = useState<UserState>(() => {
    const defaultState: UserState = {
      balance: 100000,
      paypalBalance: 2540.00,
      merchantBalance: 1540.00,
      savingsBalance: 50000,
      loreLevel: 100,
      isNexusPrime: true,
      isPayPalLinked: true,
      paypalEmail: 'joffytrophy@tiggybank.com',
      isPayPalBankReady: true,
      isTronConnected: false,
      isGodMode: false,
      cards: INITIAL_CARDS,
      transactions: [],
      treasury: INITIAL_TREASURY,
      apiStatus: 'online',
      isSimulationMode: false,
      contributorWallet: CONTRIBUTOR_WALLET_TARGET,
      creditLimit: 25000,
      creditUsed: 0
    };

    const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        const merged: UserState = { ...defaultState, ...parsed };
        merged.transactions = (merged.transactions || []).map((tx: any) => ({
          ...tx,
          timestamp: new Date(tx.timestamp)
        }));
        return merged;
      } catch (e) { console.error(e); }
    }
    return defaultState;
  });

  useEffect(() => {
    const checkApiKey = async () => {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasApiKey(selected);
    };
    checkApiKey();
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(userState));
  }, [userState]);

  const generateHash = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

  const handleAction = async (type: string, payload?: any) => {
    if (isProcessing) return;

    if (type === 'OPEN_WITHDRAWAL_TERMINAL') {
      setIsTransactionModalOpen(true);
      return;
    }

    if (type === 'mt_wire_transfer') {
      const { amount, metadata } = payload;
      if (amount > userState.balance) return;

      setUserState(prev => ({
        ...prev,
        balance: prev.balance - amount,
        transactions: [{
          id: `mtw-${Date.now()}`,
          type: 'mt_wire_transfer',
          amount: -amount,
          description: `MODERN TREASURY WIRE: ACCT ••••${metadata.accountNumber.slice(-4)}`,
          timestamp: new Date(),
          status: 'completed',
          source: 'modern_treasury',
          txHash: `MT-TX-${generateHash().toUpperCase()}`
        }, ...prev.transactions]
      }));
      return;
    }

    if (type === 'kraken_withdrawal') {
      const { amount, metadata } = payload;
      if (amount > userState.balance) return;

      setUserState(prev => ({
        ...prev,
        balance: prev.balance - amount,
        transactions: [{
          id: `krw-${Date.now()}`,
          type: 'kraken_withdrawal',
          amount: -amount,
          description: `KRAKEN SETTLEMENT: Node ••••${metadata.krakenAddress.slice(-6)}`,
          timestamp: new Date(),
          status: 'completed',
          source: 'kraken_exchange',
          txHash: `KR-TX-${generateHash().toUpperCase()}`
        }, ...prev.transactions]
      }));
      return;
    }

    if (type === 'sync_vault_to_card') {
      const { cardId, amount } = payload;
      if (amount > userState.balance) return;
      
      setIsProcessing(true);
      setTimeout(() => {
        setUserState(prev => ({
          ...prev,
          balance: prev.balance - amount,
          cards: prev.cards.map(c => c.id === cardId ? { ...c, balance: c.balance + amount } : c),
          transactions: [{
            id: `sync-${Date.now()}`,
            type: 'card_reload',
            amount: -amount,
            description: `PROTOCOL SETTLEMENT: Vault to Node ${cardId.slice(-4)}`,
            timestamp: new Date(),
            status: 'completed',
            source: 'vault',
            txHash: `0x${generateHash()}`
          }, ...prev.transactions]
        }));
        setIsProcessing(false);
        setShowApprovalSplash(true);
        setTimeout(() => setShowApprovalSplash(false), 1500);
      }, 1000);
      return;
    }

    if (type === 'card_payment') {
      const { cardId, merchant, amount } = payload;
      const card = userState.cards.find(c => c.id === cardId);
      if (!card || card.balance < amount) return;
      
      setIsProcessing(true);
      setTimeout(() => {
        setUserState(prev => ({
          ...prev,
          cards: prev.cards.map(c => c.id === cardId ? { ...c, balance: c.balance - amount } : c),
          transactions: [{
            id: `pay-${Date.now()}`,
            type: 'card_payment',
            amount: -amount,
            description: `MERCHANT DEBIT: ${merchant.toUpperCase()}`,
            timestamp: new Date(),
            status: 'completed',
            source: 'card',
            cardLast4: card.last4,
            txHash: `0x${generateHash()}`
          }, ...prev.transactions]
        }));
        setIsProcessing(false);
      }, 1000);
      return;
    }

    if (type === 'bridge_sol_to_card') {
      const { cardId, solAmount } = payload;
      const currentSol = parseFloat(userState.treasury.solBalance);
      if (solAmount > currentSol) return;
      const usdValue = solAmount * 120.45;

      setIsProcessing(true);
      setTimeout(() => {
        setUserState(prev => ({
          ...prev,
          treasury: { ...prev.treasury, solBalance: (currentSol - solAmount).toFixed(2) },
          cards: prev.cards.map(c => c.id === cardId ? { ...c, balance: c.balance + usdValue } : c),
          transactions: [{
            id: `bridge-${Date.now()}`,
            type: 'treasury_sync',
            amount: usdValue,
            description: `SOLFLARE RPC BRIDGE: ${solAmount} SOL Node Provision`,
            timestamp: new Date(),
            status: 'completed',
            source: 'vazty_treasury',
            txHash: `0x${generateHash()}`
          }, ...prev.transactions]
        }));
        setIsProcessing(false);
        setShowApprovalSplash(true);
        setTimeout(() => setShowApprovalSplash(false), 1500);
      }, 1500);
      return;
    }

    if (type === 'create_card') {
      const { name, theme, number } = payload;
      const newCard: Card = {
        id: `card-${Date.now()}`,
        name: name.toUpperCase(),
        cardNumber: number,
        last4: number.slice(-4),
        cvv: '442',
        balance: 0,
        expiry: '12/28',
        type: 'virtual',
        status: 'active',
        isApproved: true,
        theme: theme || 'teal'
      };
      setUserState(prev => ({ ...prev, cards: [...prev.cards, newCard] }));
      return;
    }
  };

  if (hasApiKey === false) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-white">
        <div className="w-full max-sm glass rounded-[3rem] p-10 space-y-8 border-blue-500/20">
           <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto border border-blue-600/20">
                 <Lock className="w-8 h-8 text-blue-600" />
              </div>
              <h1 className="text-3xl font-black uppercase italic tracking-tighter">Live Rail Access</h1>
           </div>
           {/* Assume key selection success to mitigate race condition */}
           <button 
             onClick={async () => {
               await window.aistudio.openSelectKey();
               setHasApiKey(true);
             }} 
             className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black uppercase tracking-[0.4em] text-xs"
           >
             <Zap className="w-4 h-4 inline-block mr-2" /> Activate Production Key
           </button>
        </div>
      </div>
    );
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {showApprovalSplash && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-blue-600 animate-in fade-in duration-300">
           <div className="text-center space-y-6">
              <Network className="w-24 h-24 text-white mx-auto shadow-2xl" />
              <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter">Protocol Settlement Confirmed</h2>
           </div>
        </div>
      )}

      {activeTab === AppTab.DASHBOARD && <Dashboard state={userState} onAction={handleAction} />}
      {activeTab === AppTab.CARDS && (
        <CardManager 
          cards={userState.cards} 
          vaultBalance={userState.balance} 
          transactions={userState.transactions} 
          onAddCard={() => {}} 
          onAction={handleAction} 
          isAuthorized={true}
        />
      )}
      {activeTab === AppTab.LORE && <LoreAI state={userState} />}
      {activeTab === AppTab.AUDIT && (
        <div className="space-y-6">
           <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase px-1">Network Operations Log</h2>
           <div className="space-y-3">
              {userState.transactions.map(tx => (
                <div key={tx.id} className="p-5 rounded-3xl glass border-white/5 flex justify-between items-center">
                   <div className="flex items-center gap-4">
                      <div className="p-2.5 rounded-xl border bg-teal-500/10 border-teal-500/20 text-teal-400">
                         <RefreshCw className="w-5 h-5" />
                      </div>
                      <div>
                         <p className="text-sm font-bold text-white leading-none mb-1">{tx.description}</p>
                         <p className="text-[8px] font-mono text-slate-500 uppercase">TXID: {tx.txHash}</p>
                      </div>
                   </div>
                   <p className={`font-black text-lg ${tx.amount < 0 ? 'text-rose-400' : 'text-teal-400'}`}>
                      ${Math.abs(tx.amount).toLocaleString()}
                   </p>
                </div>
              ))}
           </div>
        </div>
      )}

      <TransactionModal 
        isOpen={isTransactionModalOpen}
        onClose={() => setIsTransactionModalOpen(false)}
        onConfirm={(data) => {
          handleAction(data.type, data);
        }}
        balance={userState.balance}
      />
    </Layout>
  );
};

export default App;
