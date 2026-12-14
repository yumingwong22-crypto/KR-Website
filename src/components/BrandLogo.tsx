import React from 'react';

interface LogoMarkProps {
  /** 'dark' = full-colour mark for light backgrounds; 'light' = pale mark for dark backgrounds */
  variant?: 'light' | 'dark';
  className?: string;
}

// Karwai Risk Consultancy logo mark (folded blue ribbon), redrawn as a vector.
export const LogoMark = ({ variant = 'dark', className = '' }: LogoMarkProps) => {
  const onDark = variant === 'light';
  const band = onDark ? '#FFFFFF' : '#1B5A93';
  const fold = onDark ? '#9FD3F0' : '#1E9AD6';
  const shadow = onDark ? '#D6E6F3' : '#123F6B';

  return (
    <svg viewBox="180 90 485 675" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        fill={band}
        fillRule="evenodd"
        d="M497 100 L652 250 L652 358 L575 433 L652 500 L652 605 L497 755 L190 428 Z M300 428 L497 218 L590 304 L500 384 L500 500 L577 567 L497 638 Z"
      />
      <path fill={fold} d="M590 304 L652 358 L575 433 L500 500 L500 384 Z" />
      <path fill={shadow} d="M500 500 L575 433 L652 500 L577 567 Z" />
      <path fill={fold} d="M652 500 L577 567 L497 638 L497 755 L652 605 Z" />
    </svg>
  );
};

interface BrandLogoProps {
  /** 'dark' = for light backgrounds (ink text); 'light' = for dark backgrounds (white text) */
  variant?: 'light' | 'dark';
  className?: string;
  showText?: boolean;
}

export const BrandLogo = ({ variant = 'dark', className = '', showText = true }: BrandLogoProps) => {
  const onDark = variant === 'light';
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoMark variant={variant} className="h-9 md:h-11 w-auto" />
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-serif text-[19px] md:text-[22px] font-bold tracking-[0.06em] uppercase ${onDark ? 'text-white' : 'text-navy'}`}>
            Karwai
          </span>
          <span className={`font-sans text-[9.5px] md:text-[10.5px] font-medium tracking-[0.16em] uppercase mt-1 ${onDark ? 'text-white/70' : 'text-slate'}`}>
            Risk Consultancy
          </span>
        </div>
      )}
    </div>
  );
};
