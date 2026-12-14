import React from 'react';
import { motion } from 'motion/react';

interface LogoMarkProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const LogoMark = ({ variant = 'light', className = '' }: LogoMarkProps) => {
  const isDark = variant === 'dark';
  // K part: grey on white bg (dark variant), white on navy bg (light variant)
  const primaryColor = isDark ? "#6B7280" : "#FFFFFF"; 
  const accentColor = "#38BDF8"; // Light blue for the R

  return (
    <motion.svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Geometric 'K' - Vertical Stem */}
      <motion.path 
        d="M25 15 V85" 
        stroke={primaryColor} 
        strokeWidth="12" 
        strokeLinecap="square"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />
      
      {/* Geometric 'K' - Arms */}
      <motion.path 
        d="M25 50 L65 15 M25 50 L65 85" 
        stroke={primaryColor} 
        strokeWidth="12" 
        strokeLinecap="square"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: "easeInOut", delay: 0.4 }}
      />
      
      {/* Embedded 'R' - Integrated into the negative space of the K arms */}
      <motion.g
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <path 
          d="M60 42 V62 M60 42 H70 C75 42 75 50 70 50 H60 M66 50 L75 62" 
          stroke={accentColor} 
          strokeWidth="6" 
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </motion.svg>
  );
};

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showText?: boolean;
}

export const BrandLogo = ({ variant = 'light', className = '', showText = true }: BrandLogoProps) => {
  const isDark = variant === 'dark';

  return (
    <motion.div 
      className={`flex items-center gap-3 ${className}`}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative w-9 h-9 md:w-12 md:h-12">
        <LogoMark variant={variant} className="w-full h-full" />
      </div>

      {showText && (
        <div className="flex flex-col leading-[0.9]">
          <span className={`font-serif text-[18px] md:text-[22px] font-bold tracking-[0.05em] uppercase ${isDark ? 'text-navy' : 'text-white'}`}>
            KARWAI
          </span>
          <span className={`font-serif text-[10px] md:text-[12px] font-medium tracking-[0.12em] uppercase mt-1 ${isDark ? 'text-navy-mid' : 'text-white/90'}`}>
            RISK CONSULTANCY
          </span>
        </div>
      )}
    </motion.div>
  );
};
