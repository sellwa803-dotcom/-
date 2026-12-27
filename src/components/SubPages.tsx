import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Gift,
  HelpCircle,
} from 'lucide-react';
import type { TransactionRecord, UserProfile, WithdrawAccount } from '../types';
import type { AppLanguage } from '../i18n';
import { getTranslations } from '../i18n';
import { WhatsAppTaskIcon } from './Icons';

interface WithdrawalPageProps {
  user: UserProfile;
  language: AppLanguage;
  transactions: TransactionRecord[];
  minWithdraw: number;
  dailyWithdrawLimit: number;
  withdrawAccounts: WithdrawAccount[];
  onBack: () => void;
  onWithdraw: (amount: number, account: WithdrawAccount) => void;
  onOpenAccounts: () => void;
  onNotify: (msg: string) => void;
}

export function WithdrawalPage({
  user,
  language,
  transactions,
  minWithdraw,
  dailyWithdrawLimit,
  withdrawAccounts,
  onBack,
  onWithdraw,
  onOpenAccounts,
  onNotify,
}: WithdrawalPageProps) {
  const t = getTranslations(language);
  const isBn = language === 'bn';
  const defaultAccount = withdrawAccounts.find((a) => a.isDefault) || withdrawAccounts[0];
  const [selectedId, setSelectedId] = useState(defaultAccount?.id || '');
  const [amountInput, setAmountInput] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  const presets = [150, 200, 300, 1000];

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const todayWithdrawCount = transactions.filter(
    (tx) =>
      tx.type === 'withdrawal' &&
      tx.date === todayStr &&
      tx.status !== 'Rejected'
  ).length;
  const remainingToday = Math.max(0, dailyWithdrawLimit - todayWithdrawCount);
  const limitReached = remainingToday <= 0;

  const activeAccount =
    withdrawAccounts.find((a) => a.id === selectedId) || defaultAccount || null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (limitReached) {
      onNotify(
        isBn
          ? `দৈনিক সীমা শেষ! প্রতিদিন সর্বোচ্চ ${dailyWithdrawLimit} বার উইথড্র করা যাবে।`
          : `Daily limit reached! Max ${dailyWithdrawLimit} withdrawals per day.`
      );
      return;
    }
    if (!activeAccount) {
      onNotify(isBn ? 'প্রথমে একটি উইথড্র অ্যাকাউন্ট যোগ করুন।' : 'Please add a withdrawal account first.');
      onOpenAccounts();
      return;
    }
    const amount = Number(amountInput);
    if (!Number.isFinite(amount) || amount < minWithdraw) {
      onNotify(
        isBn
          ? `সর্বনিম্ন উইথড্র পরিমাণ ${minWithdraw} BDT।`
          : `Minimum withdrawal amount is ${minWithdraw} BDT.`
      );
      return;
    }
    if (amount > user.balance) {
      onNotify(isBn ? 'অ্যাকাউন্টে পর্যাপ্ত ব্যালেন্স নেই।' : 'Insufficient Account Balance.');
      return;
    }
    onWithdraw(amount, activeAccount);
    onBack();
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-10">
      {/* Top Bar */}
      <header className="bg-[#39A99A] text-white sticky top-0 z-20">
        <div className="max-w-lg mx-auto h-14 px-2 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[18px] font-semibold tracking-tight">{t.withdrawal}</h1>
          <div className="w-10" aria-hidden="true" />
        </div>
      </header>

      {/* Curved Balance Banner */}
      <section className="bg-gradient-to-b from-[#17A086] to-[#2AA894] rounded-b-[28px] pt-5 pb-8 px-5 text-center text-white">
        <p className="text-[16px] font-normal text-white/95">{t.accountBalance}</p>
        <p className="text-[36px] font-semibold tracking-tight tabular-nums mt-1.5 leading-tight">
          {user.balance} BDT
        </p>
      </section>

      <main className="max-w-lg mx-auto px-4 pt-5 space-y-5">
        {/* Fast Arrival Info Banner */}
        <div className="rounded-[16px] border border-[#54B98E] bg-[#EBFFF3] px-4 py-3.5 flex items-center gap-3.5">
          <div className="w-10 h-10 shrink-0 flex items-center justify-center text-[28px] leading-none" aria-hidden="true">
            🚀
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-[#0B6B58] leading-snug">
              {isBn
                ? '🚀 দ্রুত পেমেন্ট · ২৪/৭ সাপোর্ট · ১০০%'
                : '🚀 Fast Arrival · 24/7 Support · 100%'}
            </p>
            <p className="text-[12px] text-[#177E67] leading-snug mt-1">
              {isBn
                ? '৫-৩০ মিনিটের মধ্যে উইথড্র প্রসেস করা হয়। সম্পূর্ণ নিরাপদ লেনদেন।'
                : 'Withdrawals processed within 5-30 mins. Fully insured transactions.'}
            </p>
          </div>
        </div>

        {/* Main Withdrawal Card */}
        <form
          onSubmit={handleSubmit}
          className="rounded-[20px] bg-white shadow-[0_10px_30px_-8px_rgba(15,23,42,0.12)] border border-slate-100 p-5 space-y-5"
        >
          <div>
            <label
              htmlFor="withdraw-amount-input"
              className="block text-[13px] font-normal text-slate-700"
            >
              {isBn ? 'উইথড্র পরিমাণ' : 'Withdrawal amount'}
            </label>
            <div className="flex items-baseline gap-2.5 mt-2">
              <input
                id="withdraw-amount-input"
                type="number"
                inputMode="decimal"
                placeholder="0.0"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                className="w-36 max-w-[65%] bg-transparent text-[34px] font-bold text-slate-900 placeholder:text-slate-900 tabular-nums focus:outline-none leading-tight"
              />
              <span className="text-[14px] font-normal text-slate-700">BDT</span>
            </div>

            {/* Required Preset Buttons: 150, 200, 300, 1000 */}
            <div className="grid grid-cols-4 gap-2 mt-4">
              {presets.map((val) => {
                const isActive = Number(amountInput) === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmountInput(String(val))}
                    className={`h-9 rounded-[8px] border text-[13.5px] font-medium tabular-nums transition ${
                      isActive
                        ? 'border-[#0F8471] bg-[#E9F7F4] text-[#0F8471]'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-[#2FA89B]'
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>

            <p className="text-[11.5px] text-slate-400 tabular-nums mt-2.5">
              {t.minLabel} {minWithdraw} BDT · {t.dailyLimitLabel}: {todayWithdrawCount}/
              {dailyWithdrawLimit} {t.usedLabel}
            </p>
          </div>

          {limitReached && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700">
              {t.dailyLimitAlert}
            </div>
          )}

          {/* Account Selector Row */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                if (withdrawAccounts.length === 0) {
                  onOpenAccounts();
                } else {
                  setShowPicker((prev) => !prev);
                }
              }}
              className="w-full h-[56px] rounded-[16px] border border-slate-200 bg-white px-4 flex items-center justify-between gap-3 hover:border-slate-300 transition"
            >
              <span className="text-[14px] font-normal text-slate-700">
                {isBn ? 'অ্যাকাউন্ট' : 'Account'}
              </span>
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[14px] font-normal text-slate-800 tabular-nums truncate">
                  {activeAccount
                    ? activeAccount.accountNumber
                    : isBn
                      ? 'অ্যাকাউন্ট যোগ করুন'
                      : 'Add account'}
                </span>
                <ChevronRight
                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                    showPicker ? 'rotate-90' : ''
                  }`}
                />
              </div>
            </button>

            {showPicker && withdrawAccounts.length > 0 && (
              <div className="rounded-[14px] border border-slate-200 bg-[#FAFCFC] p-2 space-y-1.5">
                {withdrawAccounts.map((acc) => {
                  const selected = activeAccount?.id === acc.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(acc.id);
                        setShowPicker(false);
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-left transition ${
                        selected
                          ? 'bg-[#E9F7F4] text-[#0F8471]'
                          : 'hover:bg-white text-slate-700'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium">{acc.provider}</p>
                        <p className="text-[12.5px] tabular-nums opacity-85">{acc.accountNumber}</p>
                      </div>
                      <span
                        className={`w-4 h-4 rounded-full border-2 shrink-0 ${
                          selected ? 'border-[#0F8471] bg-[#0F8471]' : 'border-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={onOpenAccounts}
                  className="w-full py-2 text-[12.5px] font-medium text-[#0F8471] hover:underline text-center"
                >
                  {isBn ? '+ নতুন অ্যাকাউন্ট যোগ বা পরিবর্তন করুন' : '+ Manage / Add Withdraw Account'}
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={limitReached}
            className={`w-full h-[50px] rounded-[14px] text-white text-[16px] font-medium transition ${
              limitReached
                ? 'bg-slate-300 cursor-not-allowed'
                : 'cta-emerald-gradient shadow-[0_8px_20px_-6px_rgba(24,201,100,0.5)] hover:brightness-105'
            }`}
          >
            {limitReached
              ? `${t.dailyLimitReached} (${dailyWithdrawLimit}/${dailyWithdrawLimit})`
              : isBn
                ? 'রিসিভ করুন'
                : 'Received'}
          </button>
        </form>
      </main>
    </div>
  );
}

interface TransactionDetailsPageProps {
  language: AppLanguage;
  transactions: TransactionRecord[];
  onBack: () => void;
}

export function TransactionDetailsPage({
  language,
  transactions,
  onBack,
}: TransactionDetailsPageProps) {
  const t = getTranslations(language);
  const isBn = language === 'bn';
  const [filter, setFilter] = useState<'all' | 'revenue' | 'expenses'>('all');

  const filtered = transactions.filter((tx) => {
    if (filter === 'revenue') return tx.amount > 0;
    if (filter === 'expenses') return tx.amount < 0;
    return true;
  });

  const tabs: { id: 'all' | 'revenue' | 'expenses'; label: string }[] = [
    { id: 'all', label: isBn ? 'সব' : 'All' },
    { id: 'revenue', label: isBn ? 'আয়' : 'Revenue' },
    { id: 'expenses', label: isBn ? 'খরচ' : 'Expenses' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-10">
      <header className="bg-gradient-to-b from-[#0E8D78] to-[#129D84] text-white sticky top-0 z-20">
        <div className="max-w-lg mx-auto h-14 px-2 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[18px] font-semibold tracking-tight">
            {isBn ? 'লেনদেনের বিবরণ' : 'Transaction Details'}
          </h1>
          <div className="w-10" aria-hidden="true" />
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 pt-5">
        {/* Three Pill Filter Tabs */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`h-[40px] rounded-full text-[14px] font-normal transition ${
                  active
                    ? 'bg-[#0C7D6F] text-white shadow-sm'
                    : 'bg-[#F2F4F4] text-[#9BA3A6] hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-[18px] bg-[#FAFCFC] border border-slate-100 py-14 text-center">
            <p className="text-[14px] text-slate-400">{t.noTransactions}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((tx) => {
              const isSignUp = tx.title.toLowerCase().includes('sign-up');
              return (
                <div
                  key={tx.id}
                  className="rounded-[16px] bg-white shadow-[0_6px_22px_-6px_rgba(15,23,42,0.1)] border border-slate-50 px-4 py-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {tx.type === 'withdrawal' ? (
                      <div className="w-11 h-11 rounded-md bg-rose-50 flex items-center justify-center shrink-0">
                        <ArrowUpRight className="w-5 h-5 text-rose-500" />
                      </div>
                    ) : isSignUp ? (
                      <div className="w-11 h-11 rounded-md bg-[#F6F8F8] flex items-center justify-center shrink-0">
                        <Gift className="w-5 h-5 text-emerald-600/70" />
                      </div>
                    ) : (
                      <WhatsAppTaskIcon size="sm" />
                    )}
                    <div className="min-w-0">
                      <p className="text-[15px] font-normal text-slate-900 truncate leading-snug">
                        {tx.title}
                      </p>
                      <p className="text-[12px] text-slate-400 tabular-nums mt-0.5">
                        {tx.date} {tx.time}
                      </p>
                      {tx.status === 'Processing' && (
                        <p className="text-[11px] font-medium text-amber-600 mt-0.5">
                          {t.pending}
                        </p>
                      )}
                      {tx.status === 'Rejected' && (
                        <p className="text-[11px] font-medium text-rose-500 mt-0.5">
                          {t.rejectedRefunded}
                        </p>
                      )}
                    </div>
                  </div>
                  <span
                    className={`text-[14.5px] font-medium tabular-nums whitespace-nowrap ${
                      tx.amount >= 0 ? 'text-[#0F8471]' : 'text-rose-500'
                    }`}
                  >
                    {tx.amount >= 0 ? `+ ${tx.amount}` : `- ${Math.abs(tx.amount)}`} BDT
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

interface SetupLoginPageProps {
  user: UserProfile;
  language: AppLanguage;
  onBack: () => void;
  onUpdateProfile: (name: string, phone: string, newPassword?: string) => void;
  onOpenSupport: () => void;
  onNotify: (msg: string) => void;
}

export function SetupLoginPage({
  user,
  language,
  onBack,
  onUpdateProfile,
  onOpenSupport,
  onNotify,
}: SetupLoginPageProps) {
  const t = getTranslations(language);
  const isBn = language === 'bn';
  const [originalPassword, setOriginalPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (user.password && originalPassword !== user.password) {
      setError(
        isBn
          ? 'বর্তমান (আগের) পাসওয়ার্ডটি সঠিক নয়।'
          : 'Original password is incorrect.'
      );
      return;
    }
    if (newPassword.trim().length < 4) {
      setError(
        isBn
          ? 'নতুন পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।'
          : 'New password must be at least 4 characters.'
      );
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(
        isBn
          ? 'নতুন পাসওয়ার্ড এবং কনফার্ম পাসওয়ার্ড মেলেনি।'
          : 'New password and confirm password do not match.'
      );
      return;
    }

    onUpdateProfile(user.name, user.phone, newPassword.trim());
    onNotify(isBn ? 'পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!' : 'Password updated successfully!');
    onBack();
  };

  return (
    <div className="min-h-screen bg-[#075C52] text-white">
      <header className="sticky top-0 z-20 bg-[#075C52]">
        <div className="max-w-lg mx-auto h-14 px-2 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-[18px] font-semibold tracking-tight">{t.setupLogin}</h1>
          <div className="w-10" aria-hidden="true" />
        </div>
      </header>

      <main className="max-w-lg mx-auto px-5 pt-7 pb-12">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <input
              type="password"
              value={originalPassword}
              onChange={(e) => setOriginalPassword(e.target.value)}
              placeholder={
                isBn
                  ? 'আপনার আগের পাসওয়ার্ড লিখুন'
                  : 'Enter your Original password'
              }
              className="w-full h-[54px] rounded-[16px] bg-white px-4 text-[14px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/40"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-[13.5px] font-normal text-white/85 px-1">
              {isBn ? 'নতুন পাসওয়ার্ড' : 'New Password'}
            </label>
            <div className="relative">
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder={isBn ? 'আপনার পাসওয়ার্ড লিখুন' : 'Enter your password'}
                className="w-full h-[54px] rounded-[16px] bg-white pl-4 pr-12 text-[14px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
              <button
                type="button"
                onClick={() => setShowNew((v) => !v)}
                aria-label={showNew ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600"
              >
                {showNew ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-[13.5px] font-normal text-white/85 px-1">
              {isBn ? 'পাসওয়ার্ড নিশ্চিত করুন' : 'Confirm Password'}
            </label>
            <div className="relative">
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={isBn ? 'আবার পাসওয়ার্ড লিখুন' : 'Confirm your password'}
                className="w-full h-[54px] rounded-[16px] bg-white pl-4 pr-12 text-[14px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                aria-label={showConfirm ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600"
              >
                {showConfirm ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-[13px] text-amber-200 text-center bg-black/15 rounded-xl px-3.5 py-2.5">
              {error}
            </p>
          )}

          <div className="pt-3 flex justify-center">
            <button
              type="submit"
              className="w-[78%] h-[48px] rounded-full bg-[#38978A] hover:bg-[#41A799] text-white text-[15px] font-medium transition shadow-sm"
            >
              {isBn ? 'পাসওয়ার্ড রিসেট করুন' : 'Reset password'}
            </button>
          </div>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={onOpenSupport}
              className="inline-flex items-center gap-2 text-[13.5px] font-normal text-white/90 hover:text-white transition"
            >
              <span className="w-4 h-4 rounded-[3px] bg-[#F59E0B] text-[#075C52] flex items-center justify-center">
                <HelpCircle className="w-3 h-3 stroke-[2.5]" />
              </span>
              <span>{isBn ? 'পাসওয়ার্ড ভুলে গেছেন?' : 'Forgot password?'}</span>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
