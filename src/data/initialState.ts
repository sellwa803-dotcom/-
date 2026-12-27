import type { AdminSettings, AppState, TaskConfig, UserProfile } from '../types';

export const STORAGE_KEY = 'manipesa_app_state_v2';
const LEGACY_STORAGE_KEY = 'manipesa_app_state_v1';

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getCurrentTimeString(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

const DEFAULT_USER: UserProfile = {
  name: 'User454268',
  id: '454268',
  phone: '01881761452',
  password: 'password123',
  inviteCode: '454268',
  balance: 62,
  todayEarnings: 9,
  referralEarnings: 0,
  status: 'Active',
};

export const DEFAULT_TASKS: TaskConfig[] = [
  {
    id: 'task-whatsapp-main',
    title: 'WhatsApp Link Share Task',
    rateLabel: '৳300/কাজ',
    reward: 3,
    messageTemplate:
      'Join ManiPesa and earn daily rewards by sharing simple tasks! Register free: {{inviteLink}}',
    active: true,
  },
];

export const DEFAULT_SETTINGS: AdminSettings = {
  minWithdraw: 150,
  dailyWithdrawLimit: 3,
  referralWithdrawBonus: 50,
  lifetimeSharePercent: 10,
  announcement: '',
  telegramChannelUrl: '',
  whatsappChannelUrl: '',
  channelComingSoonText: 'এটি শীঘ্রই আসবে',
};

export const INITIAL_STATE: AppState = {
  isAuthenticated: true,
  language: 'en',
  activePanel: 'user',
  activeUserId: DEFAULT_USER.id,
  user: DEFAULT_USER,
  users: [DEFAULT_USER],
  tasks: DEFAULT_TASKS,
  taskRequests: [],
  settings: DEFAULT_SETTINGS,
  transactions: [
    {
      id: 'tx-1003',
      userId: DEFAULT_USER.id,
      userName: DEFAULT_USER.name,
      type: 'ad_reward',
      title: 'Advertisement Reward',
      amount: 3,
      date: '2026-12-26',
      time: '16:51:36',
      status: 'Completed',
      note: 'WhatsApp ad link task verified',
    },
    {
      id: 'tx-1002',
      userId: DEFAULT_USER.id,
      userName: DEFAULT_USER.name,
      type: 'ad_reward',
      title: 'Advertisement Reward',
      amount: 3,
      date: '2026-12-26',
      time: '16:46:40',
      status: 'Completed',
      note: 'WhatsApp ad link task verified',
    },
    {
      id: 'tx-1001',
      userId: DEFAULT_USER.id,
      userName: DEFAULT_USER.name,
      type: 'ad_reward',
      title: 'Advertisement Reward',
      amount: 3,
      date: '2026-12-26',
      time: '16:40:34',
      status: 'Completed',
      note: 'WhatsApp ad link task verified',
    },
  ],
  withdrawAccounts: [
    {
      id: 'acc-1',
      provider: 'bKash',
      accountNumber: '01881761452',
      accountHolder: 'User454268',
      isDefault: true,
    },
  ],
  teamMembers: [],
  supportMessages: [],
};

export function loadState(): AppState {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (!parsed || !parsed.user || !Array.isArray(parsed.transactions)) {
      return INITIAL_STATE;
    }

    const hydratedUser: UserProfile = {
      ...DEFAULT_USER,
      ...parsed.user,
      status: parsed.user.status === 'Suspended' ? 'Suspended' : 'Active',
    };

    const hydratedUsers: UserProfile[] =
      Array.isArray(parsed.users) && parsed.users.length > 0
        ? parsed.users.map((u) => ({
            ...DEFAULT_USER,
            ...u,
            status: u.status === 'Suspended' ? 'Suspended' : 'Active',
          }))
        : [hydratedUser];

    const hydratedTransactions = parsed.transactions.map((tx) => ({
      ...tx,
      userId: tx.userId || hydratedUser.id,
      userName: tx.userName || hydratedUser.name,
    }));

    const hydratedMessages = Array.isArray(parsed.supportMessages)
      ? parsed.supportMessages
          .filter((m) => m.id !== 'msg-1')
          .map((m) => ({
            ...m,
            userId: m.userId || hydratedUser.id,
            userName: m.userName || hydratedUser.name,
          }))
      : [];

    return {
      isAuthenticated: parsed.isAuthenticated ?? true,
      language: parsed.language === 'bn' ? 'bn' : 'en',
      activePanel: parsed.activePanel === 'admin' ? 'admin' : 'user',
      activeUserId: parsed.activeUserId || hydratedUser.id,
      user: hydratedUser,
      users: hydratedUsers,
      tasks:
        Array.isArray(parsed.tasks) && parsed.tasks.length > 0
          ? parsed.tasks
          : DEFAULT_TASKS,
      taskRequests: Array.isArray(parsed.taskRequests) ? parsed.taskRequests : [],
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings || {}),
        minWithdraw:
          parsed.settings?.minWithdraw && parsed.settings.minWithdraw !== 10
            ? parsed.settings.minWithdraw
            : DEFAULT_SETTINGS.minWithdraw,
        dailyWithdrawLimit:
          parsed.settings?.dailyWithdrawLimit || DEFAULT_SETTINGS.dailyWithdrawLimit,
      },
      transactions: hydratedTransactions,
      withdrawAccounts: Array.isArray(parsed.withdrawAccounts)
        ? parsed.withdrawAccounts
        : INITIAL_STATE.withdrawAccounts,
      teamMembers: Array.isArray(parsed.teamMembers) ? parsed.teamMembers : [],
      supportMessages: hydratedMessages,
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}
