
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { PlanType } from '../types';

const PermissionsPage: React.FC = () => {
  const { user, setUser } = useApp();
  const [micState, setMicState] = useState<'idle' | 'requesting' | 'granted' | 'denied'>('idle');
  const [locState, setLocState] = useState<'idle' | 'requesting' | 'granted' | 'denied'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkPermissions = async () => {
      if (!navigator.permissions) return;

      try {
        const [micStatus, locStatus] = await Promise.all([
          navigator.permissions.query({ name: 'microphone' as any }).catch(() => null),
          navigator.permissions.query({ name: 'geolocation' as any }).catch(() => null)
        ]);

        if (micStatus && micStatus.state === 'granted') setMicState('granted');
        if (locStatus && locStatus.state === 'granted') setLocState('granted');

        if (micStatus) {
          micStatus.onchange = () => {
            if (micStatus.state === 'granted') setMicState('granted');
            else if (micStatus.state === 'denied') setMicState('denied');
          };
        }
        if (locStatus) {
          locStatus.onchange = () => {
            if (locStatus.state === 'granted') setLocState('granted');
            else if (locStatus.state === 'denied') setLocState('denied');
          };
        }
      } catch (e) {
        console.warn("Permissions API check failed", e);
      }
    };

    checkPermissions();
  }, []);

  const requestMicrophone = async () => {
    setMicState('requesting');
    setErrorMessage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      setMicState('granted');
    } catch (err: any) {
      const msg = err?.message || err?.name || "Unknown microphone error";
      console.error("Mic error:", msg);
      setMicState('denied');
      setErrorMessage(`Microphone access denied: ${msg}`);
    }
  };

  const requestLocation = useCallback(() => {
    setLocState('requesting');
    setErrorMessage(null);
    
    if (!navigator.geolocation) {
      setLocState('denied');
      setErrorMessage("Geolocation is not supported by this browser.");
      return;
    }

    const options = {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
      () => {
        setLocState('granted');
        setErrorMessage(null);
      },
      (err: GeolocationPositionError) => {
        // Fix: Explicitly log properties to avoid [object Object]
        console.error(`Location error code: ${err.code}, message: ${err.message}`);

        let userMsg = "Location access failed.";
        if (err.code === err.PERMISSION_DENIED) {
          userMsg = "Permission denied. Please allow location in your browser settings.";
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          userMsg = "Location unavailable. Please check your device GPS settings.";
        } else if (err.code === err.TIMEOUT) {
          userMsg = "Location request timed out. Please try again in an open area.";
        } else {
          userMsg = err.message || "An unknown location error occurred.";
        }

        setLocState('denied');
        setErrorMessage(userMsg);
      },
      options
    );
  }, []);

  const handleContinue = () => {
    if (micState === 'granted' && locState === 'granted' && user) {
      const now = new Date();
      const expiry = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); 
      
      const updatedUser = {
        ...user,
        permissionsGranted: { microphone: true, location: true },
        planActive: user.planActive === PlanType.NONE ? PlanType.FREE_TRIAL : user.planActive,
        trialStartedAt: user.trialStartedAt || now.toISOString(),
        planExpiresAt: user.planExpiresAt || expiry.toISOString()
      };
      
      const stored = localStorage.getItem(`user_${user.email}`);
      if (stored) {
        const data = JSON.parse(stored);
        localStorage.setItem(`user_${user.email}`, JSON.stringify({
          ...data,
          permissionsGranted: updatedUser.permissionsGranted,
          planActive: updatedUser.planActive,
          trialStartedAt: updatedUser.trialStartedAt,
          planExpiresAt: updatedUser.planExpiresAt
        }));
      }

      setUser(updatedUser);
      navigate('/');
    }
  };

  return (
    <div className="flex flex-col h-full p-8 bg-slate-50">
      <div className="mt-8 mb-8 text-center">
        <div className="relative inline-block mb-4">
           <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center border border-slate-100">
             <i className="fa-solid fa-shield-halved text-4xl text-indigo-600"></i>
           </div>
           {(micState === 'granted' && locState === 'granted') && (
             <div className="absolute -top-2 -right-2 bg-green-500 w-8 h-8 rounded-full flex items-center justify-center border-4 border-white shadow-lg animate-bounce">
               <i className="fa-solid fa-check text-xs text-white"></i>
             </div>
           )}
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tighter italic">SAFETY SETUP</h2>
        <p className="text-slate-400 text-xs mt-2 font-bold uppercase tracking-widest">Emergency Readiness Required</p>
      </div>

      <div className="space-y-4">
        {/* Microphone Card */}
        <div className={`p-6 rounded-[2rem] border transition-all duration-300 ${micState === 'granted' ? 'bg-white border-green-200 shadow-sm' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${micState === 'granted' ? 'bg-green-50 text-green-600' : micState === 'denied' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-400'}`}>
                <i className={`fa-solid ${micState === 'granted' ? 'fa-check' : micState === 'denied' ? 'fa-xmark' : 'fa-microphone'} text-lg`}></i>
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-sm italic tracking-tight">Audio Access</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Voice Trigger Engine</p>
              </div>
            </div>
            {micState !== 'granted' && (
              <button 
                onClick={requestMicrophone}
                disabled={micState === 'requesting'}
                className="bg-indigo-600 text-white active:scale-95 disabled:opacity-50 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-100 min-w-[80px]"
              >
                {micState === 'requesting' ? '...' : 'ENABLE'}
              </button>
            )}
          </div>
        </div>

        {/* Location Card */}
        <div className={`p-6 rounded-[2rem] border transition-all duration-300 ${locState === 'granted' ? 'bg-white border-green-200 shadow-sm' : 'bg-white border-slate-200'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${locState === 'granted' ? 'bg-green-50 text-green-600' : locState === 'denied' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-400'}`}>
                <i className={`fa-solid ${locState === 'granted' ? 'fa-check' : locState === 'denied' ? 'fa-xmark' : 'fa-location-dot'} text-lg`}></i>
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-sm italic tracking-tight">Positioning</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Real-time SOS Mapping</p>
              </div>
            </div>
            {locState !== 'granted' && (
              <button 
                onClick={requestLocation}
                disabled={locState === 'requesting'}
                className="bg-indigo-600 text-white active:scale-95 disabled:opacity-50 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-100 min-w-[80px]"
              >
                {locState === 'requesting' ? '...' : 'ENABLE'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-auto">
        <div className="bg-white p-4 rounded-2xl mb-6 border border-slate-200 text-center min-h-[60px] flex items-center justify-center shadow-sm">
          {errorMessage ? (
            <p className="text-xs text-rose-600 font-black flex items-center justify-center gap-2 px-2 italic">
              <i className="fa-solid fa-triangle-exclamation"></i>
              {errorMessage}
            </p>
          ) : (
            <p className="text-[10px] text-slate-400 leading-relaxed font-black uppercase tracking-widest">
              Activating grants a <span className="text-indigo-600">30-day Premium Trial</span>
            </p>
          )}
        </div>
        
        <button
          disabled={micState !== 'granted' || locState !== 'granted'}
          onClick={handleContinue}
          className="w-full bg-slate-900 disabled:opacity-20 text-white font-black py-5 rounded-2xl shadow-xl shadow-slate-200 transition-all active:scale-95 text-lg italic tracking-tighter"
        >
          {micState === 'granted' && locState === 'granted' ? 'INITIALIZE PROTECTION' : 'AWAITING PERMISSIONS'}
        </button>
      </div>
    </div>
  );
};

export default PermissionsPage;
