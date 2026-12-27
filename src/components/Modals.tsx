import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Copy,
  ImagePlus,
  MessageCircle,
  Send,
  Share2,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import type {
  AdminSettings,
  ModalId,
  SupportMessage,
  TaskConfig,
  TeamMember,
  TransactionRecord,
  UserProfile,
  WithdrawAccount,
  WithdrawProvider,
} from '../types';
import type { AppLanguage, Translations } from '../i18n';
import { getTranslations } from '../i18n';
import { compressChatImage, normalizeChannelUrl } from '../utils/chatMedia';
import { WhatsAppTaskIcon } from './Icons';

interface ModalShellProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

function ModalShell({ title, onClose, children }: ModalShellProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-[440px] max-h-[88vh] bg-white rounded-t-[28px] sm:rounded-[24px] shadow-2xl flex flex-col animate-sheet-up overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <span className="w-10 h-1.5 rounded-full bg-slate-200" aria-hidden="true" />
        </div>
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <h2 className="text-[17px] font-bold text-slate-900">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}

interface ActiveModalProps {
  activeModal: ModalId;
  selectedTask: TaskConfig | null;
  language?: AppLanguage;
  settings: AdminSettings;
  user: UserProfile;
  transactions: TransactionRecord[];
  withdrawAccounts: WithdrawAccount[];
  teamMembers: TeamMember[];
  supportMessages: SupportMessage[];
  onClose: () => void;
  onNotify: (msg: string) => void;
  onCompleteTask: (task: TaskConfig) => void;
  onWithdraw: (amount: number, account: WithdrawAccount) => void;
  onAddAccount: (provider: WithdrawProvider, accountNumber: string, accountHolder: string) => void;
  onDeleteAccount: (id: string) => void;
  onSetDefaultAccount: (id: string) => void;
  onUpdateProfile: (name: string, phone: string, newPassword?: string) => void;
  onSendSupportMessage: (text: string, imageDataUrl?: string) => void;
  onCopyText: (text: string, label: string) => void;
  onSimulateReferral: () => void;
  onOpenWithdrawal?: () => void;
}

export function ActiveModal({
  activeModal,
  selectedTask,
  language = 'en',
  settings,
  user,
  withdrawAccounts,
  teamMembers,
  supportMessages,
  onClose,
  onNotify,
  onCompleteTask,
  onAddAccount,
  onDeleteAccount,
  onSetDefaultAccount,
  onSendSupportMessage,
  onCopyText,
  onSimulateReferral,
  onOpenWithdrawal,
}: ActiveModalProps) {
  if (!activeModal) return null;

  const t = getTranslations(language);
  const inviteLink = `https://www.manipesa.com/home?invite_code=${user.inviteCode}`;

  switch (activeModal) {
    case 'task':
      return (
        <TaskModal
          task={selectedTask}
          inviteLink={inviteLink}
          onClose={onClose}
          onCopyText={onCopyText}
          onCompleteTask={onCompleteTask}
        />
      );
    case 'withdrawal':
    case 'records':
    case 'setupLogin':
      return null;
    case 'accounts':
      return (
        <AccountsModal
          t={t}
          language={language}
          withdrawAccounts={withdrawAccounts}
          onClose={onClose}
          onAddAccount={onAddAccount}
          onDeleteAccount={onDeleteAccount}
          onSetDefaultAccount={onSetDefaultAccount}
          onOpenWithdrawal={() => {
            if (onOpenWithdrawal) {
              onOpenWithdrawal();
            } else {
              onClose();
            }
          }}
        />
      );
    case 'support':
      return (
        <SupportModal
          language={language}
          settings={settings}
          messages={supportMessages}
          onClose={onClose}
          onSend={onSendSupportMessage}
          onNotify={onNotify}
        />
      );
    case 'invite':
    case 'teamMembers':
    case 'share':
    default:
      return null;
  }
}

function TaskModal({
  task,
  inviteLink,
  onClose,
  onCopyText,
  onCompleteTask,
}: {
  task: TaskConfig | null;
  inviteLink: string;
  onClose: () => void;
  onCopyText: (text: string, label: string) => void;
  onCompleteTask: (task: TaskConfig) => void;
}) {
  const [step, setStep] = useState<'ready' | 'shared' | 'done'>('ready');
  const activeTask: TaskConfig = task || {
    id: 'task-default',
    title: 'WhatsApp Link Share Task',
    rateLabel: '৳300/কাজ',
    reward: 3,
    messageTemplate:
      'Join ManiPesa and earn daily rewards by sharing simple tasks! Register free: {{inviteLink}}',
    active: true,
  };
  const adText = activeTask.messageTemplate.replaceAll('{{inviteLink}}', inviteLink);

  const handleCopyAndShare = () => {
    onCopyText(adText, 'Task message');
    setStep('shared');
  };

  const handleClaim = () => {
    onCompleteTask(activeTask);
    setStep('done');
  };

  return (
    <ModalShell title={activeTask.title} onClose={onClose}>
      <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F4F9F7] border border-emerald-100">
        <WhatsAppTaskIcon size="md" />
        <div className="min-w-0">
          <p className="text-[18px] font-bold text-[#F05A28] tabular-nums">{activeTask.rateLabel}</p>
          <p className="text-[13px] text-slate-600">
            Instant reward{' '}
            <span className="font-bold text-[#0F8471]">+{activeTask.reward} BDT</span> per verified
            message share
          </p>
        </div>
      </div>

      {step === 'done' ? (
        <div className="text-center py-6 space-y-3">
          <CheckCircle2 className="w-14 h-14 text-[#18C964] mx-auto" />
          <h3 className="text-[20px] font-bold text-slate-900">Reward Credited!</h3>
          <p className="text-[14px] text-slate-600">
            <span className="font-bold text-[#0F8471] tabular-nums">+{activeTask.reward} BDT</span>{' '}
            has been added to your Account Balance as an Advertisement Reward.
          </p>
          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setStep('ready')}
              className="flex-1 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[14px] font-semibold transition"
            >
              Do Another Task
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-xl bg-[#18C964] hover:bg-[#14B558] text-white text-[14px] font-bold transition"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="space-y-2 text-[13px] text-slate-600">
            <p className="font-semibold text-slate-800">Task Steps</p>
            <p>1. Copy the promotional message below.</p>
            <p>2. Send it to a WhatsApp contact or group.</p>
            <p>3. Confirm completion to receive +{activeTask.reward} BDT instantly.</p>
          </div>

          <div className="rounded-xl bg-[#F5F8FA] p-3.5 text-[13px] text-slate-700 leading-relaxed border border-slate-100 break-words">
            {adText}
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            <button
              type="button"
              onClick={handleCopyAndShare}
              className="w-full h-11 rounded-xl bg-[#0F8471] hover:bg-[#0B6B5F] text-white text-[14px] font-semibold flex items-center justify-center gap-2 transition"
            >
              <Copy className="w-4 h-4" />
              <span>Copy Task Message</span>
            </button>

            <button
              type="button"
              onClick={handleClaim}
              disabled={step !== 'shared'}
              className={`w-full h-12 rounded-xl text-[15px] font-bold transition ${
                step === 'shared'
                  ? 'bg-[#18C964] hover:bg-[#14B558] text-white shadow-[0_6px_16px_-4px_rgba(24,201,100,0.45)]'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              Confirm Sent &amp; Claim +{activeTask.reward} BDT
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

function AccountsModal({
  t,
  language,
  withdrawAccounts,
  onClose,
  onAddAccount,
  onDeleteAccount,
  onSetDefaultAccount,
  onOpenWithdrawal,
}: {
  t: Translations;
  language: AppLanguage;
  withdrawAccounts: WithdrawAccount[];
  onClose: () => void;
  onAddAccount: (provider: WithdrawProvider, accountNumber: string, accountHolder: string) => void;
  onDeleteAccount: (id: string) => void;
  onSetDefaultAccount: (id: string) => void;
  onOpenWithdrawal: () => void;
}) {
  const isBn = language === 'bn';
  const [provider, setProvider] = useState<WithdrawProvider>('bKash');
  const [number, setNumber] = useState('');
  const [holder, setHolder] = useState('');
  const [showAccounts, setShowAccounts] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [err, setErr] = useState('');

  const providers: WithdrawProvider[] = ['bKash', 'Nagad', 'Rocket', 'Bank'];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (number.trim().length < 6) {
      setErr(isBn ? 'সঠিক অ্যাকাউন্ট নাম্বার দিন।' : 'Enter a valid account number.');
      return;
    }
    onAddAccount(
      provider,
      number.trim(),
      holder.trim() || (isBn ? 'অ্যাকাউন্ট হোল্ডার' : 'Account Holder')
    );
    setNumber('');
    setHolder('');
    setErr('');
    setShowForm(false);
    setShowAccounts(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/55 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.withdrawAccount}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-[440px] max-h-[86vh] bg-white rounded-t-[24px] sm:rounded-[24px] shadow-2xl px-5 pt-6 pb-8 overflow-y-auto animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-[19px] font-medium text-slate-900 leading-snug">
          {t.withdrawAccount}
        </h2>
        <p className="text-[13px] font-normal text-slate-400 mt-0.5 mb-4">
          {isBn
            ? 'পেমেন্ট প্রদানের সময়: ৪৮ ঘণ্টার মধ্যে।'
            : 'the payment time is: within 48 hours.'}
        </p>

        {/* Collapsible Account Count Row */}
        <button
          type="button"
          onClick={() => setShowAccounts((prev) => !prev)}
          className="w-full h-[54px] px-4 rounded-[14px] border border-slate-200 bg-white flex items-center justify-between hover:border-slate-300 transition"
        >
          <span className="text-[14px] font-normal text-slate-500">
            {isBn ? 'যোগ করা অ্যাকাউন্ট' : 'Account already added'}
          </span>
          <div className="flex items-center gap-2 text-slate-800">
            <span className="text-[14px] font-normal tabular-nums">
              {withdrawAccounts.length}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-600 transition-transform ${
                showAccounts ? 'rotate-180' : ''
              }`}
            />
          </div>
        </button>

        {showAccounts && (
          <div className="mt-3 space-y-2.5">
            {withdrawAccounts.length === 0 ? (
              <p className="text-[13px] text-slate-400 text-center py-3 bg-[#F8FAFA] rounded-xl">
                {isBn
                  ? 'এখনো কোনো অ্যাকাউন্ট যোগ করা হয়নি।'
                  : 'No withdraw accounts added yet.'}
              </p>
            ) : (
              withdrawAccounts.map((acc) => (
                <div
                  key={acc.id}
                  className="rounded-xl border border-slate-200 p-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-medium text-slate-900">
                        {acc.provider}
                      </span>
                      {acc.isDefault && (
                        <span className="text-[11px] font-medium text-[#0F8471]">
                          {isBn ? 'ডিফল্ট' : 'Default'}
                        </span>
                      )}
                    </div>
                    <p className="text-[13.5px] text-slate-700 tabular-nums">
                      {acc.accountNumber}
                    </p>
                    <p className="text-[12px] text-slate-400">{acc.accountHolder}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {!acc.isDefault && (
                      <button
                        type="button"
                        onClick={() => onSetDefaultAccount(acc.id)}
                        className="px-2.5 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-[12px] font-medium text-slate-700"
                      >
                        {isBn ? 'ব্যবহার' : 'Use'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeleteAccount(acc.id)}
                      aria-label="Delete account"
                      className="w-8 h-8 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-500 flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Action Buttons matching screenshot */}
        <div className="mt-3.5 space-y-2.5">
          <button
            type="button"
            onClick={onOpenWithdrawal}
            className="w-full h-[46px] rounded-[12px] bg-[#FFA834] hover:bg-[#F59E0B] text-white text-[14.5px] font-medium transition"
          >
            {t.withdrawal}
          </button>

          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="w-full h-[46px] rounded-[12px] bg-[#2FA89B] hover:bg-[#269387] text-white text-[14.5px] font-medium transition"
          >
            {isBn ? 'উইথড্র অ্যাকাউন্ট যোগ করুন' : 'Add Withdraw Account'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAdd} className="mt-4 rounded-xl bg-[#F5F8FA] p-4 space-y-3">
            <div className="grid grid-cols-4 gap-1.5">
              {providers.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setProvider(p)}
                  className={`h-9 rounded-lg text-[12px] font-medium transition ${
                    provider === p
                      ? 'bg-[#0F8471] text-white'
                      : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder={isBn ? 'অ্যাকাউন্ট / ফোন নাম্বার' : 'Account / Phone number'}
              className="w-full h-11 px-3.5 rounded-xl bg-white border border-slate-200 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#2FA89B]/40"
            />
            <input
              type="text"
              value={holder}
              onChange={(e) => setHolder(e.target.value)}
              placeholder={isBn ? 'অ্যাকাউন্ট হোল্ডারের নাম' : 'Account holder name'}
              className="w-full h-11 px-3.5 rounded-xl bg-white border border-slate-200 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#2FA89B]/40"
            />
            {err && <p className="text-[12px] text-rose-600">{err}</p>}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 h-10 rounded-xl bg-white border border-slate-200 text-[13px] font-medium text-slate-600"
              >
                {isBn ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="flex-1 h-10 rounded-xl bg-[#2FA89B] hover:bg-[#269387] text-white text-[13px] font-medium"
              >
                {isBn ? 'সেভ করুন' : 'Save Account'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function SupportModal({
  language,
  settings,
  messages,
  onClose,
  onSend,
  onNotify,
}: {
  language: AppLanguage;
  settings: AdminSettings;
  messages: SupportMessage[];
  onClose: () => void;
  onSend: (text: string, imageDataUrl?: string) => void;
  onNotify: (msg: string) => void;
}) {
  const isBn = language === 'bn';
  const [draft, setDraft] = useState('');
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const endRef = React.useRef<HTMLDivElement | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const whatsappUrl = normalizeChannelUrl(settings.whatsappChannelUrl);
  const telegramUrl = normalizeChannelUrl(settings.telegramChannelUrl);
  const comingSoonMessage =
    (settings.channelComingSoonText || '').trim() ||
    (isBn ? 'এটি শীঘ্রই আসবে' : 'Coming soon');

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressChatImage(file);
      setPendingImage(dataUrl);
    } catch {
      onNotify(
        isBn
          ? 'সঠিক একটি ছবি নির্বাচন করুন।'
          : 'Please select a valid image file.'
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() && !pendingImage) return;
    onSend(draft.trim(), pendingImage || undefined);
    setDraft('');
    setPendingImage(null);
  };

  const quickPrompts = isBn
    ? ['উইথড্র কীভাবে করব?', 'কোড কখন পাব?', 'রেফারেল বোনাস?']
    : ['How to withdraw?', 'When will I get code?', 'Referral bonus?'];

  const buttonClass =
    'h-[46px] rounded-[12px] bg-[#0C211D] hover:bg-[#13312B] text-white text-[14px] font-normal flex items-center justify-center gap-2.5 transition';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/55 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isBn ? 'কাস্টমার সার্ভিস' : 'Consult customer service'}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-[440px] max-h-[88vh] bg-white rounded-t-[24px] sm:rounded-[24px] shadow-2xl px-5 pt-6 pb-6 flex flex-col animate-sheet-up overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-[17px] font-normal text-slate-900 text-center">
          {isBn ? 'কাস্টমার সার্ভিসে যোগাযোগ করুন' : 'Consult customer service'}
        </h2>

        {/* WhatsApp & Telegram dark pill buttons matching screenshot */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              <span className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                <MessageCircle className="w-3.5 h-3.5 text-white fill-white" />
              </span>
              <span>WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onNotify(comingSoonMessage)}
              className={buttonClass}
            >
              <span className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                <MessageCircle className="w-3.5 h-3.5 text-white fill-white" />
              </span>
              <span>WhatsApp</span>
            </button>
          )}

          {telegramUrl ? (
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              <span className="w-6 h-6 rounded-full bg-[#26A5E4] flex items-center justify-center shrink-0">
                <Send className="w-3.5 h-3.5 text-white" />
              </span>
              <span>Telegram</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onNotify(comingSoonMessage)}
              className={buttonClass}
            >
              <span className="w-6 h-6 rounded-full bg-[#26A5E4] flex items-center justify-center shrink-0">
                <Send className="w-3.5 h-3.5 text-white" />
              </span>
              <span>Telegram</span>
            </button>
          )}
        </div>

        {/* Direct Admin Chat Thread preserved below */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col min-h-0 flex-1">
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {quickPrompts.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onSend(q)}
                className="px-2.5 py-1.5 rounded-lg bg-[#E9F7F4] text-[#0F8471] text-[11.5px] font-medium hover:bg-[#D5F0EA] transition"
              >
                {q}
              </button>
            ))}
          </div>

          <div className="space-y-2.5 max-h-[240px] min-h-[110px] overflow-y-auto py-2 pr-1">
            {messages.length === 0 ? (
              <p className="text-[12.5px] text-slate-400 text-center py-6">
                {isBn
                  ? 'যেকোনো প্রশ্ন বা ছবি পাঠান — সরাসরি অ্যাডমিনের ইনবক্সে চলে যাবে।'
                  : 'Write any question or send a photo — it goes straight to the Admin inbox.'}
              </p>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-[13px] leading-relaxed break-words space-y-1.5 ${
                      m.sender === 'user'
                        ? 'bg-[#0F8471] text-white rounded-br-sm'
                        : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                    }`}
                  >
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
                  <span className="text-[10.5px] text-slate-400 mt-0.5 tabular-nums">
                    {m.sender === 'user'
                      ? isBn
                        ? 'অ্যাডমিনকে পাঠানো হয়েছে'
                        : 'Sent to Admin'
                      : isBn
                        ? 'অ্যাডমিন'
                        : 'Admin'}{' '}
                    · {m.time}
                  </span>
                </div>
              ))
            )}
            <div ref={endRef} />
          </div>

          {pendingImage && (
            <div className="mt-2 flex items-center gap-2 rounded-xl bg-[#F5F8FA] p-2 border border-slate-200">
              <img
                src={pendingImage}
                alt={isBn ? 'নির্বাচিত ছবি' : 'Selected preview'}
                className="w-12 h-12 rounded-lg object-cover shrink-0"
              />
              <span className="text-[12px] text-slate-600 flex-1 truncate">
                {isBn ? 'ছবি পাঠানোর জন্য প্রস্তুত' : 'Photo ready to send'}
              </span>
              <button
                type="button"
                onClick={() => setPendingImage(null)}
                aria-label="Remove selected image"
                className="w-7 h-7 rounded-full bg-white border border-slate-200 text-slate-500 flex items-center justify-center shrink-0 hover:text-rose-500"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 mt-2.5 pt-2.5 border-t border-slate-100"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImagePick}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label={isBn ? 'ছবি যোগ করুন' : 'Attach image'}
              className="w-10 h-10 rounded-xl bg-[#E9F7F4] hover:bg-[#D5F0EA] text-[#0F8471] flex items-center justify-center shrink-0 transition"
            >
              <ImagePlus className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={isBn ? 'অ্যাডমিনকে মেসেজ লিখুন...' : 'Write your message to Admin...'}
              className="flex-1 h-10 px-3.5 rounded-xl bg-[#F5F8FA] text-[13.5px] focus:outline-none focus:ring-2 focus:ring-[#2FA89B]/40"
            />
            <button
              type="submit"
              disabled={!draft.trim() && !pendingImage}
              aria-label="Send message to admin"
              className="w-10 h-10 rounded-xl bg-[#2FA89B] hover:bg-[#269387] disabled:bg-slate-300 text-white flex items-center justify-center shrink-0 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {previewImage && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 flex items-center justify-center p-4"
          onClick={(e) => {
            e.stopPropagation();
            setPreviewImage(null);
          }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewImage(null);
            }}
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

function InviteModal({
  t,
  language,
  inviteCode,
  inviteLink,
  onClose,
  onCopyText,
}: {
  t: Translations;
  language: AppLanguage;
  inviteCode: string;
  inviteLink: string;
  onClose: () => void;
  onCopyText: (text: string, label: string) => void;
}) {
  const isBn = language === 'bn';
  return (
    <ModalShell title={t.invitationCode} onClose={onClose}>
      <div className="text-center py-2">
        <p className="text-[13px] text-slate-500">
          {isBn ? 'আপনার ব্যক্তিগত ইনভাইট কোড' : 'Your Personal Invite Code'}
        </p>
        <p className="text-[34px] font-extrabold text-[#0F8471] tracking-wider tabular-nums mt-1">
          {inviteCode}
        </p>
        <button
          type="button"
          onClick={() => onCopyText(inviteCode, 'Invite code')}
          className="mt-3 inline-flex items-center gap-2 px-5 h-10 rounded-xl bg-[#E9F7F4] text-[#0F8471] text-[14px] font-semibold hover:bg-[#D5F0EA] transition"
        >
          <Copy className="w-4 h-4" />
          <span>{isBn ? 'কোড কপি করুন' : 'Copy Code'}</span>
        </button>
      </div>

      <div className="mt-5 rounded-xl bg-[#F5F8FA] p-3.5 flex items-center justify-between gap-2">
        <p className="text-[13px] text-slate-600 break-all">{inviteLink}</p>
        <button
          type="button"
          onClick={() => onCopyText(inviteLink, 'Invite link')}
          className="w-10 h-10 rounded-lg bg-[#0F8471] text-white flex items-center justify-center shrink-0"
          aria-label="Copy invite link"
        >
          <Copy className="w-4 h-4" />
        </button>
      </div>
    </ModalShell>
  );
}

function TeamMembersModal({
  t,
  language,
  teamMembers,
  onClose,
  onSimulateReferral,
}: {
  t: Translations;
  language: AppLanguage;
  teamMembers: TeamMember[];
  onClose: () => void;
  onSimulateReferral: () => void;
}) {
  const isBn = language === 'bn';
  return (
    <ModalShell title={`${t.team} (${teamMembers.length})`} onClose={onClose}>
      {teamMembers.length === 0 ? (
        <div className="text-center py-6 space-y-3">
          <p className="text-[14px] text-slate-500">
            {isBn
              ? 'এখনো কোনো বন্ধু আপনার ইনভাইট লিংক দিয়ে যোগ দেয়নি।'
              : 'No friends have joined using your invite link yet.'}
          </p>
          <button
            type="button"
            onClick={onSimulateReferral}
            className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-[#E9F7F4] text-[#0F8471] text-[13px] font-semibold hover:bg-[#D5F0EA] transition"
          >
            <UserPlus className="w-4 h-4" />
            <span>{isBn ? 'ডেমো ফ্রেন্ড বোনাস দেখুন' : 'Preview Sample Friend Bonus'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {teamMembers.map((m) => (
            <div
              key={m.id}
              className="rounded-xl border border-slate-100 p-3 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-[14px] font-bold text-slate-900">{m.name}</p>
                <p className="text-[12px] text-slate-500">
                  {isBn ? 'যোগ দিয়েছেন' : 'Joined'} {m.joinedDate}
                  {m.withdrew
                    ? isBn
                      ? ' · উইথড্রয়াল বোনাস পাওয়া গেছে'
                      : ' · Withdrawal reward earned'
                    : ''}
                </p>
              </div>
              <span className="text-[14px] font-bold text-[#0F8471] tabular-nums">
                +{m.commissionEarned.toFixed(1)} BDT
              </span>
            </div>
          ))}
        </div>
      )}
    </ModalShell>
  );
}

function ShareModal({
  t,
  language,
  inviteCode,
  inviteLink,
  onClose,
  onCopyText,
  onNotify,
}: {
  t: Translations;
  language: AppLanguage;
  inviteCode: string;
  inviteLink: string;
  onClose: () => void;
  onCopyText: (text: string, label: string) => void;
  onNotify: (msg: string) => void;
}) {
  const isBn = language === 'bn';
  const shareText = `Join ManiPesa using my code ${inviteCode} and start earning daily rewards! ${inviteLink}`;

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'ManiPesa', text: shareText, url: inviteLink });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    onCopyText(shareText, 'Share message');
  };

  return (
    <ModalShell title={t.shareToFriends} onClose={onClose}>
      <p className="text-[14px] text-slate-600 mb-3">
        {isBn ? (
          <>
            বন্ধুদের ইনভাইট করে পান সর্বোচ্চ{' '}
            <span className="font-bold text-[#0F8471]">50.0 BDT</span> এবং{' '}
            <span className="font-bold text-[#0F8471]">10.0%</span> লাইফটাইম কমিশন।
          </>
        ) : (
          <>
            Invite friends to earn up to <span className="font-bold text-[#0F8471]">50.0 BDT</span>{' '}
            plus <span className="font-bold text-[#0F8471]">10.0%</span> lifetime commission.
          </>
        )}
      </p>

      <div className="rounded-xl bg-[#F5F8FA] p-3.5 text-[13px] text-slate-700 leading-relaxed break-words">
        {shareText}
      </div>

      <div className="grid grid-cols-1 gap-2.5 mt-4">
        <button
          type="button"
          onClick={handleNativeShare}
          className="w-full h-11 rounded-xl cta-emerald-gradient text-white text-[14px] font-bold flex items-center justify-center gap-2"
        >
          <Share2 className="w-4 h-4" />
          <span>{isBn ? 'এখনই শেয়ার করুন' : 'Share Now'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            onCopyText(inviteLink, 'Invite link');
            onNotify(
              isBn
                ? 'ইনভাইট লিংক কপি হয়েছে! WhatsApp বা Messenger এ শেয়ার করুন।'
                : 'Invite link copied! Paste it in WhatsApp or Messenger.'
            );
          }}
          className="w-full h-11 rounded-xl bg-[#E9F7F4] text-[#0F8471] text-[14px] font-semibold flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{isBn ? 'WhatsApp এর জন্য লিংক কপি করুন' : 'Copy Link for WhatsApp'}</span>
        </button>
      </div>
    </ModalShell>
  );
}
