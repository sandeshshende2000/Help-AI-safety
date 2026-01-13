
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { SUPPORTED_LANGUAGES } from '../constants';
import { PlanType } from '../types';

const DashboardPage: React.FC = () => {
  const { user, setUser, checkTrialStatus, setEmergencyActive } = useApp();
  const [listening, setListening] = useState(false);
  const navigate = useNavigate();
  const recognitionRef = useRef<any>(null);

  const isActive = checkTrialStatus();
  const selectedLang = SUPPORTED_LANGUAGES.find(l => l.code === user?.selectedLanguage) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    if (!isActive) return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = selectedLang.code;

      recognitionRef.current.onstart = () => setListening(true);
      recognitionRef.current.onend = () => {
        setListening(false);
        if (isActive && user) recognitionRef.current.start();
      };

      recognitionRef.current.onresult = (event: any) => {
        const last = event.results.length - 1;
        const text = event.results[last][0].transcript.toLowerCase();
        
        if (text.includes(selectedLang.trigger.toLowerCase())) {
          triggerEmergency('VOICE');
        }
      };

      recognitionRef.current.start();
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [isActive, user?.selectedLanguage, selectedLang]);

  const triggerEmergency = (type: 'VOICE' | 'BUTTON') => {
    setEmergencyActive(true);
    navigate('/emergency', { state: { type } });
  };

  const changeLanguage = (code: string) => {
    if (user) {
      const updated = { ...user, selectedLanguage: code };
      setUser(updated);
      const stored = localStorage.getItem(`user_${user.email}`);
      if (stored) {
        const data = JSON.parse(stored);
        localStorage.setItem(`user_${user.email}`, JSON.stringify({ ...data, selectedLanguage: code }));
      }
    }
  };

  if (!isActive) {
    return (
      <div className="p-8 flex flex-col items-center justify-center h-full text-center bg-white">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-8 shadow-inner">
          <i className="fa-solid fa-lock text-4xl text-slate-300"></i>
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tighter italic">Coverage Paused</h2>
        <p className="text-slate-500 mb-10 px-6 font-medium leading-relaxed">Your safety trial has concluded. Reactivate your protection to stay safe.</p>
        <button 
          onClick={() => navigate('/payment')}
          className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black shadow-xl shadow-indigo-200 active:scale-95 transition-all"
        >
          RENEW PROTECTION
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 p-6 overflow-hidden">
      <header className="flex justify-between items-center mb-10 mt-4">
        <div>
          <h2 className="text-slate-400 text-[10px] font-black tracking-[0.2em] uppercase">Security Engine</h2>
          <div className="flex items-center gap-2 mt-1.5">
            <div className={`w-2.5 h-2.5 rounded-full ${listening ? 'bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse' : 'bg-amber-400'}`}></div>
            <span className="text-sm font-black text-slate-800 tracking-tight">{listening ? 'Ready to Assist' : 'System Initializing'}</span>
          </div>
        </div>
        <div className="relative">
          <select 
            value={user?.selectedLanguage}
            onChange={(e) => changeLanguage(e.target.value)}
            className="bg-white border border-slate-200 text-slate-700 text-[11px] font-bold px-4 py-2.5 rounded-xl outline-none shadow-sm appearance-none pr-8"
          >
            {SUPPORTED_LANGUAGES.map(l => (
              <option key={l.code} value={l.code}>{l.name}</option>
            ))}
          </select>
          <i className="fa-solid fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-slate-400 pointer-events-none"></i>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center -mt-8">
        <div className="relative">
          <button 
            onClick={() => triggerEmergency('BUTTON')}
            className="sos-button w-60 h-60 rounded-full bg-rose-600 flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(225,29,72,0.4)] z-10 relative border-[10px] border-white active:scale-90 transition-transform"
          >
            <span className="text-6xl font-black italic tracking-tighter text-white drop-shadow-lg">SOS</span>
            <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white/60 mt-2">Emergency</span>
          </button>
          <div className="sos-pulse absolute inset-0 -z-10"></div>
        </div>
        
        <div className="mt-16 bg-white/50 backdrop-blur-sm px-8 py-3 rounded-full border border-slate-200/50 shadow-sm">
          <p className="text-slate-500 text-xs font-bold text-center italic">
            Voice Command: <span className="text-rose-600 font-black not-italic">"{selectedLang.trigger}"</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <button onClick={() => navigate('/contacts')} className="bg-white p-5 rounded-3xl border border-slate-200 text-left shadow-sm hover:border-indigo-300 transition-colors group">
          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center mb-4 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
            <i className="fa-solid fa-users text-indigo-600 group-hover:text-white"></i>
          </div>
          <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Safety Net</h4>
          <p className="text-sm font-black text-slate-800">Trusted Circle</p>
        </button>
        <button onClick={() => navigate('/logs')} className="bg-white p-5 rounded-3xl border border-slate-200 text-left shadow-sm hover:border-orange-300 transition-colors group">
          <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center mb-4 transition-colors group-hover:bg-orange-600 group-hover:text-white">
            <i className="fa-solid fa-clock-rotate-left text-orange-600 group-hover:text-white"></i>
          </div>
          <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">History</h4>
          <p className="text-sm font-black text-slate-800">Safety Logs</p>
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;
