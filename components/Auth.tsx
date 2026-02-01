
import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';

interface AuthProps {
  onAuthenticated: () => void;
  t: any;
}

type AuthMode = 'login' | 'register' | 'forgot' | 'reset';

export const Auth: React.FC<AuthProps> = ({ onAuthenticated, t }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState('');
  const [securityAnswer, setSecurityAnswer] = useState('');
  const [error, setError] = useState('');
  const [userCreds, setUserCreds] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem('deliverypaycheck_user_creds');
    if (!stored) {
      setMode('register');
    } else {
      setUserCreds(JSON.parse(stored));
    }
  }, []);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Le password non coincidono');
      return;
    }
    if (password.length < 6) {
      setError('La password deve essere di almeno 6 caratteri');
      return;
    }
    const newCreds = {
      username,
      password,
      securityQuestion,
      securityAnswer: securityAnswer.toLowerCase().trim()
    };
    localStorage.setItem('deliverypaycheck_user_creds', JSON.stringify(newCreds));
    onAuthenticated();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === userCreds?.username && password === userCreds?.password) {
      onAuthenticated();
    } else {
      setError(t.authError);
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    if (securityAnswer.toLowerCase().trim() === userCreds.securityAnswer) {
      setMode('reset');
      setError('');
    } else {
      setError(t.recoveryError);
    }
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Le password non coincidono');
      return;
    }
    const updatedCreds = { ...userCreds, password };
    localStorage.setItem('deliverypaycheck_user_creds', JSON.stringify(updatedCreds));
    setUserCreds(updatedCreds);
    setMode('login');
    setError('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-12">
      <div className="w-full max-w-md bg-slate-900 rounded-[40px] border border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-500">
        {/* Header with Logo mimic the provided image */}
        <div className="bg-gradient-to-b from-orange-500 to-orange-600 p-10 flex flex-col items-center">
          <Logo className="w-32 h-32" />
        </div>
        
        <div className="p-8 sm:p-10 space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">
              {mode === 'register' ? t.setupTitle : mode === 'login' ? t.welcomeBack : mode === 'forgot' ? t.forgotPassword : t.resetPassword}
            </h2>
            <p className="text-slate-500 text-sm mt-1">{t.appSubtitle}</p>
          </div>

          <form onSubmit={
            mode === 'login' ? handleLogin : 
            mode === 'register' ? handleRegister : 
            mode === 'forgot' ? handleRecovery : handleReset
          } className="space-y-5">
            {mode !== 'reset' && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">{t.username}</label>
                <input required type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-all" />
              </div>
            )}
            {(mode === 'login' || mode === 'register' || mode === 'reset') && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">{mode === 'reset' ? t.newPassword : t.password}</label>
                <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-all" />
              </div>
            )}
            {(mode === 'register' || mode === 'reset') && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">{t.confirmPassword}</label>
                <input required type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-all" />
              </div>
            )}
            {mode === 'register' && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">{t.securityQuestion}</label>
                <input required type="text" value={securityQuestion} onChange={(e) => setSecurityQuestion(e.target.value)} className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-all" placeholder="es: Nome primo cane?" />
              </div>
            )}
            {mode === 'forgot' && userCreds && (
              <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700 mb-2">
                <p className="text-xs font-bold text-slate-500 uppercase mb-1">{t.securityQuestion}</p>
                <p className="text-sm text-slate-200 italic">"{userCreds.securityQuestion}"</p>
              </div>
            )}
            {(mode === 'register' || mode === 'forgot') && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">{t.securityAnswer}</label>
                <input required type="text" value={securityAnswer} onChange={(e) => setSecurityAnswer(e.target.value)} className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-all" />
              </div>
            )}
            {error && <p className="text-orange-500 text-center text-xs font-bold animate-pulse py-2">{error}</p>}
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-blue-900/20 active:scale-95 text-lg">
              {mode === 'login' ? t.login : mode === 'register' ? t.register : mode === 'forgot' ? t.confirm : t.resetPassword}
            </button>
            <div className="flex flex-col gap-3 pt-2 text-center">
              {mode === 'login' && <button type="button" onClick={() => setMode('forgot')} className="text-slate-500 hover:text-orange-400 text-sm font-semibold transition-colors">{t.forgotPassword}</button>}
              {(mode === 'forgot' || mode === 'reset') && <button type="button" onClick={() => { setMode('login'); setError(''); }} className="text-slate-500 hover:text-orange-400 text-sm font-semibold transition-colors">{t.backToLogin}</button>}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
