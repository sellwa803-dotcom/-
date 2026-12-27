import React from 'react';
import { CircleDollarSign, Home, User } from 'lucide-react';
import type { TabId } from '../types';
import type { AppLanguage } from '../i18n';
import { getTranslations } from '../i18n';
import { ManiPesaLogo } from './Icons';
import { PWAInstallButton } from './PWAInstallButton';

interface NavigationProps {
  activeTab: TabId;
  language: AppLanguage;
  onSelectTab: (tab: TabId) => void;
  onChangeLanguage?: (lang: AppLanguage) => void;
  onOpenAdmin?: () => void;
  adminBadgeCount?: number;
}

export function LanguageToggle({
  language,
  onChange,
  variant = 'light',
}: {
  language: AppLanguage;
  onChange: (lang: AppLanguage) => void;
  variant?: 'light' | 'dark';
}) {
  const containerClass =
    variant === 'dark'
      ? 'bg-white/15 border border-white/20'
      : 'bg-slate-100 border border-slate-200/70';
  const activeClass =
    variant === 'dark' ? 'bg-white text-[#075349]' : 'bg-[#0F8471] text-white';
  const inactiveClass =
    variant === 'dark'
      ? 'text-white/85 hover:text-white'
      : 'text-slate-600 hover:text-slate-900';

  return (
    <div
      className={`inline-flex items-center p-0.5 rounded-lg shrink-0 ${containerClass}`}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        className={`px-2.5 h-7 rounded-md text-[12px] font-medium transition whitespace-nowrap ${
          language === 'en' ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('bn')}
        className={`px-2.5 h-7 rounded-md text-[12px] font-medium transition whitespace-nowrap ${
          language === 'bn' ? activeClass : inactiveClass
        }`}
      >
        বাংলা
      </button>
    </div>
  );
}

export function BottomNav({ activeTab, language, onSelectTab }: NavigationProps) {
  const t = getTranslations(language);
  const navItems: { id: TabId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'wallet', label: t.navWallet, icon: CircleDollarSign },
    { id: 'mine', label: t.navMine, icon: User },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md rounded-t-[22px] border-t border-emerald-950/[0.06] shadow-[0_-8px_28px_-6px_rgba(7,83,73,0.12)] pb-safe"
    >
      <div className="grid grid-cols-3 items-center px-3 pt-1.5 pb-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={active ? 'page' : undefined}
              className="relative flex flex-col items-center justify-center gap-1 py-1 rounded-2xl transition-transform active:scale-95"
            >
              <span
                className={`absolute -top-1.5 h-[3px] rounded-full transition-all duration-200 ${
                  active
                    ? 'w-7 bg-gradient-to-r from-[#22CE68] to-[#0F8471] opacity-100'
                    : 'w-0 opacity-0'
                }`}
                aria-hidden="true"
              />
              <span
                className={`w-12 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                  active
                    ? 'bg-[#E6F6F3] text-[#0F8471]'
                    : 'bg-transparent text-[#8C98A0]'
                }`}
              >
                <Icon
                  className="w-[20px] h-[20px] transition-transform duration-200"
                  strokeWidth={active ? 2.1 : 1.65}
                />
              </span>
              <span
                className={`text-[11px] leading-none tracking-tight transition-colors duration-200 ${
                  active ? 'text-[#0F8471] font-medium' : 'text-[#8C98A0] font-normal'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function DesktopSidebar({
  activeTab,
  language,
  onSelectTab,
  onChangeLanguage,
}: NavigationProps) {
  const t = getTranslations(language);
  const navItems: { id: TabId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'wallet', label: t.navWallet, icon: CircleDollarSign },
    { id: 'mine', label: t.navMine, icon: User },
  ];

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:fixed lg:inset-y-0 lg:left-0 bg-white border-r border-slate-100 px-4 py-6 z-30">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="header-teal-gradient p-1 rounded-xl">
          <ManiPesaLogo className="w-9 h-9 bg-transparent border-0 shadow-none" />
        </div>
        <div className="min-w-0">
          <span className="block text-[20px] font-semibold text-[#075349] tracking-tight leading-tight">
            ManiPesa
          </span>
        </div>
      </div>

      <nav aria-label="Desktop navigation" className="space-y-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`relative w-full h-12 px-3 rounded-2xl flex items-center gap-3 text-[14.5px] transition-all duration-200 ${
                active
                  ? 'bg-[#E6F6F3] text-[#0F8471] font-medium'
                  : 'text-slate-600 hover:bg-slate-50 font-normal'
              }`}
            >
              {active && (
                <span
                  className="absolute left-0 top-2.5 bottom-2.5 w-[3.5px] rounded-r-full bg-gradient-to-b from-[#22CE68] to-[#0F8471]"
                  aria-hidden="true"
                />
              )}
              <span
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  active ? 'bg-white text-[#0F8471] shadow-xs' : 'bg-slate-50 text-slate-400'
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.1 : 1.7} />
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-slate-100 space-y-3">
        <PWAInstallButton language={language} variant="sidebar" />
        {onChangeLanguage && (
          <div className="flex items-center justify-between px-1">
            <span className="text-[12px] font-medium text-slate-500">
              {language === 'bn' ? 'ভাষা' : 'Language'}
            </span>
            <LanguageToggle language={language} onChange={onChangeLanguage} />
          </div>
        )}
      </div>
    </aside>
  );
}
