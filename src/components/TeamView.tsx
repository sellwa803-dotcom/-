import React from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  Copy,
  FileText,
  Gift,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import type { AdminSettings, ModalId, TeamMember, UserProfile } from '../types';
import type { AppLanguage } from '../i18n';
import { getTranslations } from '../i18n';

interface TeamViewProps {
  user: UserProfile;
  language: AppLanguage;
  settings: AdminSettings;
  teamMembers: TeamMember[];
  onCopyInviteLink: () => void;
  onOpenModal: (modal: ModalId) => void;
}

export function TeamView({
  user,
  language,
  settings,
  teamMembers,
  onCopyInviteLink,
  onOpenModal,
}: TeamViewProps) {
  const t = getTranslations(language);
  const inviteLink = `https://www.manipesa.com/home?invite_code=${user.inviteCode}`;
  const totalFriends = teamMembers.length;
  const sentCount = teamMembers.filter((m) => m.sentMessage).length;
  const withdrewCount = teamMembers.filter((m) => m.withdrew).length;
  const sendProgress = totalFriends > 0 ? Math.round((sentCount / totalFriends) * 100) : 0;
  const withdrawProgress = totalFriends > 0 ? Math.round((withdrewCount / totalFriends) * 100) : 0;

  return (
    <div className="pb-24 lg:pb-10">
      <div className="balance-card-gradient rounded-b-[28px] px-4 sm:px-6 pt-5 pb-6 text-center relative overflow-hidden lg:rounded-3xl lg:mt-4 lg:mx-6">
        <div
          className="pointer-events-none absolute -top-12 -right-8 w-40 h-40 rounded-full bg-white/15"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-14 -left-10 w-36 h-36 rounded-full bg-white/10"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <p className="text-[13px] font-normal text-white/90">{t.referralBonusEarned}</p>
          <p className="text-[36px] sm:text-[40px] font-bold text-white tracking-tight leading-tight tabular-nums mt-0.5">
            {user.referralEarnings.toFixed(1)} BDT
          </p>
          <div className="inline-flex items-center gap-2 mt-2.5 px-4 py-1.5 rounded-full bg-white/25 backdrop-blur-sm border border-white/25 text-white text-[13px] font-medium">
            <Gift className="w-4 h-4 text-amber-300 shrink-0" />
            <span>
              {t.maxPerFriend} {settings.referralWithdrawBonus.toFixed(1)} BDT
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 mt-4 space-y-4 lg:max-w-5xl lg:mx-auto lg:px-10">
        <section className="card-elevated rounded-2xl p-5">
          <h2 className="text-[17px] font-medium text-slate-900">{t.rewardMilestones}</h2>
          <p className="text-[13px] text-slate-500 mt-1">
            {t.maxPerFriend}{' '}
            <span className="font-semibold text-[#18C964] tabular-nums">
              {settings.referralWithdrawBonus.toFixed(1)} BDT
            </span>{' '}
            + {settings.lifetimeSharePercent.toFixed(1)}% {t.lifetime}
          </p>

          <div className="mt-5 space-y-0">
            <div className="flex gap-3.5">
              <div className="flex flex-col items-center shrink-0">
                <span className="w-9 h-9 rounded-full bg-[#18C964] text-white text-[16px] font-extrabold flex items-center justify-center shadow-sm">
                  1
                </span>
                <span className="w-px flex-1 bg-slate-200 my-1.5 min-h-[36px]" aria-hidden="true" />
              </div>
              <div className="flex-1 pb-4 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <FileText className="w-4 h-4 text-slate-500 shrink-0" />
                    <h3 className="text-[14px] font-medium text-slate-900 truncate">
                      {t.friendSendReward}
                    </h3>
                  </div>
                  <span className="text-[14px] font-semibold text-[#18C964] tabular-nums whitespace-nowrap">
                    0.0 BDT
                  </span>
                </div>
                <p className="text-[13px] text-slate-500 mt-0.5">{t.friendSendDesc}</p>
                <div className="h-2 rounded-full bg-slate-100 mt-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#18C964] transition-all duration-300"
                    style={{ width: `${sendProgress}%` }}
                  />
                </div>
                <p className="text-[12px] font-normal text-slate-500 text-right mt-1 tabular-nums">
                  {sentCount}/{totalFriends}
                </p>
              </div>
            </div>

            <div className="flex gap-3.5">
              <div className="flex flex-col items-center shrink-0">
                <span className="w-9 h-9 rounded-full bg-[#8B5CF6] text-white text-[15px] font-semibold flex items-center justify-center shadow-sm">
                  2
                </span>
                <span className="w-px flex-1 bg-slate-200 my-1.5 min-h-[36px]" aria-hidden="true" />
              </div>
              <div className="flex-1 pb-4 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Wallet className="w-4 h-4 text-amber-500 shrink-0" />
                    <h3 className="text-[14px] font-medium text-slate-900 truncate">
                      {t.friendWithdrawReward}
                    </h3>
                  </div>
                  <span className="text-[14px] font-semibold text-[#8B5CF6] tabular-nums whitespace-nowrap">
                    {settings.referralWithdrawBonus.toFixed(1)} BDT
                  </span>
                </div>
                <p className="text-[13px] text-slate-500 mt-0.5">{t.friendWithdrawDesc}</p>
                <div className="h-2 rounded-full bg-slate-100 mt-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#8B5CF6] transition-all duration-300"
                    style={{ width: `${withdrawProgress}%` }}
                  />
                </div>
                <p className="text-[12px] font-normal text-slate-500 text-right mt-1 tabular-nums">
                  {withdrewCount}/{totalFriends}
                </p>
              </div>
            </div>

            <div className="flex gap-3.5">
              <div className="flex flex-col items-center shrink-0">
                <span className="w-9 h-9 rounded-full bg-[#14B8A6] text-white text-[19px] font-semibold flex items-center justify-center shadow-sm">
                  ∞
                </span>
              </div>
              <div className="flex-1 pb-2 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <TrendingUp className="w-4 h-4 text-rose-500 shrink-0" />
                    <h3 className="text-[14px] font-medium text-slate-900 truncate">
                      {t.lifetimeShare}
                    </h3>
                  </div>
                  <span className="text-[14px] font-semibold text-[#14B8A6] tabular-nums whitespace-nowrap">
                    {settings.lifetimeSharePercent.toFixed(1)}%
                  </span>
                </div>
                <p className="text-[13px] text-slate-500 mt-0.5 leading-snug">
                  {settings.lifetimeSharePercent.toFixed(1)}% {t.lifetimeShareDesc}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 mt-4 pt-3.5 flex items-center justify-between gap-2">
            <span className="text-[14px] text-slate-500 font-normal">{t.maxEarnPerFriend}</span>
            <span className="text-[14px] font-medium text-slate-800 tabular-nums">
              <span className="text-[#0F9B8E] font-semibold text-[15px]">
                {settings.referralWithdrawBonus.toFixed(1)} BDT
              </span>{' '}
              + {settings.lifetimeSharePercent.toFixed(1)}%
            </span>
          </div>
        </section>

        <section className="card-elevated rounded-2xl p-5">
          <h2 className="text-[16px] font-medium text-slate-900">{t.inviteEarnTitle}</h2>
          <p className="text-[13px] font-normal text-sky-500 mt-1">www.manipesa.com</p>

          <div className="mt-3 rounded-xl bg-[#F3F6F8] px-3.5 py-2.5 flex items-center justify-between gap-3">
            <p className="text-[13px] text-slate-600 break-all leading-snug flex-1">
              {inviteLink}
            </p>
            <button
              type="button"
              onClick={onCopyInviteLink}
              aria-label="Copy invite link"
              className="w-10 h-10 rounded-lg bg-[#149A7F] hover:bg-[#0F8471] text-white flex items-center justify-center shrink-0 transition active:scale-95"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('share')}
            className="w-full h-12 mt-4 rounded-xl cta-emerald-gradient text-white text-[15px] font-medium flex items-center justify-center gap-1.5 shadow-[0_8px_18px_-6px_rgba(24,201,100,0.5)] hover:brightness-105 active:scale-[0.98] transition"
          >
            <ArrowUpRight className="w-4 h-4" />
            <span>{t.shareToFriends}</span>
          </button>
        </section>

        <div className="flex items-center justify-between pt-1 px-1">
          <h2 className="text-[18px] font-normal text-slate-900">
            {t.team} {totalFriends > 0 ? `(${totalFriends})` : ''}
          </h2>
          <button
            type="button"
            onClick={() => onOpenModal('teamMembers')}
            className="text-[14px] font-medium text-[#0F8471] flex items-center gap-0.5 hover:underline py-1"
          >
            <span>{t.more}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {teamMembers.length > 0 && (
          <div className="space-y-2.5">
            {teamMembers.slice(0, 3).map((member) => (
              <div
                key={member.id}
                className="card-elevated rounded-xl px-4 py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[14px] font-bold text-slate-900 truncate">{member.name}</p>
                  <p className="text-[12px] text-slate-500">
                    Joined {member.joinedDate}
                    {member.withdrew
                      ? ' · First withdrawal done'
                      : member.sentMessage
                        ? ' · Link sent'
                        : ''}
                  </p>
                </div>
                <span className="text-[14px] font-bold text-[#0F8471] tabular-nums whitespace-nowrap">
                  +{member.commissionEarned.toFixed(1)} BDT
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
