import React from 'react';
import {
  ArrowUpRight,
  Banknote,
  BarChart3,
  Wallet,
} from 'lucide-react';
import type { ModalId, TransactionRecord, UserProfile, WithdrawAccount } from '../types';
import type { AppLanguage } from '../i18n';
import { getTranslations } from '../i18n';
import { CardTileIcon, WhatsAppTaskIcon } from './Icons';

interface WalletViewProps {
  user: UserProfile;
  language: AppLanguage;
  transactions: TransactionRecord[];
  withdrawAccounts: WithdrawAccount[];
  onOpenModal: (modal: ModalId) => void;
}

export function WalletView({
  user,
  language,
  transactions,
  withdrawAccounts,
  onOpenModal,
}: WalletViewProps) {
  const t = getTranslations(language);

  const grouped = transactions.reduce<Record<string, TransactionRecord[]>>((acc, tx) => {
    if (!acc[tx.date]) acc[tx.date] = [];
    acc[tx.date].push(tx);
    return acc;
  }, {});
  const dates = Object.keys(grouped).sort((a, b) => (a < b ? 1 : -1));

  return (
    <div className="pb-24 lg:pb-10">
      <div className="wallet-header-gradient rounded-b-[28px] px-4 sm:px-6 pt-6 pb-20 text-center lg:rounded-3xl lg:mt-4 lg:mx-6">
        <p className="text-[19px] font-medium text-white">{t.myWallet}</p>
        <p className="text-[36px] sm:text-[40px] font-bold text-white tracking-tight leading-tight mt-2 tabular-nums">
          {user.balance} BDT
        </p>
        <p className="text-[14px] font-normal text-white/95 mt-1 tabular-nums">
          {t.todaysIncome} {user.todayEarnings} BDT
        </p>

        <div className="mt-5 max-w-xs mx-auto">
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

      <div className="px-4 sm:px-6 -mt-12 lg:max-w-5xl lg:mx-auto lg:px-10">
        <div className="card-elevated rounded-2xl px-3 py-5 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onOpenModal('withdrawal')}
            className="flex flex-col items-center gap-2 group py-1 rounded-xl hover:bg-slate-50 transition"
          >
            <div className="w-11 h-11 rounded-xl bg-[#41A845] flex items-center justify-center shadow-sm group-active:scale-95 transition">
              <Banknote className="w-6 h-6 text-white" />
            </div>
            <span className="text-[12px] sm:text-[13px] font-medium text-slate-800 leading-tight text-center">
              {t.withdrawal}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('accounts')}
            className="flex flex-col items-center gap-2 group py-1 rounded-xl hover:bg-slate-50 transition"
          >
            <div className="relative">
              <CardTileIcon className="w-11 h-11" />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#18A558] text-white text-[11px] font-bold flex items-center justify-center border-2 border-white tabular-nums">
                {withdrawAccounts.length}
              </span>
            </div>
            <span className="text-[12px] sm:text-[13px] font-medium text-slate-800 leading-tight text-center">
              {t.withdrawAccount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('records')}
            className="flex flex-col items-center gap-2 group py-1 rounded-xl hover:bg-slate-50 transition"
          >
            <div className="w-11 h-11 rounded-xl bg-[#E8F4FA] flex items-center justify-center group-active:scale-95 transition">
              <BarChart3 className="w-6 h-6 text-[#0F8471]" />
            </div>
            <span className="text-[12px] sm:text-[13px] font-medium text-slate-800 leading-tight text-center">
              {t.transactionRecords}
            </span>
          </button>
        </div>

        <section className="mt-6">
          <h2 className="text-[18px] font-normal text-slate-900 mb-3">{t.recentData}</h2>

          {dates.length === 0 ? (
            <div className="card-elevated rounded-2xl p-8 text-center">
              <p className="text-[14px] text-slate-500">{t.noTransactions}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {dates.map((date) => (
                <div key={date}>
                  <p className="text-[14px] font-medium text-slate-700 mb-2.5 tabular-nums">
                    {date}
                  </p>
                  <div className="space-y-3">
                    {grouped[date].map((tx) => (
                      <div
                        key={tx.id}
                        className="card-elevated rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          {tx.type === 'withdrawal' ? (
                            <div className="w-11 h-11 rounded-md bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0">
                              <ArrowUpRight className="w-5 h-5 text-rose-500" />
                            </div>
                          ) : (
                            <WhatsAppTaskIcon size="sm" />
                          )}
                          <div className="min-w-0">
                            <p className="text-[14px] font-medium text-slate-900 truncate">
                              {tx.title}
                            </p>
                            <p className="text-[12px] text-slate-500 font-normal tabular-nums mt-0.5">
                              {tx.time}
                              {tx.status === 'Processing'
                                ? ` · ${t.pending}`
                                : tx.status === 'Rejected'
                                  ? ` · ${t.rejectedRefunded}`
                                  : ''}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`text-[14px] sm:text-[15px] font-medium tabular-nums whitespace-nowrap shrink-0 ${
                            tx.amount >= 0 ? 'text-[#0F9480]' : 'text-rose-500'
                          }`}
                        >
                          {tx.amount >= 0 ? `+ ${tx.amount}` : `- ${Math.abs(tx.amount)}`} BDT
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
