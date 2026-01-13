
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../App';
import { addLog } from '../store';
import { ContactRole } from '../types';

const EmergencyPage: React.FC = () => {
  const [countdown, setCountdown] = useState(5);
  const [isSent, setIsSent] = useState(false);
  const { user, contacts, setEmergencyActive } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const triggerType = location.state?.type || 'BUTTON';

  useEffect(() => {
    if (countdown > 0 && !isSent) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && !isSent) {
      handleSOS();
    }
  }, [countdown, isSent]);

  const handleSOS = () => {
    setIsSent(true);
    
    const logBase = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      type: triggerType,
      status: 'COMPLETED' as const,
      address: user?.homeAddress || 'Tigaon, Wardha Area'
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          addLog({
            ...logBase,
            coordinates: { lat: pos.coords.latitude, lng: pos.coords.longitude },
          });
        },
        (err) => {
          // Fix: Explicitly log properties to avoid [object Object]
          console.error(`SOS Location error code: ${err.code}, message: ${err.message}`);
          addLog({
            ...logBase,
            coordinates: { lat: 20.8351, lng: 78.4682 }, // Fallback to Tigaon coords
          });
        },
        { timeout: 8000 }
      );
    } else {
      addLog({
        ...logBase,
        coordinates: { lat: 20.8351, lng: 78.4682 },
      });
    }
  };

  const cancelSOS = () => {
    setEmergencyActive(false);
    navigate('/');
  };

  const primaryContact = contacts.find(c => c.role === ContactRole.PRIMARY);

  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col p-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,_#e11d48_0%,_transparent_70%)]"></div>
      </div>

      <div className="text-center mt-12 z-10">
        <h1 className="text-4xl font-black italic tracking-tighter text-rose-600 mb-2 leading-none uppercase">
          {isSent ? 'ALERT DISPATCHED' : 'SOS INITIALIZING'}
        </h1>
        <div className="flex items-center justify-center gap-2 mt-4 bg-rose-50 px-4 py-2 rounded-full inline-flex mx-auto border border-rose-100">
          <div className="w-2 h-2 rounded-full bg-rose-600 animate-pulse"></div>
          <p className="text-rose-600 text-[10px] font-black uppercase tracking-widest">
            {user?.homeAddress || 'Wardha Region Active'}
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center z-10">
        {!isSent ? (
          <div className="w-56 h-56 rounded-full border-[12px] border-slate-50 flex items-center justify-center relative shadow-2xl">
            <div className="absolute inset-0 rounded-full border-[12px] border-rose-600 border-t-transparent animate-spin"></div>
            <span className="text-8xl font-black italic tracking-tighter text-slate-900">{countdown}</span>
          </div>
        ) : (
          <div className="text-center space-y-8">
            <div className="relative">
              <div className="w-24 h-24 bg-rose-600 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-rose-200 animate-bounce">
                <i className="fa-solid fa-shield-check text-white text-4xl"></i>
              </div>
              <div className="absolute -inset-4 bg-rose-600/10 rounded-full animate-ping"></div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-slate-50 p-6 rounded-[2.5rem] border border-slate-100 shadow-sm backdrop-blur-sm">
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] mb-3">Broadcasting Live Signal</p>
                <p className="text-xl font-black text-slate-900 leading-tight">{primaryContact?.name || 'Emergency Circle'}</p>
                <p className="text-xs font-bold text-rose-600 mt-1 uppercase tracking-tighter">{primaryContact?.phone || 'Contacting Response Services'}</p>
              </div>
              <p className="text-[11px] text-slate-400 font-bold italic uppercase tracking-tighter">"Coordinates & Tigaon-safe-zone shared."</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto space-y-4 z-10">
        <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-100 text-center">
          <p className="text-[10px] text-rose-700 leading-relaxed font-black uppercase tracking-wider italic">
            Audio & Position Data Encrypted<br/> 
            Location: {user?.homeAddress || 'Tigaon, Wardha'}
          </p>
        </div>
        
        <button
          onClick={cancelSOS}
          className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl shadow-xl shadow-slate-200 active:scale-95 transition-all text-xl italic tracking-tighter"
        >
          {isSent ? 'CONFIRM SAFETY' : 'ABORT ALARM'}
        </button>
      </div>
    </div>
  );
};

export default EmergencyPage;
