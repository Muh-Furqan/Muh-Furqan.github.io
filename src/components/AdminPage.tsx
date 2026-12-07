import React, { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Lock, KeyRound, LogOut, ArrowLeft, ShieldCheck, AlertCircle, Sparkles } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import AdminModal from './AdminModal';

export default function AdminPage() {
  const { adminToken, loginAdmin, logoutAdmin } = usePortfolioData();
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!passwordInput) {
      setErrorMessage('Please enter your admin password.');
      return;
    }
    setLoggingIn(true);
    setErrorMessage('');
    const res = await loginAdmin(passwordInput);
    setLoggingIn(false);
    if (!res.success) {
      setErrorMessage(res.message || 'Invalid admin password.');
    }
  };

  const handleBackToSite = () => {
    window.location.hash = '';
  };

  // ── LOGGED IN STATE ────────────────────────────────────────────────────────
  if (adminToken) {
    return <AdminModal isOpen={true} onClose={handleBackToSite} isStandalonePage={true} />;
  }

  // ── LOGIN SCREEN STATE ──────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-gray-900 rounded-2xl border border-gray-800 p-8 shadow-2xl space-y-6"
      >
        {/* Lock Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex p-3 rounded-full bg-primary/20 text-primary border border-primary/30">
            <Lock className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-2xl font-bold font-display tracking-tight text-white">Portfolio Admin Portal</h1>
          <p className="text-xs text-gray-400 leading-relaxed">
            Restricted access. Please enter your administrator password to access the CRUD management system.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-indigo-400" /> Admin Password
            </label>
            <input
              type="password"
              placeholder="Enter password..."
              value={passwordInput}
              onChange={e => setPasswordInput(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          {errorMessage && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-xs text-red-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98] disabled:opacity-50"
          >
            <ShieldCheck className="w-4 h-4" />
            {loggingIn ? 'Verifying...' : 'Unlock Admin Dashboard'}
          </button>
        </form>

        {/* Info & Back Link */}
        <div className="pt-4 border-t border-gray-800/80 flex flex-col items-center gap-3 text-xs text-gray-500">
          <p className="text-[11px] text-center text-gray-400">
            💡 Default password: <code className="bg-gray-950 px-1.5 py-0.5 rounded font-mono text-indigo-300 border border-gray-800">admin123</code> (configured in <code className="text-gray-300 font-mono">.env</code>).
          </p>
          <button
            onClick={handleBackToSite}
            className="text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors mt-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Website
          </button>
        </div>
      </motion.div>
    </div>
  );
}
