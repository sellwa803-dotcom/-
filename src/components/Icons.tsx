import React from 'react';

export function ManiPesaLogo({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-2xl bg-white/15 backdrop-blur-sm border border-white/15 flex items-center justify-center shadow-lg`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="w-[62%] h-[62%]" fill="none">
        <defs>
          <linearGradient id="mpBubbleGrad" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DCECEB" />
          </linearGradient>
        </defs>
        <path
          d="M14 14C10.686 14 8 16.686 8 20V38C8 41.314 10.686 44 14 44H20V52.2C20 53.6 21.6 54.4 22.7 53.5L34.5 44H50C53.314 44 56 41.314 56 38V20C56 16.686 53.314 14 50 14H14Z"
          fill="url(#mpBubbleGrad)"
        />
        <circle cx="21" cy="29" r="3.4" fill="#1891D8" />
        <circle cx="32" cy="29" r="3.4" fill="#1891D8" />
        <circle cx="43" cy="29" r="3.4" fill="#1891D8" />
      </svg>
    </div>
  );
}

export function WhatsAppTaskIcon({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dimensions =
    size === 'sm' ? 'w-11 h-11 rounded-md' : size === 'lg' ? 'w-16 h-16 rounded-lg' : 'w-14 h-14 rounded-md';
  const iconDims = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-9 h-9';

  return (
    <div
      className={`${dimensions} whatsapp-glow-box flex items-center justify-center shrink-0 border border-emerald-950/60`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" className={`${iconDims} whatsapp-neon-stroke`} fill="none">
        <path
          d="M18 5.5C11.1 5.5 5.5 10.9 5.5 17.6C5.5 20 6.2 22.3 7.5 24.2L6 29.8L11.8 28.3C13.6 29.3 15.8 29.8 18 29.8C24.9 29.8 30.5 24.4 30.5 17.6C30.5 10.9 24.9 5.5 18 5.5Z"
          stroke="#25EA76"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M14.2 12.7C13.8 12.1 13.4 12.1 13 12.1C12.7 12.1 12.4 12.2 12.1 12.5C11.6 13.1 11 13.9 11.2 15.2C11.5 17 12.9 19.2 14.9 20.9C17 22.7 19.2 23.7 21 23.9C22.2 24.1 23.1 23.5 23.6 22.8C23.9 22.4 24 22 23.8 21.7C23.5 21.3 22 20.5 21.4 20.2C20.9 20 20.6 20 20.3 20.4C19.9 20.9 19.5 21.3 19.1 21.2C18.3 21 16.9 20.3 15.8 19.2C14.7 18.1 14.1 16.9 14 16.2C13.9 15.8 14.3 15.4 14.6 15C14.8 14.7 14.9 14.4 14.7 14C14.5 13.6 14.4 13 14.2 12.7Z"
          stroke="#25EA76"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function UserAvatarBadge({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const wrapperClass =
    size === 'sm'
      ? 'w-11 h-11 bg-[#B6C5C7]'
      : size === 'lg'
        ? 'w-20 h-20 bg-white/95 shadow-lg border-2 border-white/60'
        : 'w-12 h-12 bg-[#A7B9BC]';

  return (
    <div
      className={`${wrapperClass} rounded-full flex items-center justify-center shrink-0 overflow-hidden`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="w-[74%] h-[74%]" fill="none">
        <circle cx="32" cy="23" r="11" fill={size === 'lg' ? '#0F8471' : '#7C4DFF'} />
        <path
          d="M14 52C14 42.611 22.059 35 32 35C41.941 35 50 42.611 50 52V54H14V52Z"
          fill={size === 'lg' ? '#18A088' : '#7C4DFF'}
        />
      </svg>
    </div>
  );
}

export function MiniChatIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
      <rect x="4" y="6" width="20" height="14" rx="4" fill="#FFFFFF" />
      <path d="M9 19L8 23.5L13 19H9Z" fill="#FFFFFF" />
      <circle cx="10" cy="13" r="1.5" fill="#1891D8" />
      <circle cx="14" cy="13" r="1.5" fill="#1891D8" />
      <circle cx="18" cy="13" r="1.5" fill="#1891D8" />
    </svg>
  );
}

export function CardTileIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-xl bg-gradient-to-br from-[#9D3BE8] to-[#6B21A8] flex items-center justify-center shrink-0 shadow-sm`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 28 28" className="w-[62%] h-[62%]" fill="none">
        <rect x="3" y="6.5" width="22" height="15" rx="2.5" fill="#F5C542" />
        <rect x="3" y="10" width="22" height="3.2" fill="#2A1D3D" />
        <rect x="6" y="16" width="7" height="2" rx="1" fill="#FFFFFF" />
        <rect x="15" y="16" width="4" height="2" rx="1" fill="#FEF08A" />
      </svg>
    </div>
  );
}
