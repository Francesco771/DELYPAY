
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-16 h-16", showText = false }) => {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full rounded-3xl shadow-2xl">
        {/* Background Gradient */}
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="50%" stopColor="#ea580c" />
            <stop offset="50%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#1e40af" />
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#logoGrad)" />
        
        {/* Calculator */}
        <rect x="50" y="40" width="120" height="150" rx="10" stroke="white" strokeWidth="8" fill="transparent" />
        <rect x="65" y="55" width="90" height="30" rx="4" fill="white" fillOpacity="0.2" />
        <text x="70" y="75" fill="white" fontSize="14" fontWeight="900" fontFamily="Inter, sans-serif">TOTAL DUE</text>
        
        {/* Calculator Buttons */}
        <rect x="65" y="100" width="20" height="20" rx="2" fill="white" />
        <rect x="100" y="100" width="20" height="20" rx="2" fill="white" />
        <rect x="135" y="100" width="20" height="20" rx="2" fill="white" />
        <rect x="65" y="130" width="20" height="20" rx="2" fill="white" />
        <rect x="100" y="130" width="20" height="20" rx="2" fill="white" />
        <rect x="135" y="130" width="20" height="20" rx="2" fill="white" />
        <rect x="65" y="160" width="20" height="20" rx="2" fill="white" />
        <rect x="100" y="160" width="20" height="20" rx="2" fill="white" />
        <rect x="135" y="160" width="20" height="20" rx="2" fill="white" />

        {/* Clipboard / Checklist */}
        <rect x="180" y="60" width="70" height="90" rx="5" stroke="white" strokeWidth="6" fill="transparent" />
        <line x1="195" y1="85" x2="210" y2="85" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <line x1="195" y1="105" x2="225" y2="105" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <line x1="195" y1="125" x2="215" y2="125" stroke="white" strokeWidth="4" strokeLinecap="round" />
        
        {/* Pencil on checklist */}
        <path d="M235 70 L255 90 L245 100 L225 80 Z" fill="white" />
        <path d="M225 80 L220 85 L225 90 Z" fill="white" />

        {/* Arrow to coins */}
        <path d="M215 160 L215 200 M215 200 L205 190 M215 200 L225 190" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

        {/* Coins */}
        <ellipse cx="180" cy="220" rx="30" ry="12" stroke="white" strokeWidth="5" fill="transparent" />
        <ellipse cx="180" cy="235" rx="30" ry="12" stroke="white" strokeWidth="5" fill="transparent" />
        <ellipse cx="220" cy="245" rx="30" ry="12" stroke="white" strokeWidth="5" fill="transparent" />
        
        {/* In-icon Text */}
        <text x="150" y="275" fill="white" fontSize="24" fontWeight="900" fontFamily="Inter, sans-serif" textAnchor="middle">DELIVERY PAYCHECK</text>
      </svg>
      {showText && (
        <div className="mt-4 text-center">
          <h1 className="text-4xl font-black text-white tracking-tighter leading-none">DELIVERY</h1>
          <h1 className="text-4xl font-black text-orange-500 tracking-tighter leading-none">PAYCHECK</h1>
        </div>
      )}
    </div>
  );
};
