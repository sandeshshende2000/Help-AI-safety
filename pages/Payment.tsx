
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import { PlanType } from '../types';
import { PLANS } from '../constants';

const PaymentPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<PlanType>(PlanType.MONTHLY);
  const [method, setMethod] = useState<'CARD' | 'UPI'>('CARD');
  const [processing, setProcessing] = useState(false);
  const { user, setUser } = useApp();
  const navigate = useNavigate();

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      if (user) {
        const now = new Date();
        const expiry = new Date(now.getTime() + (selectedPlan === PlanType.MONTHLY ? 30 : 365) * 24 * 60 * 60 * 1000);
        
        const updatedUser = {
          ...user,
          planActive: selectedPlan,
          planExpiresAt: expiry.toISOString()
        };

        const stored = localStorage.getItem(`user_${user.email}`);
        if (stored) {
          const data = JSON.parse(stored);
          localStorage.setItem(`user_${user.email}`, JSON.stringify({
            ...data,
            planActive: updatedUser.planActive,
            planExpiresAt: updatedUser.planExpiresAt
          }));
        }

        setUser(updatedUser);
        setProcessing(false);
        navigate('/account');
      }
    }, 2000);
  };

  return (
    <div className="p-8 h-full bg-slate-50 flex flex-col">
      <div className="mb-10">
        <button onClick={() => navigate(-1)} className="text-slate-400 mb-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-white px-3 py-1.5 rounded-full border border-slate-100 shadow-sm">
          <i className="fa-solid fa-chevron-left text-[8px]"></i> Back
        </button>
        <h1 className="text-3xl font-black italic tracking-tighter text-slate-900">UPGRADE.</h1>
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Active Protection Level</p>
      </div>

      <div className="space-y-4 mb-10">
        <button 
          onClick={() => setSelectedPlan(PlanType.MONTHLY)}
          className={`w-full p-6 rounded-[2.5rem] border-2 flex justify-between items-center transition-all ${selectedPlan === PlanType.MONTHLY ? 'bg-white border-indigo-600 shadow-xl shadow-indigo-100' : 'bg-white border-slate-100 opacity-60'}`}
        >
          <div className="text-left">
            <h4 className="font-black text-slate-900 text-sm italic">Monthly Plan</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Full SOS Monitoring</p>
          </div>
          <span className="text-xl font-black italic text-slate-900">₹99</span>
        </button>

        <button 
          onClick={() => setSelectedPlan(PlanType.YEARLY)}
          className={`w-full p-6 rounded-[2.5rem] border-2 flex justify-between items-center transition-all relative ${selectedPlan === PlanType.YEARLY ? 'bg-white border-indigo-600 shadow-xl shadow-indigo-100' : 'bg-white border-slate-100 opacity-60'}`}
        >
          <div className="absolute -top-3 right-6 bg-green-500 text-white text-[8px] font-black px-3 py-1 rounded-full shadow-lg uppercase tracking-widest">Best Value</div>
          <div className="text-left">
            <h4 className="font-black text-slate-900 text-sm italic">Yearly Plan</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">24/7 Shield Authority</p>
          </div>
          <span className="text-xl font-black italic text-slate-900">₹499</span>
        </button>
      </div>

      <div className="mb-10">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-5">Checkout Authorization</h3>
        <div className="flex gap-4">
          <button 
            onClick={() => setMethod('CARD')}
            className={`flex-1 p-5 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ${method === 'CARD' ? 'border-indigo-600 bg-white' : 'border-slate-100 bg-white opacity-40'}`}
          >
            <i className={`fa-solid fa-credit-card text-xl ${method === 'CARD' ? 'text-indigo-600' : 'text-slate-400'}`}></i>
            <span className="text-[10px] font-black uppercase tracking-widest">Bank Card</span>
          </button>
          <button 
            onClick={() => setMethod('UPI')}
            className={`flex-1 p-5 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ${method === 'UPI' ? 'border-indigo-600 bg-white' : 'border-slate-100 bg-white opacity-40'}`}
          >
            <i className={`fa-solid fa-qrcode text-xl ${method === 'UPI' ? 'text-indigo-600' : 'text-slate-400'}`}></i>
            <span className="text-[10px] font-black uppercase tracking-widest">UPI / QR</span>
          </button>
        </div>
      </div>

      <div className="mt-auto">
        <button 
          onClick={handlePay}
          disabled={processing}
          className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black shadow-xl shadow-slate-200 active:scale-95 transition-all text-lg italic tracking-tighter"
        >
          {processing ? <i className="fa-solid fa-spinner fa-spin"></i> : `INITIALIZE PAYMENT • ₹${selectedPlan === PlanType.MONTHLY ? 99 : 499}`}
        </button>
        <p className="text-center text-[9px] text-slate-400 mt-5 uppercase font-black tracking-[0.2em]">Verified Secure Transaction Tunnel</p>
      </div>
    </div>
  );
};

export default PaymentPage;
