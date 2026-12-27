import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type {
  AdminSettings,
  AppState,
  ModalId,
  TabId,
  TaskAuthRequest,
  TaskConfig,
  UserProfile,
  WithdrawAccount,
  WithdrawProvider,
} from './types';
import {
  getCurrentTimeString,
  getTodayDateString,
  loadState,
  saveState,
} from './data/initialState';
import type { AppLanguage } from './i18n';
import { AuthView } from './components/AuthView';
import { HomeView } from './components/HomeView';
import { WalletView } from './components/WalletView';
import { MineView } from './components/MineView';
import { AdminPanel } from './components/AdminPanel';
import { TaskAuthView } from './components/TaskAuthView';
import { BottomNav, DesktopSidebar } from './components/Navigation';
import { ActiveModal } from './components/Modals';
import { AdminLockModal } from './components/AdminLockModal';
import {
  SetupLoginPage,
  TransactionDetailsPage,
  WithdrawalPage,
} from './components/SubPages';
import { OfflineIndicator } from './components/OfflineIndicator';

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [activeModal, setActiveModal] = useState<ModalId>(null);
  const [selectedTask, setSelectedTask] = useState<TaskConfig | null>(null);
  const [showTaskAuth, setShowTaskAuth] = useState(false);
  const [activeTaskRequestId, setActiveTaskRequestId] = useState<string | null>(null);
  const [showAdminLock, setShowAdminLock] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  };

  const handleCopyText = (text: string, label: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(`${label} copied!`))
        .catch(() => showToast(`${label} ready to copy`));
    } else {
      showToast(`${label} copied!`);
    }
  };

  // Sync helper to update both `user` and matching item in `users`
  const syncUserUpdate = (prev: AppState, userId: string, updater: (u: UserProfile) => UserProfile) => {
    const updatedUsers = prev.users.map((u) => (u.id === userId ? updater(u) : u));
    const updatedActiveUser =
      prev.user.id === userId ? updater(prev.user) : prev.user;
    return { users: updatedUsers, user: updatedActiveUser };
  };

  const handleSwitchToAdmin = () => {
    setActiveModal(null);
    if (adminUnlocked) {
      setState((prev) => ({ ...prev, activePanel: 'admin' }));
      return;
    }
    setShowAdminLock(true);
  };

  const handleAdminAuthSuccess = () => {
    setShowAdminLock(false);
    setAdminUnlocked(true);
    setState((prev) => ({ ...prev, activePanel: 'admin' }));
    showToast(
      state.language === 'bn' ? 'অ্যাডমিন প্যানেল আনলক হয়েছে!' : 'Admin Panel unlocked!'
    );
  };

  const handleSwitchToUser = () => {
    setAdminUnlocked(false);
    setState((prev) => ({ ...prev, activePanel: 'user' }));
  };

  const handleChangeLanguage = (language: AppLanguage) => {
    setState((prev) => ({ ...prev, language }));
    showToast(language === 'bn' ? 'ভাষা বাংলায় পরিবর্তন হয়েছে' : 'Language switched to English');
  };

  const handleLogin = (account: string) => {
    setState((prev) => {
      const matched = prev.users.find(
        (u) => u.phone === account || u.name.toLowerCase() === account.toLowerCase()
      );
      if (matched) {
        return {
          ...prev,
          isAuthenticated: true,
          activePanel: 'user',
          activeUserId: matched.id,
          user: matched,
        };
      }
      return {
        ...prev,
        isAuthenticated: true,
        activePanel: 'user',
        user: {
          ...prev.user,
          phone: /^\d+$/.test(account) ? account : prev.user.phone,
        },
      };
    });
    setActiveTab('home');
    showToast('Welcome back!');
  };

  const handleRegister = (account: string, password: string) => {
    const newId = String(Math.floor(100000 + Math.random() * 899999));
    const newUser: UserProfile = {
      name: /^\d+$/.test(account) ? `User${newId}` : account,
      id: newId,
      phone: /^\d+$/.test(account) ? account : `018${Math.floor(10000000 + Math.random() * 89999999)}`,
      password,
      inviteCode: newId,
      balance: 0,
      todayEarnings: 0,
      referralEarnings: 0,
      status: 'Active',
    };
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      activePanel: 'user',
      activeUserId: newUser.id,
      user: newUser,
      users: [newUser, ...prev.users],
    }));
    setActiveTab('home');
    showToast('Account created successfully!');
  };

  const handleLogout = () => {
    setActiveModal(null);
    setState((prev) => ({ ...prev, isAuthenticated: false, activePanel: 'user' }));
  };

  const handleStartTask = (task: TaskConfig) => {
    if (state.user.status === 'Suspended') {
      showToast('Account is suspended. Contact support.');
      return;
    }
    setSelectedTask(task);
    // Resume latest active request for this task if present
    const latestReq = state.taskRequests.find(
      (r) =>
        r.userId === state.user.id &&
        r.taskId === task.id &&
        r.status !== 'approved' &&
        r.status !== 'rejected'
    );
    setActiveTaskRequestId(latestReq?.id || null);
    setShowTaskAuth(true);
  };

  const handleSubmitTaskPhone = (normalizedPhone: string) => {
    const task = selectedTask || state.tasks[0];
    if (!task) return;
    const reqId = `req-${Date.now()}`;
    const newReq: TaskAuthRequest = {
      id: reqId,
      userId: state.user.id,
      userName: state.user.name,
      taskId: task.id,
      taskTitle: task.title,
      taskRateLabel: task.rateLabel,
      taskReward: task.reward,
      phone: normalizedPhone,
      status: 'waiting_admin',
      date: getTodayDateString(),
      time: getCurrentTimeString(),
    };
    setState((prev) => ({
      ...prev,
      taskRequests: [newReq, ...prev.taskRequests],
    }));
    setActiveTaskRequestId(reqId);
    showToast('Number submitted! Waiting for Admin code request.');
  };

  const handleSubmitUserTaskCode = (requestId: string, code: string) => {
    setState((prev) => ({
      ...prev,
      taskRequests: prev.taskRequests.map((r) =>
        r.id === requestId ? { ...r, userCode: code, status: 'code_submitted' } : r
      ),
    }));
    showToast('Code submitted for Admin approval!');
  };

  const handleAdminRequestTaskCode = (requestId: string, note: string) => {
    const time = getCurrentTimeString().slice(0, 5);
    setState((prev) => {
      const target = prev.taskRequests.find((r) => r.id === requestId);
      if (!target) return prev;
      const directMessage = `${target.phone} — ${note}`;
      return {
        ...prev,
        taskRequests: prev.taskRequests.map((r) =>
          r.id === requestId ? { ...r, status: 'code_requested', adminNote: note } : r
        ),
        supportMessages: [
          ...prev.supportMessages,
          {
            id: `msg-code-${Date.now()}`,
            userId: target.userId,
            userName: 'Admin',
            sender: 'support',
            text: directMessage,
            time,
            readByAdmin: true,
            readByUser: false,
          },
        ],
      };
    });
    showToast(
      state.language === 'bn'
        ? 'ইউজারের কাছে কোড দেওয়ার মেসেজ চলে গেছে!'
        : 'Code request message sent directly to user!'
    );
  };

  const handleOpenSupport = () => {
    setState((prev) => ({
      ...prev,
      supportMessages: prev.supportMessages.map((m) =>
        m.userId === prev.user.id && m.sender === 'support' && m.readByUser === false
          ? { ...m, readByUser: true }
          : m
      ),
    }));
    setActiveModal('support');
  };

  const handleOpenModalForUser = (modal: ModalId) => {
    if (modal === 'support') {
      handleOpenSupport();
      return;
    }
    setActiveModal(modal);
  };

  const handleOpenCodeRequest = (req: TaskAuthRequest) => {
    const matchedTask = state.tasks.find((t) => t.id === req.taskId) || state.tasks[0];
    if (!matchedTask) return;
    setSelectedTask(matchedTask);
    setActiveTaskRequestId(req.id);
    setShowTaskAuth(true);
  };

  const handleAdminApproveTaskRequest = (requestId: string) => {
    const date = getTodayDateString();
    const time = getCurrentTimeString();
    setState((prev) => {
      const target = prev.taskRequests.find((r) => r.id === requestId);
      if (!target || target.status === 'approved') return prev;
      const reward = target.taskReward;
      const { user, users } = syncUserUpdate(prev, target.userId, (u) => ({
        ...u,
        balance: u.balance + reward,
        todayEarnings: u.todayEarnings + reward,
      }));
      return {
        ...prev,
        user,
        users,
        taskRequests: prev.taskRequests.map((r) =>
          r.id === requestId ? { ...r, status: 'approved' } : r
        ),
        transactions: [
          {
            id: `tx-req-${Date.now()}`,
            userId: target.userId,
            userName: target.userName,
            type: 'ad_reward',
            title: 'Advertisement Reward',
            amount: reward,
            date,
            time,
            status: 'Completed',
            note: `${target.taskTitle} (${target.phone})`,
          },
          ...prev.transactions,
        ],
      };
    });
    showToast('Task approved & reward credited!');
  };

  const handleAdminRejectTaskRequest = (requestId: string) => {
    setState((prev) => ({
      ...prev,
      taskRequests: prev.taskRequests.map((r) =>
        r.id === requestId ? { ...r, status: 'rejected' } : r
      ),
    }));
    showToast('Task request rejected.');
  };

  const handleCompleteTask = (task: TaskConfig) => {
    const date = getTodayDateString();
    const time = getCurrentTimeString();
    const reward = task.reward;
    setState((prev) => {
      const { user, users } = syncUserUpdate(prev, prev.user.id, (u) => ({
        ...u,
        balance: u.balance + reward,
        todayEarnings: u.todayEarnings + reward,
      }));
      return {
        ...prev,
        user,
        users,
        transactions: [
          {
            id: `tx-${Date.now()}`,
            userId: prev.user.id,
            userName: prev.user.name,
            type: 'ad_reward',
            title: 'Advertisement Reward',
            amount: reward,
            date,
            time,
            status: 'Completed',
            note: task.title,
          },
          ...prev.transactions,
        ],
      };
    });
    showToast(`+${reward} BDT credited to your wallet!`);
  };

  const handleWithdraw = (amount: number, account: WithdrawAccount) => {
    if (state.user.status === 'Suspended') {
      showToast('Account is suspended. Contact support.');
      return;
    }
    const date = getTodayDateString();
    const todayWithdrawCount = state.transactions.filter(
      (tx) =>
        tx.userId === state.user.id &&
        tx.type === 'withdrawal' &&
        tx.date === date &&
        tx.status !== 'Rejected'
    ).length;
    if (todayWithdrawCount >= state.settings.dailyWithdrawLimit) {
      showToast(`Daily limit reached (${state.settings.dailyWithdrawLimit}/day).`);
      return;
    }
    if (amount < state.settings.minWithdraw) {
      showToast(`Minimum withdrawal is ${state.settings.minWithdraw} BDT.`);
      return;
    }
    const time = getCurrentTimeString();
    setState((prev) => {
      const { user, users } = syncUserUpdate(prev, prev.user.id, (u) => ({
        ...u,
        balance: u.balance - amount,
      }));
      return {
        ...prev,
        user,
        users,
        transactions: [
          {
            id: `tx-${Date.now()}`,
            userId: prev.user.id,
            userName: prev.user.name,
            type: 'withdrawal',
            title: `Withdrawal (${account.provider})`,
            amount: -amount,
            date,
            time,
            status: 'Processing',
            provider: account.provider,
            accountNumber: account.accountNumber,
            note: account.accountNumber,
          },
          ...prev.transactions,
        ],
      };
    });
    showToast(`Withdrawal of ${amount} BDT submitted for approval.`);
  };

  const handleAddAccount = (
    provider: WithdrawProvider,
    accountNumber: string,
    accountHolder: string
  ) => {
    setState((prev) => {
      const next: WithdrawAccount = {
        id: `acc-${Date.now()}`,
        provider,
        accountNumber,
        accountHolder,
        isDefault: prev.withdrawAccounts.length === 0,
      };
      return {
        ...prev,
        withdrawAccounts: [...prev.withdrawAccounts, next],
      };
    });
    showToast(`${provider} account added.`);
  };

  const handleDeleteAccount = (id: string) => {
    setState((prev) => {
      const remaining = prev.withdrawAccounts.filter((a) => a.id !== id);
      if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return { ...prev, withdrawAccounts: remaining };
    });
    showToast('Account removed.');
  };

  const handleSetDefaultAccount = (id: string) => {
    setState((prev) => ({
      ...prev,
      withdrawAccounts: prev.withdrawAccounts.map((a) => ({
        ...a,
        isDefault: a.id === id,
      })),
    }));
    showToast('Default withdrawal account updated.');
  };

  const handleUpdateProfile = (name: string, phone: string, newPassword?: string) => {
    setState((prev) => {
      const { user, users } = syncUserUpdate(prev, prev.user.id, (u) => ({
        ...u,
        name,
        phone,
        password: newPassword ? newPassword : u.password,
      }));
      return { ...prev, user, users };
    });
    showToast('Profile settings saved.');
  };

  const handleSendSupportMessage = (text: string, imageDataUrl?: string) => {
    const cleanText = text.trim();
    if (!cleanText && !imageDataUrl) return;
    const time = getCurrentTimeString().slice(0, 5);
    setState((prev) => ({
      ...prev,
      supportMessages: [
        ...prev.supportMessages,
        {
          id: `msg-u-${Date.now()}`,
          userId: prev.user.id,
          userName: prev.user.name,
          sender: 'user',
          text: cleanText,
          ...(imageDataUrl ? { imageDataUrl } : {}),
          time,
          readByAdmin: false,
          readByUser: true,
        },
      ],
    }));
    showToast(
      state.language === 'bn'
        ? 'মেসেজটি অ্যাডমিনের কাছে পাঠানো হয়েছে!'
        : 'Message sent to Admin!'
    );
  };

  const handleMarkMessagesRead = () => {
    setState((prev) => ({
      ...prev,
      supportMessages: prev.supportMessages.map((m) =>
        m.sender === 'user' ? { ...m, readByAdmin: true } : m
      ),
    }));
  };

  const handleSimulateReferral = () => {
    const date = getTodayDateString();
    const time = getCurrentTimeString();
    const randNum = Math.floor(100000 + Math.random() * 899999);
    const bonus = state.settings.referralWithdrawBonus;
    setState((prev) => {
      const { user, users } = syncUserUpdate(prev, prev.user.id, (u) => ({
        ...u,
        balance: u.balance + bonus,
        referralEarnings: u.referralEarnings + bonus,
        todayEarnings: u.todayEarnings + bonus,
      }));
      return {
        ...prev,
        user,
        users,
        teamMembers: [
          {
            id: `mem-${Date.now()}`,
            name: `Friend${randNum}`,
            joinedDate: date,
            sentMessage: true,
            withdrew: true,
            commissionEarned: bonus,
          },
          ...prev.teamMembers,
        ],
        transactions: [
          {
            id: `tx-ref-${Date.now()}`,
            userId: prev.user.id,
            userName: prev.user.name,
            type: 'referral_bonus',
            title: 'Friend Withdrawal Reward',
            amount: bonus,
            date,
            time,
            status: 'Completed',
          },
          ...prev.transactions,
        ],
      };
    });
    showToast(`+${bonus} BDT referral bonus added!`);
  };

  // --- Admin Panel Actions ---
  const handleAdminAdjustBalance = (userId: string, delta: number, reason: string) => {
    const date = getTodayDateString();
    const time = getCurrentTimeString();
    setState((prev) => {
      const target = prev.users.find((u) => u.id === userId);
      if (!target) return prev;
      const { user, users } = syncUserUpdate(prev, userId, (u) => ({
        ...u,
        balance: Math.max(0, u.balance + delta),
      }));
      return {
        ...prev,
        user,
        users,
        transactions: [
          {
            id: `tx-adj-${Date.now()}`,
            userId: target.id,
            userName: target.name,
            type: 'admin_adjust',
            title: reason,
            amount: delta,
            date,
            time,
            status: 'Completed',
          },
          ...prev.transactions,
        ],
      };
    });
    showToast(`Balance updated (${delta >= 0 ? `+${delta}` : delta} BDT).`);
  };

  const handleAdminToggleUserStatus = (userId: string) => {
    setState((prev) => {
      const { user, users } = syncUserUpdate(prev, userId, (u) => ({
        ...u,
        status: u.status === 'Active' ? 'Suspended' : 'Active',
      }));
      return { ...prev, user, users };
    });
    showToast('User status updated.');
  };

  const handleAdminAddUser = (name: string, phone: string, initialBalance: number) => {
    const newId = String(Math.floor(100000 + Math.random() * 899999));
    const newUser: UserProfile = {
      name,
      id: newId,
      phone,
      password: 'password123',
      inviteCode: newId,
      balance: initialBalance,
      todayEarnings: 0,
      referralEarnings: 0,
      status: 'Active',
    };
    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
    }));
    showToast(`User ${name} created.`);
  };

  const handleAdminApproveWithdrawal = (txId: string) => {
    setState((prev) => ({
      ...prev,
      transactions: prev.transactions.map((tx) =>
        tx.id === txId ? { ...tx, status: 'Completed' } : tx
      ),
    }));
    showToast('Withdrawal marked as Paid.');
  };

  const handleAdminRejectWithdrawal = (txId: string) => {
    setState((prev) => {
      const target = prev.transactions.find((tx) => tx.id === txId);
      if (!target || target.status !== 'Processing') return prev;
      const refund = Math.abs(target.amount);
      const { user, users } = syncUserUpdate(prev, target.userId, (u) => ({
        ...u,
        balance: u.balance + refund,
      }));
      return {
        ...prev,
        user,
        users,
        transactions: prev.transactions.map((tx) =>
          tx.id === txId ? { ...tx, status: 'Rejected' } : tx
        ),
      };
    });
    showToast('Withdrawal rejected & refunded.');
  };

  const handleAdminAddTask = (task: Omit<TaskConfig, 'id'>) => {
    setState((prev) => ({
      ...prev,
      tasks: [{ ...task, id: `task-${Date.now()}` }, ...prev.tasks],
    }));
    showToast('New task added to User Panel.');
  };

  const handleAdminUpdateTask = (updated: TaskConfig) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === updated.id ? updated : t)),
    }));
    showToast('Task updated.');
  };

  const handleAdminDeleteTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
    showToast('Task removed.');
  };

  const handleAdminUpdateSettings = (settings: AdminSettings) => {
    setState((prev) => ({ ...prev, settings }));
    showToast('Settings saved.');
  };

  const handleAdminReplySupport = (
    text: string,
    targetUserId?: string,
    imageDataUrl?: string
  ) => {
    const cleanText = text.trim();
    if (!cleanText && !imageDataUrl) return;
    const time = getCurrentTimeString().slice(0, 5);
    setState((prev) => {
      const uid = targetUserId || prev.user.id;
      return {
        ...prev,
        supportMessages: [
          ...prev.supportMessages,
          {
            id: `msg-s-${Date.now()}`,
            userId: uid,
            userName: 'Support Admin',
            sender: 'support',
            text: cleanText,
            ...(imageDataUrl ? { imageDataUrl } : {}),
            time,
            readByAdmin: true,
            readByUser: false,
          },
        ],
      };
    });
    showToast(
      state.language === 'bn'
        ? 'ইউজারের কাছে উত্তর পাঠানো হয়েছে!'
        : 'Reply sent to user.'
    );
  };

  const toastBanner = toast && (
    <div className="fixed top-5 inset-x-0 z-[60] flex justify-center px-4 pointer-events-none">
      <div
        role="status"
        className="max-w-full bg-slate-900 text-white px-4 py-2.5 rounded-xl text-[13px] font-medium flex items-center gap-2 shadow-xl animate-toast text-center"
      >
        <CheckCircle2 className="w-4 h-4 text-[#18C964] shrink-0" />
        <span className="leading-snug">{toast}</span>
      </div>
    </div>
  );

  const adminBadgeCount =
    state.transactions.filter((tx) => tx.type === 'withdrawal' && tx.status === 'Processing').length +
    state.taskRequests.filter((r) => r.status === 'waiting_admin' || r.status === 'code_submitted')
      .length +
    state.supportMessages.filter((m) => m.sender === 'user' && m.readByAdmin === false).length;

  const adminLockOverlay = showAdminLock && (
    <AdminLockModal
      language={state.language}
      onClose={() => setShowAdminLock(false)}
      onSuccess={handleAdminAuthSuccess}
    />
  );

  // Render Admin Panel only when unlocked with valid password
  if (state.activePanel === 'admin' && adminUnlocked) {
    return (
      <>
        <AdminPanel
          language={state.language}
          onChangeLanguage={handleChangeLanguage}
          users={state.users}
          transactions={state.transactions}
          tasks={state.tasks}
          taskRequests={state.taskRequests}
          settings={state.settings}
          supportMessages={state.supportMessages}
          onSwitchToUser={handleSwitchToUser}
          onAdjustBalance={handleAdminAdjustBalance}
          onToggleUserStatus={handleAdminToggleUserStatus}
          onAddUser={handleAdminAddUser}
          onApproveWithdrawal={handleAdminApproveWithdrawal}
          onRejectWithdrawal={handleAdminRejectWithdrawal}
          onRequestTaskCode={handleAdminRequestTaskCode}
          onApproveTaskRequest={handleAdminApproveTaskRequest}
          onRejectTaskRequest={handleAdminRejectTaskRequest}
          onAddTask={handleAdminAddTask}
          onUpdateTask={handleAdminUpdateTask}
          onDeleteTask={handleAdminDeleteTask}
          onUpdateSettings={handleAdminUpdateSettings}
          onReplySupport={handleAdminReplySupport}
          onMarkMessagesRead={handleMarkMessagesRead}
        />
        {toastBanner}
      </>
    );
  }

  // Render Auth View when logged out
  if (!state.isAuthenticated) {
    return (
      <>
        <AuthView
          existingPhone={state.user.phone}
          existingPassword={state.user.password}
          language={state.language}
          onChangeLanguage={handleChangeLanguage}
          onLogin={handleLogin}
          onRegister={handleRegister}
          onOpenAdmin={handleSwitchToAdmin}
        />
        {adminLockOverlay}
        {toastBanner}
      </>
    );
  }

  // Filter wallet transactions and support thread for active user
  const userTransactions = state.transactions.filter(
    (tx) => tx.userId === state.user.id
  );
  const userSupportMessages = state.supportMessages.filter(
    (m) => m.userId === state.user.id
  );
  const unreadUserMessages = userSupportMessages.filter(
    (m) => m.sender === 'support' && m.readByUser === false
  ).length;
  const pendingCodeRequest =
    state.taskRequests.find(
      (r) => r.userId === state.user.id && r.status === 'code_requested'
    ) || null;

  // Full-screen Task Auth View when user taps "Get Started"
  if (showTaskAuth && selectedTask) {
    const activeReq =
      state.taskRequests.find((r) => r.id === activeTaskRequestId) || null;
    return (
      <>
        <TaskAuthView
          task={selectedTask}
          language={state.language}
          activeRequest={activeReq}
          unreadMessagesCount={unreadUserMessages}
          onBack={() => setShowTaskAuth(false)}
          onSubmitPhone={handleSubmitTaskPhone}
          onSubmitCode={handleSubmitUserTaskCode}
          onResetRequest={() => setActiveTaskRequestId(null)}
          onOpenAdmin={handleSwitchToAdmin}
          onOpenSupport={handleOpenSupport}
        />
        <ActiveModal
          activeModal={activeModal}
          selectedTask={selectedTask}
          language={state.language}
          settings={state.settings}
          user={state.user}
          transactions={userTransactions}
          withdrawAccounts={state.withdrawAccounts}
          teamMembers={state.teamMembers}
          supportMessages={userSupportMessages}
          onClose={() => setActiveModal(null)}
          onNotify={showToast}
          onCompleteTask={handleCompleteTask}
          onWithdraw={handleWithdraw}
          onAddAccount={handleAddAccount}
          onDeleteAccount={handleDeleteAccount}
          onSetDefaultAccount={handleSetDefaultAccount}
          onUpdateProfile={handleUpdateProfile}
          onSendSupportMessage={handleSendSupportMessage}
          onCopyText={handleCopyText}
          onSimulateReferral={handleSimulateReferral}
          onOpenWithdrawal={() => setActiveModal('withdrawal')}
        />
        {toastBanner}
      </>
    );
  }

  // Full-screen Withdrawal page
  if (activeModal === 'withdrawal') {
    return (
      <>
        <WithdrawalPage
          user={state.user}
          language={state.language}
          transactions={userTransactions}
          minWithdraw={state.settings.minWithdraw}
          dailyWithdrawLimit={state.settings.dailyWithdrawLimit}
          withdrawAccounts={state.withdrawAccounts}
          onBack={() => setActiveModal(null)}
          onWithdraw={handleWithdraw}
          onOpenAccounts={() => setActiveModal('accounts')}
          onNotify={showToast}
        />
        {toastBanner}
      </>
    );
  }

  // Full-screen Transaction Details page
  if (activeModal === 'records') {
    return (
      <>
        <TransactionDetailsPage
          language={state.language}
          transactions={userTransactions}
          onBack={() => setActiveModal(null)}
        />
        {toastBanner}
      </>
    );
  }

  // Full-screen Set up login page
  if (activeModal === 'setupLogin') {
    return (
      <>
        <SetupLoginPage
          user={state.user}
          language={state.language}
          onBack={() => setActiveModal(null)}
          onUpdateProfile={handleUpdateProfile}
          onOpenSupport={handleOpenSupport}
          onNotify={showToast}
        />
        {toastBanner}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F7F6] text-slate-900">
      <DesktopSidebar
        activeTab={activeTab}
        language={state.language}
        onSelectTab={setActiveTab}
        onChangeLanguage={handleChangeLanguage}
        onOpenAdmin={handleSwitchToAdmin}
        adminBadgeCount={adminBadgeCount}
      />

      <main className="lg:pl-64 min-h-screen">
        {activeTab === 'home' && (
          <HomeView
            user={state.user}
            language={state.language}
            tasks={state.tasks}
            settings={state.settings}
            adminBadgeCount={adminBadgeCount}
            unreadMessagesCount={unreadUserMessages}
            pendingCodeRequest={pendingCodeRequest}
            recentTransactions={userTransactions}
            onOpenModal={handleOpenModalForUser}
            onStartTask={handleStartTask}
            onOpenCodeRequest={handleOpenCodeRequest}
            onOpenAdmin={handleSwitchToAdmin}
            onGoToWallet={() => setActiveTab('wallet')}
          />
        )}
        {activeTab === 'wallet' && (
          <WalletView
            user={state.user}
            language={state.language}
            transactions={userTransactions}
            withdrawAccounts={state.withdrawAccounts}
            onOpenModal={handleOpenModalForUser}
          />
        )}
        {activeTab === 'mine' && (
          <MineView
            user={state.user}
            language={state.language}
            adminBadgeCount={adminBadgeCount}
            unreadMessagesCount={unreadUserMessages}
            onChangeLanguage={handleChangeLanguage}
            onOpenModal={handleOpenModalForUser}
            onOpenAdmin={handleSwitchToAdmin}
            onLogout={handleLogout}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        language={state.language}
        onSelectTab={setActiveTab}
      />

      <ActiveModal
        activeModal={activeModal}
        selectedTask={selectedTask}
        language={state.language}
        settings={state.settings}
        user={state.user}
        transactions={userTransactions}
        withdrawAccounts={state.withdrawAccounts}
        teamMembers={state.teamMembers}
        supportMessages={userSupportMessages}
        onClose={() => setActiveModal(null)}
        onNotify={showToast}
        onCompleteTask={handleCompleteTask}
        onWithdraw={handleWithdraw}
        onAddAccount={handleAddAccount}
        onDeleteAccount={handleDeleteAccount}
        onSetDefaultAccount={handleSetDefaultAccount}
        onUpdateProfile={handleUpdateProfile}
        onSendSupportMessage={handleSendSupportMessage}
        onCopyText={handleCopyText}
        onSimulateReferral={handleSimulateReferral}
        onOpenWithdrawal={() => setActiveModal('withdrawal')}
      />

      <OfflineIndicator language={state.language} />
      {adminLockOverlay}
      {toastBanner}
    </div>
  );
}
