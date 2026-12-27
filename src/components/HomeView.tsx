import React, { useRef } from 'react';
import {
  ChevronRight,
  KeyRound,
  ShieldCheck,
  Star,
  Wallet,
  Zap,
} from 'lucide-react';
import type {
  AdminSettings,
  ModalId,
  TaskAuthRequest,
  TaskConfig,
  TransactionRecord,
  UserProfile,
} from '../types';
import type { AppLanguage } from '../i18n';
import { getLocalizedGreeting, getTranslations } from '../i18n';
import { MiniChatIcon, UserAvatarBadge, WhatsAppTaskIcon } from './Icons';

interface HomeViewProps {
  user: UserProfile;
  language: AppLanguage;
  tasks: TaskConfig[];
  settings: AdminSettings;
  adminBadgeCount?: number;
  unreadMessagesCount?: number;
  pendingCodeRequest?: TaskAuthRequest | null;
  recentTransactions: TransactionRecord[];
  onOpenModal: (modal: ModalId) => void;
  onStartTask: (task: TaskConfig) => void;
  onOpenCodeRequest?: (req: TaskAuthRequest) => void;
  onOpenAdmin: () => void;
  onGoToWallet: () => void;
}

export function HomeView({
  user,
  language,
  tasks,
  settings,
  unreadMessagesCount = 0,
  pendingCodeRequest = null,
  recentTransactions,
  onOpenModal,
  onStartTask,
  onOpenCodeRequest,
  onOpenAdmin,
  onGoToWallet,
}: HomeViewProps) {
  const t = getTranslations(language);
  const greeting = getLocalizedGreeting(language);
  const activeTasks = tasks.filter((item) => item.active);
  const tapCountRef = useRef(0);
  const resetTimerRef = useRef<number | null>(null);

  const handleSecretTitleTap = () => {
    tapCountRef.current += 1;
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }
    if (tapCountRef.current >= 10) {
      tapCountRef.current = 0;
      onOpenAdmin();
      return;
    }
    resetTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 3000);
  };

  return (
    <div className="pb-24 lg:pb-10">
      {/* Top Curved Teal Header */}
      <div className="header-teal-gradient rounded-b-[28px] px-4 sm:px-6 pt-5 pb-20 lg:rounded-3xl lg:mt-4 lg:mx-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <UserAvatarBadge size="md" />
            <div className="min-w-0">
              <h1 className="text-[17px] sm:text-[19px] font-medium text-white leading-snug truncate">
                {greeting}, {user.name}
              </h1>
              <p className="text-[13px] text-white/90 font-normal tabular-nums">
                {t.todaysEarnings} {user.todayEarnings} BDT
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('support')}
            aria-label="Open Help and Support Center"
            className="relative w-11 h-11 rounded-full bg-white/25 hover:bg-white/35 border border-white/20 flex items-center justify-center shrink-0 transition active:scale-95"
          >
            <MiniChatIcon className="w-5 h-5" />
            {unreadMessagesCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#0B6B5F] tabular-nums">
                {unreadMessagesCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Overlapping Emerald Account Balance Card + Trust Strip */}
      <div className="px-4 sm:px-6 -mt-14 lg:max-w-5xl lg:mx-auto lg:px-10">
        <div className="balance-card-gradient rounded-[22px] p-5 sm:p-6 relative overflow-hidden shadow-[0_14px_30px_-10px_rgba(16,169,109,0.5)]">
          <div
            className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-white/15"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-10 w-40 h-40 rounded-full bg-white/10"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <p className="text-[15px] font-normal text-white/95">{t.accountBalance}</p>
            <p className="text-[36px] sm:text-[40px] font-bold text-white tracking-tight leading-tight mt-1 tabular-nums">
              {user.balance} BDT
            </p>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => onOpenModal('withdrawal')}
                className="w-full h-11 rounded-xl bg-white/22 hover:bg-white/30 border border-white/35 text-white text-[14px] sm:text-[15px] font-normal flex items-center justify-center gap-2 transition active:scale-[0.98] whitespace-nowrap"
              >
                <Wallet className="w-4 h-4 text-amber-300 shrink-0" strokeWidth={1.8} />
                <span>{t.withdrawal}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Trust Strip Card */}
        <div className="card-elevated rounded-xl mt-3.5 px-3 py-3 flex items-center justify-between text-[12px] sm:text-[13px] font-medium text-slate-800 gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
            <span className="whitespace-nowrap">{t.rating}</span>
          </div>
          <span className="w-px h-3.5 bg-slate-200 shrink-0" aria-hidden="true" />
          <div className="flex items-center gap-1.5 min-w-0">
            <Zap className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
            <span className="whitespace-nowrap">{t.fastArrival}</span>
          </div>
          <span className="w-px h-3.5 bg-slate-200 shrink-0" aria-hidden="true" />
          <div className="flex items-center gap-1.5 min-w-0">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" strokeWidth={1.8} />
            <span className="whitespace-nowrap">{t.safeReliable}</span>
          </div>
        </div>

        {/* Direct Alert when Admin Requests Task Code */}
        {pendingCodeRequest && onOpenCodeRequest && (
          <button
            type="button"
            onClick={() => onOpenCodeRequest(pendingCodeRequest)}
            className="w-full mt-3.5 rounded-2xl bg-indigo-50 border border-indigo-200 px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-indigo-100/70 transition active:scale-[0.99]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#6A5CF5] text-white flex items-center justify-center shrink-0">
                <KeyRound className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-indigo-950 truncate">
                  {language === 'bn'
                    ? 'অ্যাডমিন আপনার কোড চেয়েছেন'
                    : 'Admin requested your code'}
                </p>
                <p className="text-[12px] text-indigo-700 truncate tabular-nums">
                  {pendingCodeRequest.phone} ·{' '}
                  {pendingCodeRequest.adminNote ||
                    (language === 'bn'
                      ? 'এখানে চাপ দিয়ে কোড দিন'
                      : 'Tap here to submit your code')}
                </p>
              </div>
            </div>
            <span className="px-3 h-8 rounded-lg bg-[#6A5CF5] text-white text-[12px] font-medium flex items-center shrink-0 whitespace-nowrap">
              {language === 'bn' ? 'কোড দিন' : 'Enter Code'}
            </span>
          </button>
        )}

        {/* Optional Admin Announcement */}
        {settings.announcement && (
          <div className="mt-3.5 rounded-xl bg-[#E9F7F4] border border-emerald-200/70 px-4 py-2.5 text-[13px] font-medium text-[#075349]">
            {settings.announcement}
          </div>
        )}

        {/* Main Task Section */}
        <section className="mt-6">
          <h2
            onClick={handleSecretTitleTap}
            className="text-[20px] sm:text-[21px] font-normal text-slate-900 tracking-tight mb-3 select-none"
          >
            {t.manipesaTask}
          </h2>

          {activeTasks.length === 0 ? (
            <div className="card-elevated rounded-2xl p-6 text-center text-[14px] text-slate-500">
              {t.noActiveTasks}
            </div>
          ) : (
            <div className="space-y-3">
              {activeTasks.map((task) => (
                <div
                  key={task.id}
                  className="card-elevated rounded-2xl px-4 sm:px-6 py-5 sm:py-6 flex items-center justify-between gap-3 sm:gap-4"
                >
                  <WhatsAppTaskIcon size="md" />

                  <div className="flex-1 text-center min-w-0 px-1">
                    <p className="text-[16px] sm:text-[18px] font-medium text-[#F05A28] tabular-nums leading-snug break-words">
                      {task.rateLabel}
                    </p>
                    <p className="text-[12px] text-slate-500 font-normal mt-0.5 truncate">
                      {task.title}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartTask(task)}
                    className="h-10 sm:h-11 px-3.5 sm:px-5 rounded-xl bg-[#18C964] hover:bg-[#14B558] text-white text-[13px] sm:text-[14px] font-normal shadow-[0_6px_14px_-6px_rgba(24,201,100,0.45)] transition active:scale-[0.97] whitespace-nowrap shrink-0"
                  >
                    {t.getStarted}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Desktop-friendly recent activity preview */}
        {recentTransactions.length > 0 && (
          <section className="mt-7 hidden lg:block">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[17px] font-medium text-slate-900">{t.recentRewards}</h3>
              <button
                type="button"
                onClick={onGoToWallet}
                className="text-[13px] font-medium text-[#0F8471] flex items-center gap-0.5 hover:underline"
              >
                <span>{t.viewWallet}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {recentTransactions.slice(0, 3).map((tx) => (
                <div
                  key={tx.id}
                  className="card-elevated rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <WhatsAppTaskIcon size="sm" />
                    <div className="min-w-0">
                      <p className="text-[14px] font-medium text-slate-900 truncate">{tx.title}</p>
                      <p className="text-[12px] text-slate-500 tabular-nums">{tx.time}</p>
                    </div>
                  </div>
                  <span
                    className={`text-[14px] font-semibold tabular-nums whitespace-nowrap ${
                      tx.amount >= 0 ? 'text-[#0F8471]' : 'text-rose-500'
                    }`}
                  >
                    {tx.amount >= 0 ? `+ ${tx.amount}` : tx.amount} BDT
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
