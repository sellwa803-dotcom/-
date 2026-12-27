import React from 'react';
import {
  ChevronRight,
  Globe,
  MessageSquareMore,
  Smartphone,
} from 'lucide-react';
import type { ModalId, UserProfile } from '../types';
import type { AppLanguage } from '../i18n';
import { getTranslations } from '../i18n';
import { CardTileIcon, UserAvatarBadge } from './Icons';
import { LanguageToggle } from './Navigation';
import { PWAInstallButton } from './PWAInstallButton';

interface MineViewProps {
  user: UserProfile;
  language: AppLanguage;
  adminBadgeCount?: number;
  unreadMessagesCount?: number;
  onChangeLanguage: (lang: AppLanguage) => void;
  onOpenModal: (modal: ModalId) => void;
  onOpenAdmin: () => void;
  onLogout: () => void;
}

export function MineView({
  user,
  language,
  unreadMessagesCount = 0,
  onChangeLanguage,
  onOpenModal,
  onLogout,
}: MineViewProps) {
  const t = getTranslations(language);

  return (
    <div className="pb-24 lg:pb-10">
      {/* Curved Teal Profile Header */}
      <div className="wallet-header-gradient rounded-b-[28px] px-4 pt-8 pb-8 text-center lg:rounded-3xl lg:mt-4 lg:mx-6">
        <div className="flex flex-col items-center">
          <UserAvatarBadge size="lg" />
          <h1 className="text-[20px] font-medium text-white mt-3 leading-tight">{user.name}</h1>
          <p className="text-[14px] text-white/90 font-normal mt-1 tabular-nums">
            ID:{user.id}
          </p>
          <p className="text-[14px] text-white/90 font-normal mt-0.5 tabular-nums">
            {user.phone}
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-6 mt-4 space-y-4 lg:max-w-5xl lg:mx-auto lg:px-10">
        {/* Account Balance / Current income Split Card */}
        <div className="card-elevated rounded-2xl py-6 px-4 grid grid-cols-2 items-center relative">
          <div className="text-center pr-3">
            <p className="text-[18px] sm:text-[19px] font-semibold text-[#0F8471] tabular-nums">
              {user.balance} BDT
            </p>
            <p className="text-[13px] text-slate-500 font-normal mt-1">{t.accountBalance}</p>
          </div>
          <span
            className="absolute left-1/2 top-5 bottom-5 w-px bg-slate-100"
            aria-hidden="true"
          />
          <div className="text-center pl-3">
            <p className="text-[18px] sm:text-[19px] font-semibold text-[#0F8471] tabular-nums">
              {user.todayEarnings} BDT
            </p>
            <p className="text-[13px] text-slate-500 font-normal mt-1">{t.currentIncome}</p>
          </div>
        </div>

        {/* Menu List Card */}
        <div className="card-elevated rounded-2xl py-2 px-3 divide-y divide-slate-100/80">
          <button
            type="button"
            onClick={() => onOpenModal('setupLogin')}
            className="w-full min-h-[60px] px-2 flex items-center justify-between gap-3 hover:bg-slate-50 rounded-xl transition"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#41A845] flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <span className="text-[15px] font-medium text-slate-900">{t.setupLogin}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('accounts')}
            className="w-full min-h-[60px] px-2 flex items-center justify-between gap-3 hover:bg-slate-50 rounded-xl transition"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <CardTileIcon className="w-10 h-10" />
              <span className="text-[15px] font-medium text-slate-900">{t.myCard}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('support')}
            className="w-full min-h-[60px] px-2 flex items-center justify-between gap-3 hover:bg-slate-50 rounded-xl transition"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#41B848] flex items-center justify-center shrink-0">
                <MessageSquareMore className="w-5 h-5 text-white" />
              </div>
              <span className="text-[15px] font-medium text-slate-900">{t.helpSupport}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {unreadMessagesCount > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-rose-500 text-white text-[11px] font-semibold flex items-center justify-center tabular-nums">
                  {unreadMessagesCount}
                </span>
              )}
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
          </button>

          {/* Language Switcher Row */}
          <div className="w-full min-h-[60px] px-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5 text-[#0F8471]" />
              </div>
              <span className="text-[15px] font-medium text-slate-900">{t.languageLabel}</span>
            </div>
            <LanguageToggle language={language} onChange={onChangeLanguage} />
          </div>

          <PWAInstallButton language={language} variant="row" />
        </div>

        {/* Log Out button */}
        <button
          type="button"
          onClick={onLogout}
          className="w-full h-[52px] rounded-xl bg-white border border-rose-200 text-[#F04438] text-[15px] font-medium hover:bg-rose-50 active:scale-[0.99] transition shadow-sm"
        >
          {t.logOut}
        </button>
      </div>
    </div>
  );
}
