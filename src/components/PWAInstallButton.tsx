import React, { useState } from 'react';
import { ChevronRight, Download, X } from 'lucide-react';
import type { AppLanguage } from '../i18n';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  language: AppLanguage;
  variant?: 'row' | 'sidebar';
}

export function PWAInstallButton({ language, variant = 'row' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const isBn = language === 'bn';

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  if (variant === 'sidebar') {
    return (
      <>
        <button
          type="button"
          onClick={handleClick}
          className="w-full h-10 px-3 rounded-xl bg-[#E6F6F3] hover:bg-[#D5F0EA] text-[#0F8471] text-[13px] font-medium flex items-center justify-center gap-2 transition"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>{isBn ? 'অ্যাপ ইনস্টল করুন' : 'Install App'}</span>
        </button>

        {showGuide && (
          <InstallGuideModal
            isBn={isBn}
            isIOS={isIOS}
            onClose={() => setShowGuide(false)}
          />
        )}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="w-full min-h-[60px] px-2 flex items-center justify-between gap-3 hover:bg-slate-50 rounded-xl transition"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-[#E6F6F3] flex items-center justify-center shrink-0">
            <Download className="w-5 h-5 text-[#0F8471]" />
          </div>
          <span className="text-[15px] font-medium text-slate-900">
            {isBn ? 'অ্যাপ ইনস্টল করুন' : 'Install App'}
          </span>
        </div>
        <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
      </button>

      {showGuide && (
        <InstallGuideModal
          isBn={isBn}
          isIOS={isIOS}
          onClose={() => setShowGuide(false)}
        />
      )}
    </>
  );
}

function InstallGuideModal({
  isBn,
  isIOS,
  onClose,
}: {
  isBn: boolean;
  isIOS: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-[22px] bg-white p-5 shadow-2xl space-y-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-[16px] font-semibold text-slate-900">
            {isBn ? 'ফোনে ManiPesa ইনস্টল করুন' : 'Install ManiPesa App'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install guide"
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isIOS ? (
          <div className="text-[13.5px] text-slate-600 leading-relaxed space-y-1.5">
            {isBn ? (
              <>
                <p>১. Safari ব্রাউজারের নিচে <strong>Share</strong> বাটনে ট্যাপ করুন।</p>
                <p>২. নিচে স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন করুন।</p>
                <p>৩. উপরে <strong>Add</strong> চাপলেই অ্যাপটি হোম স্ক্রিনে চলে আসবে।</p>
              </>
            ) : (
              <>
                <p>1. Tap the <strong>Share</strong> button in Safari toolbar.</p>
                <p>2. Scroll down and tap <strong>Add to Home Screen</strong>.</p>
                <p>3. Tap <strong>Add</strong> to install ManiPesa on your phone.</p>
              </>
            )}
          </div>
        ) : (
          <div className="text-[13.5px] text-slate-600 leading-relaxed space-y-1.5">
            {isBn ? (
              <>
                <p>১. ব্রাউজারের উপরে ডান পাশে মেনু (<strong>⋮</strong>) আইকনে ট্যাপ করুন।</p>
                <p>২. <strong>Install app</strong> অথবা <strong>Add to Home screen</strong> নির্বাচন করুন।</p>
                <p>৩. কনফার্ম করলেই ফোনে অ্যাপ আইকনসহ ইনস্টল হয়ে যাবে।</p>
              </>
            ) : (
              <>
                <p>1. Tap the browser menu (<strong>⋮</strong>) in the top-right corner.</p>
                <p>2. Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p>
                <p>3. Confirm to launch ManiPesa like a native app.</p>
              </>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full h-11 rounded-xl bg-[#0F8471] hover:bg-[#0B6B5F] text-white text-[14px] font-medium transition mt-1"
        >
          {isBn ? 'ঠিক আছে' : 'Got it'}
        </button>
      </div>
    </div>
  );
}
