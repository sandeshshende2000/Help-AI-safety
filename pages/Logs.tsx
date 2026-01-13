
import React from 'react';
import { useApp } from '../App';

const LogsPage: React.FC = () => {
  const { logs } = useApp();

  return (
    <div className="p-6 pb-24 h-full bg-slate-50">
      <div className="mb-10 pt-4">
        <h1 className="text-3xl font-black italic tracking-tighter text-slate-900 leading-none">SAFETY LOGS.</h1>
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Historical Incident Evidence</p>
      </div>

      {logs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 bg-white rounded-[2rem] shadow-sm flex items-center justify-center mb-6 border border-slate-100">
             <i className="fa-solid fa-shield-slash text-slate-200 text-3xl"></i>
          </div>
          <p className="font-black text-slate-300 text-[11px] uppercase tracking-widest">No Activity Recorded</p>
        </div>
      ) : (
        <div className="space-y-4">
          {logs.map(log => (
            <div key={log.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
              <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${log.type === 'VOICE' ? 'bg-indigo-50 text-indigo-600' : 'bg-rose-50 text-rose-600'}`}>
                    <i className={`fa-solid ${log.type === 'VOICE' ? 'fa-microphone' : 'fa-hand-pointer'} text-lg`}></i>
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-sm italic tracking-tight">
                      {log.type === 'VOICE' ? 'Voice Activation' : 'Manual SOS'}
                    </h4>
                    <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest mt-1">
                      {new Date(log.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                    </p>
                  </div>
                </div>
                <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-full ${log.status === 'COMPLETED' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-slate-100 text-slate-500'}`}>
                  {log.status}
                </span>
              </div>
              
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-start gap-3">
                <i className="fa-solid fa-location-dot text-indigo-500 text-xs mt-0.5"></i>
                <p className="text-[11px] font-black text-slate-700 leading-tight italic uppercase tracking-tighter">
                  {log.address || `${log.coordinates.lat.toFixed(4)}, ${log.coordinates.lng.toFixed(4)}`}
                </p>
              </div>
              
              <div className="mt-5 flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">
                  LAT: {log.coordinates.lat.toFixed(2)} | LNG: {log.coordinates.lng.toFixed(2)}
                </div>
                <button className="text-indigo-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform">
                  DOWNLOAD <i className="fa-solid fa-arrow-right text-[8px]"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LogsPage;
