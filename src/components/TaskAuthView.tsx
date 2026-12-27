import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Coins,
  KeyRound,
  MessageSquareMore,
  Play,
  Wallet,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import type { TaskAuthRequest, TaskConfig } from '../types';
import type { AppLanguage } from '../i18n';
import { getTranslations } from '../i18n';

interface TaskAuthViewProps {
  task: TaskConfig;
  language: AppLanguage;
  activeRequest: TaskAuthRequest | null;
  unreadMessagesCount?: number;
  onBack: () => void;
  onSubmitPhone: (normalizedPhone: string) => void;
  onSubmitCode: (requestId: string, code: string) => void;
  onResetRequest: () => void;
  onOpenAdmin: () => void;
  onOpenSupport?: () => void;
}

function BangladeshFlag() {
  return (
    <svg
      viewBox="0 0 28 18"
      className="w-7 h-[18px] rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]"
      aria-label="Bangladesh flag"
    >
      <rect width="28" height="18" fill="#006A4E" />
      <circle cx="12.5" cy="9" r="5.2" fill="#F42A41" />
    </svg>
  );
}

export function normalizeBDPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  // Accept +8801XXXXXXXXX, 8801XXXXXXXXX, 01XXXXXXXXX, or 1XXXXXXXXX
  let local = digits;
  if (local.startsWith('880')) {
    local = local.slice(3);
  }
  if (local.startsWith('0')) {
    local = local.slice(1);
  }
  if (/^1[3-9]\d{8}$/.test(local)) {
    return `+880 ${local}`;
  }
  return null;
}

export function TaskAuthView({
  task,
  language,
  activeRequest,
  unreadMessagesCount = 0,
  onBack,
  onSubmitPhone,
  onSubmitCode,
  onResetRequest,
  onOpenSupport,
}: TaskAuthViewProps) {
  const t = getTranslations(language);
  const isBn = language === 'bn';
  const [phoneInput, setPhoneInput] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [error, setError] = useState('');
  const [tutorialModal, setTutorialModal] = useState<'video' | 'text' | null>(null);

  const handleStartTask = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const normalized = normalizeBDPhone(phoneInput);
    if (!normalized) {
      setError(
        isBn
          ? 'সঠিক বাংলাদেশী নাম্বার দিন (যেমন: 017XXXXXXXX বা 17XXXXXXXX)'
          : 'Enter a valid Bangladeshi number (e.g. 017XXXXXXXX or 17XXXXXXXX).'
      );
      return;
    }
    onSubmitPhone(normalized);
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!activeRequest) return;
    const trimmed = codeInput.trim();
    if (trimmed.length < 4) {
      setError(
        isBn
          ? 'কমপক্ষে ৪ সংখ্যার সঠিক কোড লিখুন।'
          : 'Please enter a valid code (at least 4 characters).'
      );
      return;
    }
    onSubmitCode(activeRequest.id, trimmed);
    setCodeInput('');
  };

  const estDailyLabel = task.rateLabel.match(/\d+/)?.[0] || String(task.reward);

  return (
    <div className="min-h-screen bg-[#F5F7F8] flex flex-col">
      {/* Top White Bar matching screenshot */}
      <header className="sticky top-0 z-30 h-14 bg-white border-b border-slate-100 px-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-900 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <h1 className="text-[19px] font-bold text-slate-900 tabular-nums flex items-center gap-1.5">
          <span>{task.rateLabel}</span>
          <Coins className="w-5 h-5 text-amber-500" />
        </h1>

        {onOpenSupport ? (
          <button
            type="button"
            onClick={onOpenSupport}
            aria-label="Message Admin"
            className="relative w-10 h-10 rounded-full hover:bg-emerald-50 flex items-center justify-center text-[#0F8471] transition"
          >
            <MessageSquareMore className="w-5 h-5" />
            {unreadMessagesCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {unreadMessagesCount}
              </span>
            )}
          </button>
        ) : (
          <div className="w-10" aria-hidden="true" />
        )}
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 pb-28">
        {/* Vibrant Purple Gradient Banner matching screenshot */}
        <section
          className="relative overflow-hidden px-4 sm:px-6 pt-7 pb-6 text-center text-white lg:rounded-b-3xl"
          style={{
            background: 'linear-gradient(135deg, #8B46FF 0%, #6A5CF5 52%, #5C6CFF 100%)',
          }}
        >
          <div
            className="pointer-events-none absolute -top-10 -right-12 w-44 h-44 rounded-full bg-white/15"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-14 -left-10 w-36 h-36 rounded-full bg-white/12"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-xl mx-auto">
            <p className="text-[15px] font-bold text-white flex items-center justify-center gap-1.5">
              <span>{t.autoPilotTitle}</span>
            </p>
            <p className="text-[36px] sm:text-[42px] font-extrabold tracking-tight leading-tight mt-1 tabular-nums">
              BDT <span className="text-white/95">~{estDailyLabel}</span>
            </p>
            <p className="text-[13px] font-medium text-white/85 mt-0.5">{t.estDaily}</p>

            <div className="mt-5 rounded-2xl bg-white/18 backdrop-blur-sm border border-white/20 px-3 py-3 flex items-center justify-between gap-2 text-left">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <div className="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5 text-amber-500 fill-amber-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-white/85 leading-tight truncate">
                    {t.autoSend}
                  </p>
                  <p className="text-[12px] sm:text-[13px] font-bold text-white leading-tight truncate">
                    {t.aiMatched}
                  </p>
                </div>
              </div>

              <span className="text-white/80 font-bold text-[16px] shrink-0" aria-hidden="true">
                +
              </span>

              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <div className="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center shrink-0">
                  <Wallet className="w-5 h-5 text-amber-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-white/85 leading-tight truncate">
                    {t.completionEarnings}
                  </p>
                  <p className="text-[12px] sm:text-[13px] font-bold text-white leading-tight truncate">
                    {t.creditedImmediately}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="px-4 sm:px-6 mt-4 max-w-xl mx-auto space-y-4">
          <div className="grid grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => setTutorialModal('video')}
              className="card-elevated rounded-2xl overflow-hidden text-center group active:scale-[0.98] transition"
            >
              <div className="h-[104px] bg-gradient-to-br from-[#0A7763] to-[#085A4B] flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md group-hover:scale-105 transition">
                  <Play className="w-6 h-6 text-[#0A7763] fill-[#0A7763] ml-0.5" />
                </span>
              </div>
              <p className="py-3 text-[14px] font-semibold text-slate-800">{t.videoTutorial}</p>
            </button>

            <button
              type="button"
              onClick={() => setTutorialModal('text')}
              className="card-elevated rounded-2xl overflow-hidden text-center group active:scale-[0.98] transition"
            >
              <div className="h-[104px] bg-gradient-to-br from-[#19C46C] to-[#119E7A] flex items-center justify-center">
                <span className="w-12 h-12 rounded-2xl bg-white/95 flex items-center justify-center shadow-md group-hover:scale-105 transition">
                  <BookOpen className="w-6 h-6 text-[#0F8471]" />
                </span>
              </div>
              <p className="py-3 text-[14px] font-semibold text-slate-800">
                {t.imageTextTutorial}
              </p>
            </button>
          </div>

          {!activeRequest && (
            <form
              id="task-auth-phone-form"
              onSubmit={handleStartTask}
              className="card-elevated rounded-2xl p-5"
            >
              <h2 className="text-[19px] font-bold text-slate-900">{t.enterWhatsappNumber}</h2>
              <p className="text-[13px] text-slate-500 mt-1 leading-relaxed">
                {t.enterWhatsappSub}
              </p>

              <div className="mt-4 h-[54px] rounded-xl bg-white border border-slate-200 focus-within:border-[#7B5CFA] focus-within:ring-2 focus-within:ring-[#7B5CFA]/20 px-3.5 flex items-center gap-2.5 transition">
                <BangladeshFlag />
                <span className="text-[15px] font-semibold text-slate-900 shrink-0 tabular-nums">
                  +880
                </span>
                <span className="w-px h-5 bg-slate-200 shrink-0" aria-hidden="true" />
                <input
                  type="tel"
                  inputMode="numeric"
                  value={phoneInput}
                  onChange={(e) => {
                    setPhoneInput(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={t.whatsappPlaceholder}
                  aria-label="Bangladeshi WhatsApp number"
                  className="flex-1 min-w-0 bg-transparent text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none tabular-nums"
                />
              </div>

              {error && (
                <p className="text-[13px] font-medium text-rose-600 mt-2.5" role="alert">
                  {error}
                </p>
              )}
            </form>
          )}

          {/* Step 2: Waiting for Admin to request code */}
          {activeRequest?.status === 'waiting_admin' && (
            <div className="card-elevated rounded-2xl p-5 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6 text-amber-500" />
              </div>
              <h2 className="text-[18px] font-bold text-slate-900">
                {t.waitingAdminRequest}
              </h2>
              <p className="text-[14px] font-semibold text-[#0F8471] tabular-nums">
                {activeRequest.phone}
              </p>
              <p className="text-[13px] text-slate-500 leading-relaxed">
                {isBn
                  ? 'আপনার নাম্বারটি অ্যাডমিন প্যানেলে পাঠানো হয়েছে। অ্যাডমিন কোড চাইলে এখানে কোড দেওয়ার বক্স চালু হবে।'
                  : 'Your number has been sent to Admin. The code input box will appear here once Admin requests your code.'}
              </p>
              <div className="flex items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onResetRequest}
                  className="h-10 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[13px] font-semibold transition"
                >
                  {t.changeNumber}
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Admin requested code — User enters code */}
          {activeRequest?.status === 'code_requested' && (
            <form
              id="task-auth-code-form"
              onSubmit={handleCodeSubmit}
              className="card-elevated rounded-2xl p-5 space-y-3.5 border border-[#7B5CFA]/30"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                  <KeyRound className="w-5 h-5 text-[#6A5CF5]" />
                </div>
                <div>
                  <h2 className="text-[17px] font-bold text-slate-900">{t.enterVerificationCode}</h2>
                  <p className="text-[12px] text-slate-500 tabular-nums">
                    {isBn ? 'নাম্বার:' : 'Number:'} {activeRequest.phone}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-indigo-50/70 px-3.5 py-2.5 text-[13px] font-medium text-indigo-900">
                {activeRequest.adminNote ||
                  (isBn
                    ? 'অ্যাডমিন আপনার টাস্ক ভেরিফিকেশন কোড চেয়েছেন। নিচে কোডটি লিখে সাবমিট করুন।'
                    : 'Admin has requested your task verification code. Enter the code below to submit.')}
              </div>

              <input
                type="text"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  if (error) setError('');
                }}
                placeholder={isBn ? 'কোড লিখুন (যেমন: 482195)' : 'Enter code (e.g. 482195)'}
                aria-label="Enter verification code"
                className="w-full h-[52px] px-4 rounded-xl bg-white border border-slate-200 focus:border-[#7B5CFA] focus:ring-2 focus:ring-[#7B5CFA]/20 text-[18px] font-bold tracking-widest text-center text-slate-900 placeholder:text-slate-400 placeholder:tracking-normal placeholder:font-normal placeholder:text-[14px] focus:outline-none tabular-nums"
              />

              {error && (
                <p className="text-[13px] font-medium text-rose-600" role="alert">
                  {error}
                </p>
              )}
            </form>
          )}

          {/* Step 4: Code submitted — Waiting Admin approval */}
          {activeRequest?.status === 'code_submitted' && (
            <div className="card-elevated rounded-2xl p-5 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6 text-[#6A5CF5]" />
              </div>
              <h2 className="text-[18px] font-bold text-slate-900">{t.codeSubmitted}</h2>
              <p className="text-[14px] text-slate-600">
                {isBn ? 'জমা দেওয়া কোড:' : 'Submitted Code:'}{' '}
                <span className="font-extrabold text-[#6A5CF5] tracking-wider tabular-nums">
                  {activeRequest.userCode}
                </span>
              </p>
              <p className="text-[13px] text-slate-500">
                {isBn
                  ? `অ্যাডমিন কোডটি যাচাই করে Approve করলেই আপনার ব্যালেন্সে +${activeRequest.taskReward} BDT যোগ হয়ে যাবে।`
                  : `Once Admin verifies and approves your code, +${activeRequest.taskReward} BDT will be credited to your balance.`}
              </p>
            </div>
          )}

          {/* Step 5: Approved */}
          {activeRequest?.status === 'approved' && (
            <div className="card-elevated rounded-2xl p-5 text-center space-y-3">
              <CheckCircle2 className="w-14 h-14 text-[#18C964] mx-auto" />
              <h2 className="text-[20px] font-bold text-slate-900">{t.taskApproved}</h2>
              <p className="text-[14px] text-slate-600">
                <span className="font-extrabold text-[#0F8471] tabular-nums">
                  +{activeRequest.taskReward} BDT
                </span>{' '}
                {isBn
                  ? 'আপনার অ্যাকাউন্ট ব্যালেন্সে যুক্ত হয়েছে।'
                  : 'has been credited to your Account Balance.'}
              </p>
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onResetRequest}
                  className="flex-1 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[14px] font-semibold transition"
                >
                  {t.newNumber}
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="flex-1 h-11 rounded-xl bg-[#18C964] hover:bg-[#14B558] text-white text-[14px] font-bold transition"
                >
                  {t.backHome}
                </button>
              </div>
            </div>
          )}

          {/* Step 6: Rejected */}
          {activeRequest?.status === 'rejected' && (
            <div className="card-elevated rounded-2xl p-5 text-center space-y-3">
              <XCircle className="w-14 h-14 text-rose-500 mx-auto" />
              <h2 className="text-[19px] font-bold text-slate-900">{t.requestRejected}</h2>
              <p className="text-[13px] text-slate-500">
                {isBn
                  ? 'অ্যাডমিন এই অনুরোধটি বাতিল করেছেন। অনুগ্রহ করে আবার চেষ্টা করুন।'
                  : 'Admin rejected this request. Please try again.'}
              </p>
              <button
                type="button"
                onClick={onResetRequest}
                className="h-11 px-6 rounded-xl bg-[#7B5CFA] hover:bg-[#6A4CE5] text-white text-[14px] font-bold transition"
              >
                {t.tryAgain}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Sticky CTA matching screenshot */}
      {(!activeRequest || activeRequest.status === 'code_requested') && (
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-100 px-4 sm:px-6 py-3.5 pb-safe">
          <div className="max-w-xl mx-auto">
            {!activeRequest ? (
              <button
                type="submit"
                form="task-auth-phone-form"
                className="w-full h-[52px] rounded-xl text-white text-[16px] font-semibold shadow-[0_8px_20px_-6px_rgba(123,92,250,0.6)] hover:brightness-105 active:scale-[0.99] transition"
                style={{
                  background: 'linear-gradient(90deg, #8A5CFF 0%, #6C63FF 100%)',
                }}
              >
                {t.startTask}
              </button>
            ) : (
              <button
                type="submit"
                form="task-auth-code-form"
                className="w-full h-[52px] rounded-xl text-white text-[16px] font-semibold shadow-[0_8px_20px_-6px_rgba(123,92,250,0.6)] hover:brightness-105 active:scale-[0.99] transition"
                style={{
                  background: 'linear-gradient(90deg, #8A5CFF 0%, #6C63FF 100%)',
                }}
              >
                {t.submitCode}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Tutorial Modal */}
      {tutorialModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setTutorialModal(null)}
        >
          <div
            className="w-full sm:max-w-[420px] bg-white rounded-t-[28px] sm:rounded-2xl p-5 space-y-4 animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[17px] font-bold text-slate-900">
                {tutorialModal === 'video' ? 'Video Tutorial Guide' : 'Image & Text Tutorial'}
              </h3>
              <button
                type="button"
                onClick={() => setTutorialModal(null)}
                aria-label="Close tutorial"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {tutorialModal === 'video' ? (
              <div className="rounded-2xl bg-gradient-to-br from-[#0A7763] to-[#085A4B] p-6 text-center text-white space-y-3">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto">
                  <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                </div>
                <p className="text-[15px] font-bold">Quick Walkthrough (3 Steps)</p>
                <p className="text-[13px] text-emerald-100 leading-relaxed">
                  ১. +880 সহ যেকোনো বাংলাদেশী নাম্বার লিখুন → ২. Start task চাপুন → ৩. অ্যাডমিন কোড
                  চাইলে আপনার কোডটি লিখে সাবমিট করুন।
                </p>
              </div>
            ) : (
              <ol className="space-y-3 text-[14px] text-slate-700 leading-relaxed">
                <li className="rounded-xl bg-[#F5F8FA] p-3">
                  <span className="font-bold text-[#0F8471]">Step 1:</span> নিচের বক্সে আপনার
                  বাংলাদেশী নাম্বার (`01XXXXXXXXX`) লিখে <strong>Start task</strong> বাটনে ক্লিক
                  করুন।
                </li>
                <li className="rounded-xl bg-[#F5F8FA] p-3">
                  <span className="font-bold text-[#0F8471]">Step 2:</span> অ্যাডমিন প্যানেলে আপনার
                  অনুরোধটি যাবে এবং অ্যাডমিন আপনার কাছে কোড চাইবে।
                </li>
                <li className="rounded-xl bg-[#F5F8FA] p-3">
                  <span className="font-bold text-[#0F8471]">Step 3:</span> কোড দেওয়ার বক্স এলে
                  কোডটি লিখে <strong>Submit Code</strong> চাপুন। অ্যাডমিন Approve করলেই ব্যালেন্স
                  যুক্ত হবে।
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setTutorialModal(null)}
              className="w-full h-11 rounded-xl bg-[#0F8471] text-white text-[14px] font-bold"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
