
import React from 'react';
import { Language } from '../translations';
import { Logo } from './Logo';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onLogout: () => void;
  t: any;
}

export const Header: React.FC<HeaderProps> = ({ language, onLanguageChange, onLogout, t }) => {
  return (
    <header className="bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 py-3 px-4 sticky top-0 z-50 shadow-2xl">
      <div className="container mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo className="w-10 h-10" />
          <div className="hidden xs:block">
            <h1 className="text-xs font-black text-white leading-none uppercase tracking-tighter">DELIVERY</h1>
            <h1 className="text-xs font-black text-orange-500 leading-none uppercase tracking-tighter">PAYCHECK</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700 shadow-inner">
            {['it', 'en', 'fr'].map((lang) => (
              <button 
                key={lang}
                onClick={() => onLanguageChange(lang as Language)}
                className={`px-2 py-1 text-[10px] font-black rounded-lg transition-all ${language === lang ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400'}`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>

          <button 
            onClick={onLogout}
            className="p-2 bg-slate-800 text-slate-400 hover:text-orange-500 hover:bg-slate-700 rounded-xl border border-slate-700 transition-all shadow-md group"
            title={t.logout}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-active:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};
