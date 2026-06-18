
export const MASTER_CARD_NUMBER = '5143 4051 0181 1154';

export interface NexusModule {
  id: string;
  name: string;
  status: 'locked' | 'operational';
  requiresHandshake: boolean;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'loss_routing' | 'payout' | 'nexus_sync' | 'card_payment' | 'card_reload' | 'treasury_sync' | 'contract_deploy' | 'credit_draw' | 'credit_repay' | 'tron_sync' | 'paypal_payment' | 'paypal_invoice' | 'paypal_payout' | 'god_mode_activation' | 'savequest_reward' | 'paypal_bank_transfer' | 'paypal_accept_payment' | 'paypal_withdrawal' | 'blockonomics_withdrawal' | 'mt_ledger_sync' | 'mt_ach_transfer' | 'mt_wire_transfer' | 'mt_rtp_payment' | 'god_mode_qr_spend' | 'kraken_withdrawal';
  amount: number;
  description: string;
  timestamp: Date;
  status: 'completed' | 'pending' | 'failed';
  cardLast4?: string;
  source?: 'vault' | 'paypal' | 'ledger' | 'card' | 'vazty_treasury' | 'credit_line' | 'tron_treasury' | 'god_mode_rail' | 'paypal_bank' | 'blockonomics_btc' | 'modern_treasury' | 'merchant_terminal' | 'kraken_exchange';
  txHash?: string;
  recipientEmail?: string;
  btcAddress?: string;
  idempotencyKey?: string;
  merchantId?: string;
}

export interface TreasuryState {
  ethBalance: string;
  solBalance: string;
  tronBalance: string;
  usdTotal: string;
  deployedContracts: Array<{
    address: string;
    symbol: string;
    chain: string;
    deployTx: string;
  }>;
}

export interface Card {
  id: string;
  name: string;
  cardNumber: string;
  last4: string;
  cvv: string;
  balance: number;
  expiry: string;
  type: 'virtual' | 'physical';
  status: 'active' | 'frozen';
  isSamsungEnrolled?: boolean;
  isGoogleEnrolled?: boolean;
  isGiftCard?: boolean;
  isApproved?: boolean;
  isMasterNode?: boolean;
  isVoucher?: boolean;
  isGodModePass?: boolean;
  ticker?: string; // e.g., 'SOL' or 'BTC'
  theme?: 'teal' | 'slate' | 'red' | 'gold' | 'obsidian_gold' | 'purple';
}

export interface UserState {
  balance: number;
  paypalBalance: number;
  merchantBalance: number;
  savingsBalance: number;
  loreLevel: number;
  isNexusPrime: boolean;
  isPayPalLinked: boolean;
  paypalEmail: string;
  isPayPalBankReady: boolean;
  isTronConnected: boolean;
  isGodMode: boolean;
  cards: Card[];
  transactions: Transaction[];
  treasury: TreasuryState;
  authToken?: string;
  apiStatus: 'online' | 'offline' | 'connecting' | 'simulated';
  isSimulationMode: boolean;
  contributorWallet: string;
  creditLimit: number;
  creditUsed: number;
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  CARDS = 'cards',
  LORE = 'lore',
  AUDIT = 'audit'
}
