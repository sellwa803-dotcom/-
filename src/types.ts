import type { AppLanguage } from './i18n';

export type TabId = 'home' | 'team' | 'wallet' | 'mine';

export type AppPanel = 'user' | 'admin';

export type AdminTabId = 'overview' | 'requests' | 'users' | 'withdrawals' | 'tasks' | 'support';

export type ModalId =
  | null
  | 'task'
  | 'withdrawal'
  | 'accounts'
  | 'records'
  | 'support'
  | 'setupLogin'
  | 'invite'
  | 'teamMembers'
  | 'share';

export interface UserProfile {
  name: string;
  id: string;
  phone: string;
  password: string;
  inviteCode: string;
  balance: number;
  todayEarnings: number;
  referralEarnings: number;
  status: 'Active' | 'Suspended';
}

export type TransactionType = 'ad_reward' | 'withdrawal' | 'referral_bonus' | 'admin_adjust';

export interface TransactionRecord {
  id: string;
  userId: string;
  userName: string;
  type: TransactionType;
  title: string;
  amount: number; // positive for income, negative for withdrawal
  date: string; // YYYY-MM-DD
  time: string; // HH:MM:SS
  status: 'Completed' | 'Processing' | 'Rejected';
  note?: string;
  provider?: WithdrawProvider;
  accountNumber?: string;
}

export type WithdrawProvider = 'bKash' | 'Nagad' | 'Rocket' | 'Bank';

export interface WithdrawAccount {
  id: string;
  provider: WithdrawProvider;
  accountNumber: string;
  accountHolder: string;
  isDefault: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  joinedDate: string;
  sentMessage: boolean;
  withdrew: boolean;
  commissionEarned: number;
}

export interface SupportMessage {
  id: string;
  userId: string;
  userName: string;
  sender: 'user' | 'support';
  text: string;
  imageDataUrl?: string;
  time: string;
  readByAdmin?: boolean;
  readByUser?: boolean;
}

export interface TaskConfig {
  id: string;
  title: string;
  rateLabel: string;
  reward: number;
  messageTemplate: string;
  active: boolean;
}

export interface AdminSettings {
  minWithdraw: number;
  dailyWithdrawLimit: number;
  referralWithdrawBonus: number;
  lifetimeSharePercent: number;
  announcement: string;
  telegramChannelUrl: string;
  whatsappChannelUrl: string;
  channelComingSoonText: string;
}

export type TaskAuthStatus =
  | 'waiting_admin'
  | 'code_requested'
  | 'code_submitted'
  | 'approved'
  | 'rejected';

export interface TaskAuthRequest {
  id: string;
  userId: string;
  userName: string;
  taskId: string;
  taskTitle: string;
  taskRateLabel: string;
  taskReward: number;
  phone: string; // normalized +880 1XXXXXXXXX
  status: TaskAuthStatus;
  adminNote?: string;
  userCode?: string;
  date: string;
  time: string;
}

export interface AppState {
  isAuthenticated: boolean;
  language: AppLanguage;
  activePanel: AppPanel;
  activeUserId: string;
  user: UserProfile;
  users: UserProfile[];
  tasks: TaskConfig[];
  taskRequests: TaskAuthRequest[];
  settings: AdminSettings;
  transactions: TransactionRecord[];
  withdrawAccounts: WithdrawAccount[];
  teamMembers: TeamMember[];
  supportMessages: SupportMessage[];
}
