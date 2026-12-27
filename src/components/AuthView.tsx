import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { AppLanguage } from '../i18n';
import { getTranslations } from '../i18n';
import { ManiPesaLogo } from './Icons';
import { LanguageToggle } from './Navigation';

interface AuthViewProps {
  existingPhone: string;
  existingPassword: string;
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onLogin: (account: string, password: string) => void;
  onRegister: (account: string, password: string) => void;
  onOpenAdmin: () => void;
}

export function AuthView({
  existingPhone,
  existingPassword,
  language,
  onChangeLanguage,
  onLogin,
  onRegister,
}: AuthViewProps) {
  const t = getTranslations(language);
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmed = account.trim();
    if (!trimmed || trimmed.length < 4) {
      setError(
        language === 'bn'
          ? 'সঠিক অ্যাকাউন্ট নাম বা ফোন নাম্বার দিন।'
          : 'Please enter a valid account name or phone number.'
      );
      return;
    }
    if (password.length < 4) {
      setError(
        language === 'bn'
          ? 'পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।'
          : 'Password must be at least 4 characters.'
      );
      return;
    }

    if (mode === 'register') {
      if (password !== confirmPassword) {
        setError(language === 'bn' ? 'পাসওয়ার্ড দুটি মেলেনি।' : 'Passwords do not match.');
        return;
      }
      onRegister(trimmed, password);
    } else {
      if (
        (trimmed === existingPhone || trimmed.toLowerCase() === 'user454268') &&
        password !== existingPassword
      ) {
        setError(
          language === 'bn'
            ? 'এই অ্যাকাউন্টের পাসওয়ার্ড সঠিক নয়।'
            : 'Incorrect password for this account.'
        );
        return;
      }
      onLogin(trimmed, password);
    }
  };

  return (
    <div className="min-h-screen w-full auth-bg-gradient relative overflow-hidden flex flex-col items-center justify-center px-5 py-10">
      {/* Subtle decorative translucent circles */}
      <div
        className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/8"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 -left-24 w-64 h-64 rounded-full bg-white/7"
        aria-hidden="true"
      />

      {/* Language toggle in top-right */}
      <div className="absolute top-4 right-4 z-20">
        <LanguageToggle language={language} onChange={onChangeLanguage} variant="dark" />
      </div>

      <div className="w-full max-w-[400px] relative z-10 flex flex-col items-center">
        <ManiPesaLogo className="w-20 h-20 mb-4" />

        <h1 className="text-[32px] font-bold text-white tracking-tight leading-tight">ManiPesa</h1>
        <p className="text-[14px] font-semibold text-white/95 mt-1.5 tracking-wide text-center">
          {t.tagline}
        </p>

        <div className="w-full bg-white rounded-[28px] mt-8 p-6 sm:p-7 shadow-[0_24px_48px_-12px_rgba(4,47,42,0.45)]">
          {/* Tabs */}
          <div className="flex items-center gap-7 border-b border-slate-100 pb-3 mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`relative pb-3 -mb-[13px] text-[20px] font-bold transition-colors whitespace-nowrap ${
                mode === 'login' ? 'text-[#0F8471]' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t.loginTab}
              {mode === 'login' && (
                <span className="absolute left-0 right-0 bottom-0 h-[3px] rounded-full bg-[#18C964]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`relative pb-3 -mb-[13px] text-[20px] font-bold transition-colors whitespace-nowrap ${
                mode === 'register' ? 'text-[#0F8471]' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t.registerTab}
              {mode === 'register' && (
                <span className="absolute left-0 right-0 bottom-0 h-[3px] rounded-full bg-[#18C964]" />
              )}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder={t.createAccountPlaceholder}
                aria-label={t.createAccountPlaceholder}
                className="w-full h-12 px-4 rounded-xl bg-[#F5F8FA] text-slate-900 placeholder:text-slate-400 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#18C964]/40 transition"
              />
            </div>

            <div>
              <label className="block text-[14px] font-medium text-slate-600 mb-1.5">
                {t.passwordLabel}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.enterPasswordPlaceholder}
                  className="w-full h-12 pl-4 pr-12 rounded-xl bg-[#F5F8FA] text-slate-900 placeholder:text-slate-400 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#18C964]/40 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-600 rounded-lg"
                >
                  {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-[14px] font-medium text-slate-600 mb-1.5">
                  {t.confirmPasswordLabel}
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={t.confirmPasswordPlaceholder}
                    className="w-full h-12 pl-4 pr-12 rounded-xl bg-[#F5F8FA] text-slate-900 placeholder:text-slate-400 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#18C964]/40 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-600 rounded-lg"
                  >
                    {showConfirmPassword ? (
                      <Eye className="w-5 h-5" />
                    ) : (
                      <EyeOff className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {error && (
              <p className="text-[13px] text-rose-600 font-medium pt-0.5" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full h-[52px] mt-3 rounded-xl cta-emerald-gradient text-white text-[17px] font-bold shadow-[0_8px_20px_-6px_rgba(24,201,100,0.55)] hover:brightness-105 active:scale-[0.99] transition"
            >
              {mode === 'login' ? t.loginBtn : t.signupBtn}
            </button>
          </form>

          {mode === 'login' && (
            <button
              type="button"
              onClick={() => onLogin(existingPhone, existingPassword)}
              className="w-full mt-4 text-[13px] font-medium text-[#0F8471] hover:underline py-1"
            >
              {t.continueAs} User454268 ({existingPhone})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
