import React, { useState } from 'react';
import { Eye, EyeOff, Lock, X } from 'lucide-react';
import type { AppLanguage } from '../i18n';

// SHA-256 digest of the configured admin passcode
const ADMIN_PASSCODE_HASH =
  '5253d000f15cdb6146d51fe7d69507c5bd0348b9d282cd23f73d4b98f8c9b48f';

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

interface AdminLockModalProps {
  language: AppLanguage;
  onClose: () => void;
  onSuccess: () => void;
}

export function AdminLockModal({ language, onClose, onSuccess }: AdminLockModalProps) {
  const isBn = language === 'bn';
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const value = password.trim();
    if (!value) {
      setError(isBn ? 'পাসওয়ার্ড লিখুন।' : 'Please enter the password.');
      return;
    }
    setChecking(true);
    try {
      const digest = await sha256Hex(value);
      if (digest === ADMIN_PASSCODE_HASH) {
        setPassword('');
        onSuccess();
      } else {
        setError(
          isBn ? 'ভুল পাসওয়ার্ড! আবার চেষ্টা করুন।' : 'Incorrect password. Please try again.'
        );
      }
    } catch {
      setError(
        isBn
          ? 'পাসওয়ার্ড যাচাই করা যায়নি। আবার চেষ্টা করুন।'
          : 'Unable to verify password. Please try again.'
      );
    } finally {
      setChecking(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/55 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isBn ? 'অ্যাডমিন পাসওয়ার্ড' : 'Admin Password'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[360px] bg-white rounded-2xl shadow-2xl p-5 space-y-4 animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E9F7F4] flex items-center justify-center text-[#0F8471] shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <h2 className="text-[16px] font-semibold text-slate-900">
              {isBn ? 'অ্যাডমিন যাচাইকরণ' : 'Admin Verification'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[13px] font-normal text-slate-600 mb-1.5">
              {isBn ? 'পাসওয়ার্ড দিন' : 'Enter password'}
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                autoFocus
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder={isBn ? 'অ্যাডমিন পাসওয়ার্ড' : 'Admin password'}
                className="w-full h-11 pl-3.5 pr-11 rounded-xl bg-[#F5F8FA] border border-slate-200 text-[14px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#18C964]/40 focus:border-[#0F8471]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && (
              <p className="text-[12px] font-medium text-rose-600 mt-1.5" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[14px] font-medium transition"
            >
              {isBn ? 'বাতিল' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={checking}
              className="flex-1 h-11 rounded-xl cta-emerald-gradient text-white text-[14px] font-medium hover:brightness-105 disabled:opacity-70 transition"
            >
              {checking ? (isBn ? 'যাচাই...' : 'Checking...') : isBn ? 'প্রবেশ করুন' : 'Enter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
