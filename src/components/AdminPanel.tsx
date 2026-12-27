import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardList,
  ImagePlus,
  KeyRound,
  LayoutDashboard,
  MessageSquareMore,
  Plus,
  Search,
  Send,
  Shield,
  Trash2,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import type {
  AdminSettings,
  AdminTabId,
  SupportMessage,
  TaskAuthRequest,
  TaskConfig,
  TransactionRecord,
  UserProfile,
} from '../types';
import type { AppLanguage } from '../i18n';
import { compressChatImage } from '../utils/chatMedia';
import { ManiPesaLogo } from './Icons';
import { LanguageToggle } from './Navigation';

interface AdminPanelProps {
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  users: UserProfile[];
  transactions: TransactionRecord[];
  tasks: TaskConfig[];
  taskRequests: TaskAuthRequest[];
  settings: AdminSettings;
  supportMessages: SupportMessage[];
  onSwitchToUser: () => void;
  onAdjustBalance: (userId: string, delta: number, reason: string) => void;
  onToggleUserStatus: (userId: string) => void;
  onAddUser: (name: string, phone: string, initialBalance: number) => void;
  onApproveWithdrawal: (txId: string) => void;
  onRejectWithdrawal: (txId: string) => void;
  onRequestTaskCode: (requestId: string, note: string) => void;
  onApproveTaskRequest: (requestId: string) => void;
  onRejectTaskRequest: (requestId: string) => void;
  onAddTask: (task: Omit<TaskConfig, 'id'>) => void;
  onUpdateTask: (task: TaskConfig) => void;
  onDeleteTask: (taskId: string) => void;
  onUpdateSettings: (settings: AdminSettings) => void;
  onReplySupport: (text: string, targetUserId?: string, imageDataUrl?: string) => void;
  onMarkMessagesRead: () => void;
}

const ADMIN_TABS: { id: AdminTabId; labelEn: string; labelBn: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', labelEn: 'Overview', labelBn: 'ওভারভিউ', icon: LayoutDashboard },
  { id: 'requests', labelEn: 'Codes', labelBn: 'কোড', icon: KeyRound },
  { id: 'users', labelEn: 'Users', labelBn: 'ইউজার', icon: Users },
  { id: 'withdrawals', labelEn: 'Withdraw', labelBn: 'উইথড্র', icon: Wallet },
  { id: 'tasks', labelEn: 'Tasks', labelBn: 'টাস্ক', icon: ClipboardList },
  { id: 'support', labelEn: 'Inbox', labelBn: 'ইনবক্স', icon: MessageSquareMore },
];

export function AdminPanel({
  language,
  onChangeLanguage,
  users,
  transactions,
  tasks,
  taskRequests,
  settings,
  supportMessages,
  onSwitchToUser,
  onAdjustBalance,
  onToggleUserStatus,
  onAddUser,
  onApproveWithdrawal,
  onRejectWithdrawal,
  onRequestTaskCode,
  onApproveTaskRequest,
  onRejectTaskRequest,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onUpdateSettings,
  onReplySupport,
  onMarkMessagesRead,
}: AdminPanelProps) {
  const isBn = language === 'bn';
  const [activeTab, setActiveTab] = useState<AdminTabId>('overview');

  const withdrawals = transactions.filter((tx) => tx.type === 'withdrawal');
  const pendingWithdrawals = withdrawals.filter((tx) => tx.status === 'Processing');
  const pendingRequests = taskRequests.filter(
    (r) => r.status === 'waiting_admin' || r.status === 'code_submitted'
  );
  const unreadMessages = supportMessages.filter(
    (m) => m.sender === 'user' && m.readByAdmin === false
  );
  const totalBalance = users.reduce((sum, u) => sum + u.balance, 0);
  const totalPaidOut = withdrawals
    .filter((tx) => tx.status === 'Completed')
    .reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

  const handleSelectTab = (tab: AdminTabId) => {
    setActiveTab(tab);
    if (tab === 'support' && unreadMessages.length > 0) {
      onMarkMessagesRead();
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7F6] text-slate-900">
      {/* Desktop Admin Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:fixed lg:inset-y-0 lg:left-0 bg-[#073E36] text-white px-4 py-6 z-30">
        <div className="flex items-center gap-3 px-2 mb-6">
          <ManiPesaLogo className="w-9 h-9 bg-white/10 border-white/15" />
          <div className="min-w-0">
            <p className="text-[18px] font-semibold tracking-tight leading-tight">ManiPesa</p>
            <p className="text-[11px] text-emerald-200/80 font-normal">
              {isBn ? 'অ্যাডমিন প্যানেল' : 'Admin Panel'}
            </p>
          </div>
        </div>

        <nav aria-label="Admin navigation" className="space-y-1.5 flex-1">
          {ADMIN_TABS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`w-full h-11 px-3.5 rounded-xl flex items-center justify-between gap-3 text-[14px] transition-colors ${
                  active
                    ? 'bg-white/15 text-white font-medium'
                    : 'text-emerald-100/75 hover:bg-white/8 hover:text-white font-normal'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{isBn ? item.labelBn : item.labelEn}</span>
                </span>
                {item.id === 'requests' && pendingRequests.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#8A5CFF] text-white text-[11px] font-semibold tabular-nums">
                    {pendingRequests.length}
                  </span>
                )}
                {item.id === 'withdrawals' && pendingWithdrawals.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-semibold tabular-nums">
                    {pendingWithdrawals.length}
                  </span>
                )}
                {item.id === 'support' && unreadMessages.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#18C964] text-white text-[11px] font-semibold tabular-nums">
                    {unreadMessages.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="pt-3 mb-3 border-t border-white/10 flex items-center justify-between px-1">
          <span className="text-[12px] text-emerald-100/80">
            {isBn ? 'ভাষা' : 'Language'}
          </span>
          <LanguageToggle language={language} onChange={onChangeLanguage} variant="dark" />
        </div>

        <button
          type="button"
          onClick={onSwitchToUser}
          className="w-full h-11 px-3.5 rounded-xl bg-[#18C964] hover:bg-[#14B558] text-white text-[14px] font-medium flex items-center justify-center gap-2 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isBn ? 'ইউজার প্যানেল' : 'User Panel'}</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <div className="lg:pl-64 pb-24 lg:pb-10">
        {/* Top Header */}
        <header className="bg-[#08544A] text-white px-4 sm:px-6 py-4 flex items-center justify-between gap-2.5 lg:bg-white lg:text-slate-900 lg:border-b lg:border-slate-200/80 lg:sticky lg:top-0 lg:z-20">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/15 lg:bg-[#E9F7F4] flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-emerald-300 lg:text-[#0F8471]" />
            </div>
            <div className="min-w-0">
              <h1 className="text-[16px] sm:text-[17px] font-semibold truncate">
                {isBn ? 'অ্যাডমিন প্যানেল' : 'Admin Panel'}
              </h1>
              <p className="text-[12px] text-emerald-100/80 lg:text-slate-500 truncate">
                {(() => {
                  const found = ADMIN_TABS.find((t) => t.id === activeTab);
                  return found ? (isBn ? found.labelBn : found.labelEn) : '';
                })()}{' '}
                · {isBn ? 'লাইভ সিঙ্ক' : 'Live synced'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="lg:hidden">
              <LanguageToggle language={language} onChange={onChangeLanguage} variant="dark" />
            </div>
            <div className="hidden lg:block">
              <LanguageToggle language={language} onChange={onChangeLanguage} variant="light" />
            </div>
            <button
              type="button"
              onClick={onSwitchToUser}
              className="h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-lg sm:rounded-xl bg-white/15 hover:bg-white/25 lg:bg-[#E9F7F4] lg:hover:bg-[#D5F0EA] text-white lg:text-[#0F8471] text-[12px] sm:text-[13px] font-medium flex items-center gap-1 whitespace-nowrap shrink-0 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>{isBn ? 'ইউজার' : 'User Panel'}</span>
            </button>
          </div>
        </header>

        <div className="px-4 sm:px-6 pt-5 lg:max-w-5xl lg:mx-auto lg:px-8 space-y-5">
          {activeTab === 'overview' && (
            <OverviewTab
              isBn={isBn}
              userCount={users.length}
              totalBalance={totalBalance}
              pendingWithdrawals={pendingWithdrawals}
              unreadMessages={unreadMessages}
              totalPaidOut={totalPaidOut}
              activeTasksCount={tasks.filter((t) => t.active).length}
              recentTransactions={transactions.slice(0, 6)}
              onApproveWithdrawal={onApproveWithdrawal}
              onRejectWithdrawal={onRejectWithdrawal}
              onGoTab={handleSelectTab}
            />
          )}

          {activeTab === 'requests' && (
            <RequestsTab
              isBn={isBn}
              taskRequests={taskRequests}
              onRequestTaskCode={onRequestTaskCode}
              onApproveTaskRequest={onApproveTaskRequest}
              onRejectTaskRequest={onRejectTaskRequest}
            />
          )}

          {activeTab === 'users' && (
            <UsersTab
              isBn={isBn}
              users={users}
              onAdjustBalance={onAdjustBalance}
              onToggleUserStatus={onToggleUserStatus}
              onAddUser={onAddUser}
            />
          )}

          {activeTab === 'withdrawals' && (
            <WithdrawalsTab
              isBn={isBn}
              withdrawals={withdrawals}
              onApproveWithdrawal={onApproveWithdrawal}
              onRejectWithdrawal={onRejectWithdrawal}
            />
          )}

          {activeTab === 'tasks' && (
            <TasksTab
              isBn={isBn}
              tasks={tasks}
              onAddTask={onAddTask}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
            />
          )}

          {activeTab === 'support' && (
            <SupportAndSettingsTab
              isBn={isBn}
              language={language}
              onChangeLanguage={onChangeLanguage}
              settings={settings}
              supportMessages={supportMessages}
              onUpdateSettings={onUpdateSettings}
              onReplySupport={onReplySupport}
            />
          )}
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Admin mobile navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-6 items-center h-[64px]">
          {ADMIN_TABS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            const badgeCount =
              item.id === 'requests'
                ? pendingRequests.length
                : item.id === 'withdrawals'
                  ? pendingWithdrawals.length
                  : item.id === 'support'
                    ? unreadMessages.length
                    : 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 relative transition-colors ${
                  active ? 'text-[#0F8471]' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 2} />
                  {badgeCount > 0 && (
                    <span
                      className={`absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full text-white text-[10px] font-bold flex items-center justify-center tabular-nums ${
                        item.id === 'requests'
                          ? 'bg-[#7B5CFA]'
                          : item.id === 'support'
                            ? 'bg-[#18C964]'
                            : 'bg-amber-500'
                      }`}
                    >
                      {badgeCount}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] leading-tight ${active ? 'font-medium' : 'font-normal'}`}>
                  {isBn ? item.labelBn : item.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function OverviewTab({
  isBn,
  userCount,
  totalBalance,
  pendingWithdrawals,
  unreadMessages,
  totalPaidOut,
  activeTasksCount,
  recentTransactions,
  onApproveWithdrawal,
  onRejectWithdrawal,
  onGoTab,
}: {
  isBn: boolean;
  userCount: number;
  totalBalance: number;
  pendingWithdrawals: TransactionRecord[];
  unreadMessages: SupportMessage[];
  totalPaidOut: number;
  activeTasksCount: number;
  recentTransactions: TransactionRecord[];
  onApproveWithdrawal: (id: string) => void;
  onRejectWithdrawal: (id: string) => void;
  onGoTab: (tab: AdminTabId) => void;
}) {
  return (
    <div className="space-y-5">
      {unreadMessages.length > 0 && (
        <button
          type="button"
          onClick={() => onGoTab('support')}
          className="w-full rounded-2xl bg-[#E9F7F4] border border-emerald-200 px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#DCF3EE] transition"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#18C964] text-white flex items-center justify-center shrink-0">
              <MessageSquareMore className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-[#075349] truncate">
                {isBn
                  ? `ইউজারের ${unreadMessages.length}টি নতুন মেসেজ এসেছে`
                  : `${unreadMessages.length} new message${unreadMessages.length > 1 ? 's' : ''} from user`}
              </p>
              <p className="text-[12px] text-[#0F8471] truncate">
                {unreadMessages[unreadMessages.length - 1].userName}:{' '}
                {unreadMessages[unreadMessages.length - 1].text ||
                  (unreadMessages[unreadMessages.length - 1].imageDataUrl
                    ? isBn
                      ? '📷 ছবি পাঠিয়েছেন'
                      : '📷 Sent a photo'
                    : '')}
              </p>
            </div>
          </div>
          <span className="text-[13px] font-semibold text-[#0F8471] whitespace-nowrap shrink-0">
            {isBn ? 'রিপ্লাই' : 'Reply'}
          </span>
        </button>
      )}
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="card-elevated rounded-2xl p-4">
          <p className="text-[12px] font-normal text-slate-500">
            {isBn ? 'মোট ইউজার' : 'Total Users'}
          </p>
          <p className="text-[26px] font-bold text-slate-900 mt-1 tabular-nums">{userCount}</p>
        </div>
        <div className="card-elevated rounded-2xl p-4">
          <p className="text-[12px] font-normal text-slate-500">
            {isBn ? 'ইউজার ব্যালেন্স' : 'User Balances'}
          </p>
          <p className="text-[26px] font-bold text-[#0F8471] mt-1 tabular-nums">
            {totalBalance} <span className="text-[14px] font-medium">BDT</span>
          </p>
        </div>
        <div className="card-elevated rounded-2xl p-4">
          <p className="text-[12px] font-normal text-slate-500">
            {isBn ? 'পেন্ডিং উইথড্র' : 'Pending Withdraw'}
          </p>
          <p className="text-[26px] font-bold text-amber-600 mt-1 tabular-nums">
            {pendingWithdrawals.length}
          </p>
        </div>
        <div className="card-elevated rounded-2xl p-4">
          <p className="text-[12px] font-normal text-slate-500">
            {isBn ? 'মোট পেমেন্ট' : 'Paid Out'}
          </p>
          <p className="text-[26px] font-bold text-slate-900 mt-1 tabular-nums">
            {totalPaidOut} <span className="text-[14px] font-medium">BDT</span>
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => onGoTab('tasks')}
          className="card-elevated rounded-xl py-3.5 px-3 text-center hover:bg-slate-50 transition"
        >
          <p className="text-[14px] font-medium text-[#0F8471]">
            {isBn ? `টাস্ক (${activeTasksCount})` : `Tasks (${activeTasksCount})`}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {isBn ? 'কাজ ম্যানেজ' : 'Manage jobs'}
          </p>
        </button>
        <button
          type="button"
          onClick={() => onGoTab('users')}
          className="card-elevated rounded-xl py-3.5 px-3 text-center hover:bg-slate-50 transition"
        >
          <p className="text-[14px] font-medium text-[#0F8471]">{isBn ? 'ইউজার' : 'Users'}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {isBn ? 'ব্যালেন্স বদল' : 'Edit balances'}
          </p>
        </button>
        <button
          type="button"
          onClick={() => onGoTab('withdrawals')}
          className="card-elevated rounded-xl py-3.5 px-3 text-center hover:bg-slate-50 transition"
        >
          <p className="text-[14px] font-medium text-[#0F8471]">
            {isBn ? 'উইথড্র' : 'Withdrawals'}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {isBn ? 'Approve / বাতিল' : 'Approve / reject'}
          </p>
        </button>
      </div>

      {/* Pending Withdrawals */}
      <section className="card-elevated rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-medium text-slate-900">
            {isBn ? 'পেন্ডিং উইথড্রয়াল' : 'Pending Withdrawals'}
          </h2>
          <button
            type="button"
            onClick={() => onGoTab('withdrawals')}
            className="text-[13px] font-medium text-[#0F8471] hover:underline"
          >
            {isBn ? 'সব দেখুন' : 'View all'}
          </button>
        </div>

        {pendingWithdrawals.length === 0 ? (
          <p className="text-[13px] text-slate-500 py-4 text-center">
            {isBn
              ? 'এই মুহূর্তে কোনো পেন্ডিং উইথড্র অনুরোধ নেই।'
              : 'No pending withdrawal requests right now.'}
          </p>
        ) : (
          <div className="space-y-2.5">
            {pendingWithdrawals.map((tx) => (
              <div
                key={tx.id}
                className="rounded-xl bg-[#F6F9F8] p-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-slate-900">
                    {tx.userName} · {Math.abs(tx.amount)} BDT
                  </p>
                  <p className="text-[12px] text-slate-500 tabular-nums">
                    {tx.provider || 'Account'} · {tx.accountNumber || tx.note} · {tx.date}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onRejectWithdrawal(tx.id)}
                    className="h-9 px-3 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-[12px] font-medium transition"
                  >
                    {isBn ? 'বাতিল' : 'Reject'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onApproveWithdrawal(tx.id)}
                    className="h-9 px-3 rounded-lg bg-[#18C964] hover:bg-[#14B558] text-white text-[12px] font-medium transition"
                  >
                    {isBn ? 'অনুমোদন' : 'Approve'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent Transactions */}
      <section className="card-elevated rounded-2xl p-5">
        <h2 className="text-[16px] font-medium text-slate-900 mb-3">
          {isBn ? 'সাম্প্রতিক কার্যক্রম' : 'Recent Activity'}
        </h2>
        <div className="divide-y divide-slate-100">
          {recentTransactions.map((tx) => (
            <div key={tx.id} className="py-3 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[14px] font-medium text-slate-900 truncate">{tx.title}</p>
                <p className="text-[12px] text-slate-500 tabular-nums">
                  {tx.userName} · {tx.date} {tx.time} · {tx.status}
                </p>
              </div>
              <span
                className={`text-[14px] font-semibold tabular-nums whitespace-nowrap ${
                  tx.amount >= 0 ? 'text-[#0F8471]' : 'text-rose-500'
                }`}
              >
                {tx.amount >= 0 ? `+${tx.amount}` : tx.amount} BDT
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function UsersTab({
  isBn,
  users,
  onAdjustBalance,
  onToggleUserStatus,
  onAddUser,
}: {
  isBn: boolean;
  users: UserProfile[];
  onAdjustBalance: (userId: string, delta: number, reason: string) => void;
  onToggleUserStatus: (userId: string) => void;
  onAddUser: (name: string, phone: string, initialBalance: number) => void;
}) {
  const [query, setQuery] = useState('');
  const [adjustingUser, setAdjustingUser] = useState<UserProfile | null>(null);
  const [adjustAmount, setAdjustAmount] = useState('10');
  const [adjustReason, setAdjustReason] = useState('Admin bonus');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newBal, setNewBal] = useState('0');

  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) ||
      u.id.toLowerCase().includes(q) ||
      u.phone.toLowerCase().includes(q)
    );
  });

  const handleAdjust = (sign: 1 | -1) => {
    if (!adjustingUser) return;
    const val = Math.abs(Number(adjustAmount));
    if (!Number.isFinite(val) || val <= 0) return;
    onAdjustBalance(adjustingUser.id, sign * val, adjustReason.trim() || 'Admin adjustment');
    setAdjustingUser(null);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) return;
    onAddUser(newName.trim(), newPhone.trim(), Math.max(0, Number(newBal) || 0));
    setNewName('');
    setNewPhone('');
    setNewBal('0');
    setShowAdd(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isBn ? 'নাম, ID বা ফোন দিয়ে খুঁজুন...' : 'Search by name, ID, or phone...'}
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-slate-200 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#18C964]/40"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((prev) => !prev)}
          className="h-11 px-4 rounded-xl bg-[#0F8471] hover:bg-[#0B6B5F] text-white text-[13px] font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          <span>{isBn ? 'নতুন ইউজার' : 'Add User'}</span>
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleCreateUser} className="card-elevated rounded-2xl p-4 space-y-3">
          <p className="text-[14px] font-medium text-slate-900">
            {isBn ? 'নতুন ইউজার তৈরি করুন' : 'Create New User'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Name"
              className="h-10 px-3 rounded-lg bg-[#F5F8FA] text-[14px]"
            />
            <input
              type="text"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
              placeholder="Phone number"
              className="h-10 px-3 rounded-lg bg-[#F5F8FA] text-[14px] tabular-nums"
            />
            <input
              type="number"
              min="0"
              value={newBal}
              onChange={(e) => setNewBal(e.target.value)}
              placeholder="Opening BDT"
              className="h-10 px-3 rounded-lg bg-[#F5F8FA] text-[14px] tabular-nums"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="h-9 px-3 rounded-lg bg-slate-100 text-[13px] font-semibold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-4 rounded-lg bg-[#18C964] text-white text-[13px] font-bold"
            >
              Create
            </button>
          </div>
        </form>
      )}

      {adjustingUser && (
        <div className="card-elevated rounded-2xl p-4 border border-[#18C964]/40 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-bold text-slate-900">
              Adjust Balance · {adjustingUser.name}
            </p>
            <button
              type="button"
              onClick={() => setAdjustingUser(null)}
              className="text-slate-400 hover:text-slate-600"
              aria-label="Close balance adjustment"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="number"
              min="1"
              value={adjustAmount}
              onChange={(e) => setAdjustAmount(e.target.value)}
              placeholder="Amount (BDT)"
              className="h-10 px-3 rounded-lg bg-[#F5F8FA] text-[14px] font-bold tabular-nums"
            />
            <input
              type="text"
              value={adjustReason}
              onChange={(e) => setAdjustReason(e.target.value)}
              placeholder="Reason"
              className="h-10 px-3 rounded-lg bg-[#F5F8FA] text-[14px]"
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleAdjust(1)}
              className="h-10 rounded-xl bg-[#18C964] hover:bg-[#14B558] text-white text-[13px] font-bold"
            >
              + Add {adjustAmount || 0} BDT
            </button>
            <button
              type="button"
              onClick={() => handleAdjust(-1)}
              className="h-10 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-[13px] font-bold"
            >
              - Deduct {adjustAmount || 0} BDT
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {filtered.map((u) => (
          <div
            key={u.id}
            className="card-elevated rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-slate-900 truncate">
                {u.name}{' '}
                <span className="text-[12px] font-medium text-slate-500 tabular-nums">
                  · ID:{u.id}
                </span>
              </p>
              <p className="text-[13px] text-slate-500 tabular-nums mt-0.5">
                {u.phone} · {u.status}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
              <span className="text-[16px] font-extrabold text-[#0F8471] tabular-nums mr-1">
                {u.balance} BDT
              </span>
              <button
                type="button"
                onClick={() => setAdjustingUser(u)}
                className="h-9 px-3 rounded-lg bg-[#E9F7F4] hover:bg-[#D5F0EA] text-[#0F8471] text-[12px] font-medium transition"
              >
                {isBn ? 'ব্যালেন্স' : 'Adjust'}
              </button>
              <button
                type="button"
                onClick={() => onToggleUserStatus(u.id)}
                className={`h-9 px-3 rounded-lg text-[12px] font-medium transition ${
                  u.status === 'Active'
                    ? 'bg-rose-50 hover:bg-rose-100 text-rose-600'
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                }`}
              >
                {u.status === 'Active'
                  ? isBn ? 'স্থগিত' : 'Suspend'
                  : isBn ? 'সক্রিয়' : 'Activate'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WithdrawalsTab({
  isBn,
  withdrawals,
  onApproveWithdrawal,
  onRejectWithdrawal,
}: {
  isBn: boolean;
  withdrawals: TransactionRecord[];
  onApproveWithdrawal: (id: string) => void;
  onRejectWithdrawal: (id: string) => void;
}) {
  const [filter, setFilter] = useState<'all' | 'Processing' | 'Completed' | 'Rejected'>('all');
  const filtered = withdrawals.filter((w) => (filter === 'all' ? true : w.status === filter));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-1 bg-slate-200/70 p-1 rounded-xl">
        {(
          [
            { id: 'all', label: isBn ? 'সব' : 'All' },
            { id: 'Processing', label: isBn ? 'পেন্ডিং' : 'Pending' },
            { id: 'Completed', label: isBn ? 'পেইড' : 'Paid' },
            { id: 'Rejected', label: isBn ? 'বাতিল' : 'Rejected' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`h-9 rounded-lg text-[12px] sm:text-[13px] font-medium transition ${
              filter === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card-elevated rounded-2xl p-8 text-center text-[14px] text-slate-500">
          {isBn
            ? 'এই অবস্থায় কোনো উইথড্রয়াল অনুরোধ নেই।'
            : 'No withdrawal requests in this status.'}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((tx) => (
            <div
              key={tx.id}
              className="card-elevated rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              <div>
                <p className="text-[15px] font-bold text-slate-900">
                  {tx.userName} ·{' '}
                  <span className="text-rose-600 tabular-nums">{Math.abs(tx.amount)} BDT</span>
                </p>
                <p className="text-[13px] text-slate-500 tabular-nums mt-0.5">
                  {tx.provider || 'Account'} · {tx.accountNumber || tx.note} · {tx.date} {tx.time}
                </p>
                <p
                  className={`text-[12px] font-bold mt-1 ${
                    tx.status === 'Completed'
                      ? 'text-[#0F8471]'
                      : tx.status === 'Rejected'
                        ? 'text-rose-600'
                        : 'text-amber-600'
                  }`}
                >
                  Status: {tx.status === 'Processing' ? 'Pending Review' : tx.status}
                </p>
              </div>

              {tx.status === 'Processing' && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onRejectWithdrawal(tx.id)}
                    className="h-10 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-[13px] font-bold flex items-center gap-1 transition"
                  >
                    <X className="w-4 h-4" />
                    <span>Reject &amp; Refund</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onApproveWithdrawal(tx.id)}
                    className="h-10 px-4 rounded-xl bg-[#18C964] hover:bg-[#14B558] text-white text-[13px] font-bold flex items-center gap-1 transition"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TasksTab({
  isBn,
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
}: {
  isBn: boolean;
  tasks: TaskConfig[];
  onAddTask: (task: Omit<TaskConfig, 'id'>) => void;
  onUpdateTask: (task: TaskConfig) => void;
  onDeleteTask: (taskId: string) => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [rateLabel, setRateLabel] = useState('৳300/কাজ');
  const [reward, setReward] = useState('3');
  const [messageTemplate, setMessageTemplate] = useState(
    'Join ManiPesa and earn daily rewards: {{inviteLink}}'
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      rateLabel: rateLabel.trim() || `৳${reward}/কাজ`,
      reward: Math.max(1, Number(reward) || 3),
      messageTemplate:
        messageTemplate.trim() || 'Join ManiPesa and earn daily rewards: {{inviteLink}}',
      active: true,
    });
    setTitle('');
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[17px] font-medium text-slate-900">
          {isBn ? 'টাস্ক ম্যানেজমেন্ট' : 'Task Management'}
        </h2>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="h-10 px-4 rounded-xl bg-[#18C964] hover:bg-[#14B558] text-white text-[13px] font-medium flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>{isBn ? 'নতুন টাস্ক' : 'New Task'}</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="card-elevated rounded-2xl p-4 space-y-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title (e.g. Telegram Channel Share)"
            className="w-full h-11 px-3.5 rounded-xl bg-[#F5F8FA] text-[14px]"
          />
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              value={rateLabel}
              onChange={(e) => setRateLabel(e.target.value)}
              placeholder="Display label (৳300/কাজ)"
              className="h-11 px-3.5 rounded-xl bg-[#F5F8FA] text-[14px]"
            />
            <input
              type="number"
              min="1"
              value={reward}
              onChange={(e) => setReward(e.target.value)}
              placeholder="Instant reward (BDT)"
              className="h-11 px-3.5 rounded-xl bg-[#F5F8FA] text-[14px] tabular-nums"
            />
          </div>
          <textarea
            rows={2}
            value={messageTemplate}
            onChange={(e) => setMessageTemplate(e.target.value)}
            placeholder="Share message template (use {{inviteLink}})"
            className="w-full p-3 rounded-xl bg-[#F5F8FA] text-[13px] resize-none"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="h-9 px-3 rounded-lg bg-slate-100 text-[13px] font-semibold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-4 rounded-lg bg-[#0F8471] text-white text-[13px] font-bold"
            >
              Save Task
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="card-elevated rounded-2xl p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-slate-900">{task.title}</p>
                <p className="text-[13px] text-slate-500 mt-0.5 tabular-nums">
                  <span className="font-bold text-[#F05A28]">{task.rateLabel}</span> · Instant +
                  {task.reward} BDT · {task.active ? 'Active' : 'Paused'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onUpdateTask({ ...task, active: !task.active })}
                  className={`h-9 px-3 rounded-lg text-[12px] font-bold transition ${
                    task.active
                      ? 'bg-emerald-50 text-[#0F8471] hover:bg-emerald-100'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {task.active ? 'Pause' : 'Enable'}
                </button>
                {tasks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onDeleteTask(task.id)}
                    aria-label="Delete task"
                    className="w-9 h-9 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-500 flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
            <p className="text-[12px] text-slate-500 bg-[#F5F8FA] rounded-xl px-3 py-2 break-words">
              {task.messageTemplate}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SupportAndSettingsTab({
  isBn,
  language,
  onChangeLanguage,
  settings,
  supportMessages,
  onUpdateSettings,
  onReplySupport,
}: {
  isBn: boolean;
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  settings: AdminSettings;
  supportMessages: SupportMessage[];
  onUpdateSettings: (settings: AdminSettings) => void;
  onReplySupport: (text: string, targetUserId?: string, imageDataUrl?: string) => void;
}) {
  const [minWithdraw, setMinWithdraw] = useState(String(settings.minWithdraw));
  const [dailyLimit, setDailyLimit] = useState(String(settings.dailyWithdrawLimit));
  const [refBonus, setRefBonus] = useState(String(settings.referralWithdrawBonus));
  const [sharePct, setSharePct] = useState(String(settings.lifetimeSharePercent));
  const [announcement, setAnnouncement] = useState(settings.announcement);
  const [telegramChannelUrl, setTelegramChannelUrl] = useState(settings.telegramChannelUrl || '');
  const [whatsappChannelUrl, setWhatsappChannelUrl] = useState(settings.whatsappChannelUrl || '');
  const [channelComingSoonText, setChannelComingSoonText] = useState(
    settings.channelComingSoonText || 'এটি শীঘ্রই আসবে'
  );
  const [replyDraft, setReplyDraft] = useState('');
  const [replyImage, setReplyImage] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  // Build unique user threads strictly from messages sent by users
  const userThreadMap = new Map<string, { name: string; count: number; unread: number }>();
  for (const m of supportMessages) {
    if (m.sender !== 'user') continue;
    const prev = userThreadMap.get(m.userId);
    userThreadMap.set(m.userId, {
      name: m.userName,
      count: (prev?.count || 0) + 1,
      unread: (prev?.unread || 0) + (m.readByAdmin === false ? 1 : 0),
    });
  }
  const userThreads = Array.from(userThreadMap.entries());
  const [selectedUserId, setSelectedUserId] = useState<string>(userThreads[0]?.[0] || '');

  const activeThreadId =
    selectedUserId && userThreads.some(([id]) => id === selectedUserId)
      ? selectedUserId
      : userThreads[0]?.[0] || '';

  const threadMessages = activeThreadId
    ? supportMessages.filter((m) => m.userId === activeThreadId)
    : [];

  const endRef = React.useRef<HTMLDivElement | null>(null);
  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [threadMessages.length]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      minWithdraw: Math.max(1, Number(minWithdraw) || 150),
      dailyWithdrawLimit: Math.max(1, Number(dailyLimit) || 3),
      referralWithdrawBonus: Math.max(0, Number(refBonus) || 50),
      lifetimeSharePercent: Math.max(0, Number(sharePct) || 10),
      announcement: announcement.trim(),
      telegramChannelUrl: telegramChannelUrl.trim(),
      whatsappChannelUrl: whatsappChannelUrl.trim(),
      channelComingSoonText: channelComingSoonText.trim() || 'এটি শীঘ্রই আসবে',
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const handlePickImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressChatImage(file);
      setReplyImage(dataUrl);
    } catch {
      // Ignore invalid image files silently in admin input
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!replyDraft.trim() && !replyImage) || !activeThreadId) return;
    onReplySupport(replyDraft.trim(), activeThreadId, replyImage || undefined);
    setReplyDraft('');
    setReplyImage(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Live Support Inbox (Shown First) */}
      <section className="card-elevated rounded-2xl p-5 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-[16px] font-medium text-slate-900">
              {isBn ? 'ইউজার ইনবক্স' : 'User Messages Inbox'}
            </h2>
            <p className="text-[12px] text-slate-500">
              {isBn
                ? 'ইউজার যে মেসেজ পাঠাবে শুধু সেটাই এখানে দেখাবে।'
                : 'Only messages sent by users appear here.'}
            </p>
          </div>
          {userThreads.length > 0 && (
            <span className="text-[12px] font-semibold text-[#0F8471] bg-[#E9F7F4] px-2.5 py-1 rounded-lg tabular-nums shrink-0">
              {userThreads.length} user{userThreads.length > 1 ? 's' : ''}
            </span>
          )}
        </div>

        {userThreads.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-2">
            {userThreads.map(([id, info]) => (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedUserId(id)}
                className={`px-3 h-8 rounded-lg text-[12px] font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition ${
                  activeThreadId === id
                    ? 'bg-[#0F8471] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>{info.name}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    activeThreadId === id ? 'text-white/85' : 'text-slate-400'
                  }`}
                >
                  ({info.count})
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="space-y-2.5 max-h-[300px] overflow-y-auto flex-1 pr-1">
          {threadMessages.length === 0 ? (
            <div className="py-10 text-center space-y-1">
              <p className="text-[14px] font-medium text-slate-600">
                এখনো কোনো ইউজার মেসেজ পাঠায়নি
              </p>
              <p className="text-[12px] text-slate-400">
                ইউজার সাপোর্ট থেকে মেসেজ পাঠালে তা সরাসরি এখানে দেখা যাবে।
              </p>
            </div>
          ) : (
            threadMessages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'support' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-[13px] leading-relaxed break-words space-y-1.5 ${
                    m.sender === 'support'
                      ? 'bg-[#0F8471] text-white rounded-br-sm'
                      : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                  }`}
                >
                  {m.sender === 'user' && (
                    <p className="text-[11px] font-bold text-[#0F8471] mb-0.5">{m.userName}</p>
                  )}
                  {m.imageDataUrl && (
                    <button
                      type="button"
                      onClick={() => setPreviewImage(m.imageDataUrl || null)}
                      className="block overflow-hidden rounded-xl"
                    >
                      <img
                        src={m.imageDataUrl}
                        alt={isBn ? 'পাঠানো ছবি' : 'Shared photo'}
                        className="max-h-48 w-auto rounded-xl object-cover"
                      />
                    </button>
                  )}
                  {m.text && <p>{m.text}</p>}
                </div>
                <span className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
                  {m.sender === 'support' ? (isBn ? 'অ্যাডমিন' : 'Admin') : isBn ? 'ইউজার' : 'User'} · {m.time}
                </span>
              </div>
            ))
          )}
          <div ref={endRef} />
        </div>

        {replyImage && (
          <div className="mt-2 flex items-center gap-2 rounded-xl bg-[#F5F8FA] p-2 border border-slate-200">
            <img
              src={replyImage}
              alt={isBn ? 'নির্বাচিত ছবি' : 'Selected preview'}
              className="w-12 h-12 rounded-lg object-cover shrink-0"
            />
            <span className="text-[12px] text-slate-600 flex-1 truncate">
              {isBn ? 'ছবি পাঠানোর জন্য প্রস্তুত' : 'Photo ready to send'}
            </span>
            <button
              type="button"
              onClick={() => setReplyImage(null)}
              aria-label="Remove selected image"
              className="w-7 h-7 rounded-full bg-white border border-slate-200 text-slate-500 flex items-center justify-center shrink-0 hover:text-rose-500"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <form onSubmit={handleSendReply} className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePickImage}
            className="hidden"
          />
          <button
            type="button"
            disabled={!activeThreadId}
            onClick={() => fileInputRef.current?.click()}
            aria-label={isBn ? 'ছবি যোগ করুন' : 'Attach image'}
            className="w-10 h-10 rounded-xl bg-[#E9F7F4] hover:bg-[#D5F0EA] disabled:bg-slate-100 disabled:text-slate-300 text-[#0F8471] flex items-center justify-center shrink-0 transition"
          >
            <ImagePlus className="w-4 h-4" />
          </button>
          <input
            type="text"
            value={replyDraft}
            disabled={!activeThreadId}
            onChange={(e) => setReplyDraft(e.target.value)}
            placeholder={
              activeThreadId
                ? isBn
                  ? 'ইউজারকে উত্তর লিখুন...'
                  : 'Reply to user...'
                : isBn
                  ? 'কোনো ইউজার মেসেজ নেই'
                  : 'No user message yet'
            }
            className="flex-1 h-10 px-3.5 rounded-xl bg-[#F5F8FA] text-[14px] focus:outline-none focus:ring-2 focus:ring-[#18C964]/40 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!activeThreadId || (!replyDraft.trim() && !replyImage)}
            aria-label="Send admin reply"
            className="w-10 h-10 rounded-xl bg-[#18C964] hover:bg-[#14B558] disabled:bg-slate-300 text-white flex items-center justify-center shrink-0 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </section>

      {/* System Settings */}
      <form onSubmit={handleSaveSettings} className="card-elevated rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-medium text-slate-900">
            {isBn ? 'অ্যাপ সেটিংস' : 'App Settings'}
          </h2>
          {savedNotice && (
            <span className="text-[12px] font-medium text-[#0F8471] flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> {isBn ? 'সেভ হয়েছে' : 'Saved'}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between rounded-xl bg-[#F5F8FA] px-3.5 py-2.5">
          <span className="text-[13px] font-medium text-slate-700">
            {isBn ? 'ভাষা (Language)' : 'Language'}
          </span>
          <LanguageToggle language={language} onChange={onChangeLanguage} variant="light" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12px] font-medium text-slate-600 mb-1">
              {isBn ? 'সর্বনিম্ন উইথড্র (BDT)' : 'Min Withdraw (BDT)'}
            </label>
            <input
              type="number"
              min="1"
              value={minWithdraw}
              onChange={(e) => setMinWithdraw(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#F5F8FA] text-[14px] font-semibold tabular-nums"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-slate-600 mb-1">
              {isBn ? 'দৈনিক উইথড্র সীমা' : 'Daily Withdraw Limit'}
            </label>
            <input
              type="number"
              min="1"
              value={dailyLimit}
              onChange={(e) => setDailyLimit(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#F5F8FA] text-[14px] font-semibold tabular-nums"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-slate-600 mb-1">
              {isBn ? 'রেফারেল বোনাস (BDT)' : 'Referral Bonus (BDT)'}
            </label>
            <input
              type="number"
              min="0"
              value={refBonus}
              onChange={(e) => setRefBonus(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#F5F8FA] text-[14px] font-semibold tabular-nums"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-slate-600 mb-1">
              {isBn ? 'লাইফটাইম শেয়ার (%)' : 'Lifetime Share (%)'}
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={sharePct}
              onChange={(e) => setSharePct(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#F5F8FA] text-[14px] font-semibold tabular-nums"
            />
          </div>
        </div>

        <div>
          <label className="block text-[12px] font-medium text-slate-600 mb-1">
            {isBn ? 'হোম নোটিশ ব্যানার (ঐচ্ছিক)' : 'Home Notice Banner (optional)'}
          </label>
          <input
            type="text"
            value={announcement}
            onChange={(e) => setAnnouncement(e.target.value)}
            placeholder={
              isBn
                ? 'যেমন: আজ বিকাশ পেমেন্ট চালু আছে!'
                : 'e.g. Fast bKash payouts active today!'
            }
            className="w-full h-10 px-3.5 rounded-xl bg-[#F5F8FA] text-[14px]"
          />
        </div>

        {/* Telegram & WhatsApp Channel Links */}
        <div className="pt-2 border-t border-slate-100 space-y-3">
          <p className="text-[13px] font-semibold text-slate-800">
            {isBn ? 'সাপোর্ট / চ্যানেল লিংক' : 'Support / Channel Links'}
          </p>

          <div>
            <label className="block text-[12px] font-medium text-slate-600 mb-1">
              {isBn ? 'WhatsApp চ্যানেল / লিংক (ঐচ্ছিক)' : 'WhatsApp Channel Link (optional)'}
            </label>
            <input
              type="text"
              value={whatsappChannelUrl}
              onChange={(e) => setWhatsappChannelUrl(e.target.value)}
              placeholder="https://whatsapp.com/channel/..."
              className="w-full h-10 px-3.5 rounded-xl bg-[#F5F8FA] text-[13.5px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-slate-600 mb-1">
              {isBn ? 'Telegram চ্যানেল / লিংক (ঐচ্ছিক)' : 'Telegram Channel Link (optional)'}
            </label>
            <input
              type="text"
              value={telegramChannelUrl}
              onChange={(e) => setTelegramChannelUrl(e.target.value)}
              placeholder="https://t.me/..."
              className="w-full h-10 px-3.5 rounded-xl bg-[#F5F8FA] text-[13.5px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium text-slate-600 mb-1">
              {isBn
                ? 'চ্যানেল এড না থাকলে যে মেসেজ দেখাবে'
                : 'Message when channel is not added yet'}
            </label>
            <input
              type="text"
              value={channelComingSoonText}
              onChange={(e) => setChannelComingSoonText(e.target.value)}
              placeholder="এটি শীঘ্রই আসবে"
              className="w-full h-10 px-3.5 rounded-xl bg-[#F5F8FA] text-[13.5px]"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              {isBn
                ? 'লিংক ফাঁকা রাখলে ইউজার WhatsApp বা Telegram এ ক্লিক করলে উপরের মেসেজটি দেখাবে।'
                : 'If a link is left blank, tapping WhatsApp or Telegram shows the message above.'}
            </p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full h-11 rounded-xl cta-emerald-gradient text-white text-[14px] font-medium"
        >
          {isBn ? 'সেটিংস সেভ করুন' : 'Save Settings'}
        </button>
      </form>

      {previewImage && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setPreviewImage(null)}
        >
          <button
            type="button"
            onClick={() => setPreviewImage(null)}
            aria-label="Close image preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={previewImage}
            alt={isBn ? 'বড় ছবি' : 'Full photo'}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

function RequestsTab({
  isBn,
  taskRequests,
  onRequestTaskCode,
  onApproveTaskRequest,
  onRejectTaskRequest,
}: {
  isBn: boolean;
  taskRequests: TaskAuthRequest[];
  onRequestTaskCode: (requestId: string, note: string) => void;
  onApproveTaskRequest: (requestId: string) => void;
  onRejectTaskRequest: (requestId: string) => void;
}) {
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-[17px] font-medium text-slate-900">
          {isBn ? 'টাস্ক ভেরিফিকেশন কোড' : 'Task Verification Codes'}
        </h2>
        <p className="text-[13px] text-slate-500 mt-0.5">
          {isBn
            ? 'ইউজার বাংলাদেশী নাম্বার পাঠালে এখান থেকে কোড চাইতে পারবেন এবং ইউজার কোড দিলে Approve বা Reject করতে পারবেন।'
            : 'Request a task code after a user submits a Bangladeshi number, then approve or reject the submitted code.'}
        </p>
      </div>

      {taskRequests.length === 0 ? (
        <div className="card-elevated rounded-2xl p-8 text-center text-[14px] text-slate-500">
          {isBn
            ? 'এখনো কোনো কোড অনুরোধ আসেনি। ইউজার নাম্বার পাঠালে এখানে দেখাবে।'
            : 'No task code requests yet. When a user submits a number from Get Started, it appears here.'}
        </div>
      ) : (
        <div className="space-y-3">
          {taskRequests.map((req) => (
            <div key={req.id} className="card-elevated rounded-2xl p-4 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-[16px] font-extrabold text-slate-900 tabular-nums">
                    {req.phone}
                  </p>
                  <p className="text-[13px] text-slate-500">
                    {req.userName} · {req.taskTitle} (+{req.taskReward} BDT) · {req.date} {req.time}
                  </p>
                </div>
                <span
                  className={`text-[12px] font-bold ${
                    req.status === 'approved'
                      ? 'text-[#0F8471]'
                      : req.status === 'rejected'
                        ? 'text-rose-600'
                        : req.status === 'code_submitted'
                          ? 'text-[#6A5CF5]'
                          : 'text-amber-600'
                  }`}
                >
                  {req.status === 'waiting_admin'
                    ? isBn ? 'কোড চাইতে হবে' : 'Needs Code Request'
                    : req.status === 'code_requested'
                      ? isBn ? 'ইউজারের কোডের অপেক্ষা' : 'Waiting User Code'
                      : req.status === 'code_submitted'
                        ? isBn ? 'কোড এসেছে' : 'Code Received'
                        : req.status === 'approved'
                          ? isBn ? 'অনুমোদিত' : 'Approved'
                          : isBn ? 'বাতিল' : 'Rejected'}
                </span>
              </div>

              {req.status === 'waiting_admin' && (
                <div className="space-y-2.5 pt-1">
                  <input
                    type="text"
                    value={notes[req.id] || ''}
                    onChange={(e) =>
                      setNotes((prev) => ({ ...prev, [req.id]: e.target.value }))
                    }
                    placeholder={
                      isBn
                        ? 'ইউজারের জন্য মেসেজ লিখুন (যেমন: আপনার কোডটি দিন)'
                        : 'Optional message for user (e.g. Please enter your code)'
                    }
                    className="w-full h-10 px-3.5 rounded-xl bg-[#F5F8FA] text-[13px]"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onRejectTaskRequest(req.id)}
                      className="h-10 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-[13px] font-medium"
                    >
                      {isBn ? 'বাতিল' : 'Reject'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onRequestTaskCode(
                          req.id,
                          (notes[req.id] || '').trim() ||
                            (isBn
                              ? 'অ্যাডমিন আপনার টাস্ক ভেরিফিকেশন কোড চেয়েছেন। নিচে কোডটি লিখে সাবমিট করুন।'
                              : 'Admin has requested your task verification code. Please submit it below.')
                        )
                      }
                      className="flex-1 h-10 px-4 rounded-xl text-white text-[13px] font-medium"
                      style={{
                        background: 'linear-gradient(90deg, #8A5CFF 0%, #6C63FF 100%)',
                      }}
                    >
                      {isBn ? 'কোড চাইতে মেসেজ পাঠান' : 'Send Code Request Message'}
                    </button>
                  </div>
                </div>
              )}

              {req.status === 'code_requested' && (
                <p className="text-[13px] text-indigo-700 bg-indigo-50 rounded-xl px-3 py-2">
                  Waiting for user to submit code for {req.phone}…
                </p>
              )}

              {req.status === 'code_submitted' && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-indigo-50 border border-indigo-100 px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium text-indigo-800">
                      User Submitted Code:
                    </span>
                    <span className="text-[20px] font-extrabold text-[#5C54F5] tracking-wider tabular-nums">
                      {req.userCode}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onRejectTaskRequest(req.id)}
                      className="h-10 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-[13px] font-bold flex items-center gap-1"
                    >
                      <X className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onApproveTaskRequest(req.id)}
                      className="flex-1 h-10 px-4 rounded-xl bg-[#18C964] hover:bg-[#14B558] text-white text-[13px] font-bold flex items-center justify-center gap-1"
                    >
                      <Check className="w-4 h-4" />
                      <span>Approve &amp; Credit +{req.taskReward} BDT</span>
                    </button>
                  </div>
                </div>
              )}

              {(req.status === 'approved' || req.status === 'rejected') && req.userCode && (
                <p className="text-[12px] text-slate-500 tabular-nums">
                  Submitted Code: <span className="font-bold text-slate-700">{req.userCode}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
