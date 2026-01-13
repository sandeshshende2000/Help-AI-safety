
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../App';
import { PlanType } from '../types';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { setUser } = useApp();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      const existingUser = localStorage.getItem(`user_${email}`);
      if (!existingUser) {
        setError("Account doesn't exist. Please register.");
        setLoading(false);
        return;
      }

      const userData = JSON.parse(existingUser);
      if (userData.password !== password) {
        setError("Invalid credentials.");
        setLoading(false);
        return;
      }

      setUser({
        email,
        isAuthenticated: true,
        permissionsGranted: userData.permissionsGranted || { microphone: false, location: false },
        trialStartedAt: userData.trialStartedAt,
        planActive: userData.planActive || PlanType.NONE,
        planExpiresAt: userData.planExpiresAt,
        selectedLanguage: userData.selectedLanguage || 'en',
        homeAddress: userData.homeAddress
      });
      setLoading(false);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full p-8 bg-white">
      <div className="mt-16 mb-16">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
             <i className="fa-solid fa-shield-halved text-white text-xl"></i>
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 italic">HELP.</h1>
        </div>
        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em]">Zero-Touch Protection</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        <div className="space-y-2">
          <label className="block text-slate-500 text-[10px] font-black uppercase tracking-widest ml-1">Account Identity</label>
          <div className="relative">
            <input
              type="email"
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all font-medium"
              placeholder="name@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <i className="fa-solid fa-at absolute right-5 top-1/2 -translate-y-1/2 text-slate-300"></i>
          </div>
        </div>
        <div className="space-y-2">
          <label className="block text-slate-500 text-[10px] font-black uppercase tracking-widest ml-1">Access Key</label>
          <div className="relative">
            <input
              type="password"
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all font-medium"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <i className="fa-solid fa-lock absolute right-5 top-1/2 -translate-y-1/2 text-slate-300"></i>
          </div>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-center gap-3">
             <i className="fa-solid fa-circle-exclamation text-rose-500"></i>
             <p className="text-rose-600 text-xs font-bold">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-900 hover:bg-black text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-slate-200 active:scale-95 text-lg italic tracking-tighter"
        >
          {loading ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : 'SECURE SIGN IN'}
        </button>
      </form>

      <div className="mt-auto text-center pb-8">
        <p className="text-slate-500 text-sm font-medium">
          New user? <Link to="/register" className="text-indigo-600 font-black italic">Create Identity</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
