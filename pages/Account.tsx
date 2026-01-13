
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { PlanType } from '../types';

const AccountPage: React.FC = () => {
  const { user, setUser, checkTrialStatus } = useApp();
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressInput, setAddressInput] = useState(user?.homeAddress || '');
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/login');
  };

  const saveAddress = () => {
    if (user) {
      const updated = { ...user, homeAddress: addressInput };
      setUser(updated);
      const stored = localStorage.getItem(`user_${user.email}`);
      if (stored) {
        const data = JSON.parse(stored);
        localStorage.setItem(`user_${user.email}`, JSON.stringify({ ...data, homeAddress: addressInput }));
      }
      setIsEditingAddress(false);
    }
  };

  const isActive = checkTrialStatus();

  return (
    <div className="p-6 pb-24 h-full bg-slate-50">
      <div className="flex flex-col items-center mb-10 pt-8">
        <div className="relative">
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-[2rem] flex items-center justify-center text-4xl font-black italic text-white shadow-2xl rotate-3">
            {user?.email.charAt(0).toUpperCase()}
          </div>
          <div className="absolute -bottom-2 -right-2 bg-white p-1 rounded-full shadow-lg">
             <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isActive ? 'bg-green-500' : 'bg-rose-500'}`}>
               <i className={`fa-solid ${isActive ? 'fa-check' : 'fa-xmark'} text-[10px] text-white`}></i>
             </div>
          </div>
        </div>
        <h2 className="mt-6 text-xl font-black text-slate-900 tracking-tight">{user?.email}</h2>
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mt-1">Verified User Identity</p>
      </div>

      <div className="space-y-4">
        {/* Safe Zone Section */}
        <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Safe Zone / Tigaon Area</h3>
            {!isEditingAddress && (
              <button onClick={() => setIsEditingAddress(true)} className="text-indigo-600 text-[10px] font-black uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">Edit</button>
            )}
          </div>
          
          {isEditingAddress ? (
            <div className="space-y-4">
              <input 
                type="text"
                value={addressInput}
                onChange={(e) => setAddressInput(e.target.value)}
                placeholder="e.g. Tigaon, Wardha, MH"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <div className="flex gap-2">
                <button onClick={saveAddress} className="flex-1 bg-indigo-600 py-3 rounded-xl text-[11px] font-black text-white uppercase tracking-widest shadow-lg shadow-indigo-100">Save Update</button>
                <button onClick={() => setIsEditingAddress(false)} className="flex-1 bg-slate-100 py-3 rounded-xl text-[11px] font-black text-slate-600 uppercase tracking-widest">Cancel</button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                <i className="fa-solid fa-location-dot text-lg"></i>
              </div>
              <div className="flex-1">
                <p className="text-sm font-black text-slate-800 leading-tight">
                  {user?.homeAddress || 'Set Emergency Address'}
                </p>
                <p className="text-[10px] text-slate-400 mt-1 font-bold uppercase">Primary Response Point</p>
              </div>
            </div>
          )}
        </div>

        {/* Subscription Section */}
        <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Service Plan</h3>
            <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${isActive ? 'bg-green-50 text-green-600' : 'bg-rose-50 text-rose-600'}`}>
              {isActive ? 'Active' : 'Expired'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600">
              <i className="fa-solid fa-crown text-lg"></i>
            </div>
            <div className="flex-1">
              <p className="text-sm font-black text-slate-800">
                {user?.planActive === PlanType.MONTHLY ? 'Premium Monthly' : 
                 user?.planActive === PlanType.YEARLY ? 'Premium Annual' : 'Free Trial Mode'}
              </p>
              <p className="text-[10px] text-slate-400 mt-1 font-bold">
                {isActive ? `Until ${new Date(user?.planExpiresAt || '').toLocaleDateString()}` : 'Unlock SOS features now'}
              </p>
            </div>
          </div>
          {!isActive || user?.planActive === PlanType.FREE_TRIAL ? (
            <button 
              onClick={() => navigate('/payment')}
              className="w-full mt-6 bg-orange-600 text-white py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-lg shadow-orange-100 active:scale-95 transition-all"
            >
              UPGRADE PROTECTION
            </button>
          ) : null}
        </div>

        <div className="pt-4 space-y-3">
          <button className="w-full bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between shadow-sm active:bg-slate-50">
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-lock-shield text-slate-400"></i>
              <span className="text-sm font-black text-slate-800 italic tracking-tighter">Security Center</span>
            </div>
            <i className="fa-solid fa-chevron-right text-[10px] text-slate-300"></i>
          </button>
          <button 
            onClick={handleLogout}
            className="w-full bg-rose-50 p-5 rounded-2xl border border-rose-100 flex items-center gap-4 text-rose-600 active:bg-rose-100 transition-colors"
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            <span className="text-sm font-black italic tracking-tighter">Sign Out Authority</span>
          </button>
        </div>
      </div>
      
      <p className="text-center text-slate-300 text-[10px] mt-12 font-black uppercase tracking-[0.4em]">Help System OS v1.2</p>
    </div>
  );
};

export default AccountPage;
