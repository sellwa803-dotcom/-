import React from 'react';
import type { AppLanguage } from '../i18n';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator({ language }: { language: AppLanguage }) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 lg:bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-amber-500 px-3.5 py-1.5 text-[12px] font-medium text-white shadow-lg whitespace-nowrap">
      <span className="h-2 w-2 rounded-full bg-white animate-pulse" aria-hidden="true" />
      <span>
        {language === 'bn'
          ? 'অফলাইন মোড — সংরক্ষিত ডেটা দেখানো হচ্ছে'
          : 'Offline mode — showing saved data'}
      </span>
    </div>
  );
}
