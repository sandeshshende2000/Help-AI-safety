
import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const Layout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', icon: 'fa-house', label: 'Home' },
    { path: '/contacts', icon: 'fa-users', label: 'Circle' },
    { path: '/', icon: 'fa-circle-exclamation', label: 'SOS', isSos: true },
    { path: '/logs', icon: 'fa-clock-rotate-left', label: 'Logs' },
    { path: '/account', icon: 'fa-user-gear', label: 'Account' },
  ];

  return (
    <div className="flex flex-col h-full">
      <main className="flex-1 overflow-y-auto hide-scrollbar pb-24">
        <Outlet />
      </main>
      
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass-nav border-t border-slate-200 px-2 py-4 shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex justify-around items-end">
          {navItems.map((item, idx) => {
            const isActive = location.pathname === item.path;
            if (item.isSos) {
              return (
                <button
                  key={idx}
                  onClick={() => navigate('/')}
                  className="flex flex-col items-center -mt-10"
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-xl ${isActive ? 'bg-orange-600' : 'bg-rose-600'} border-4 border-white transition-transform active:scale-90`}>
                    <i className={`fa-solid ${item.icon} text-2xl`}></i>
                  </div>
                  <span className={`text-[10px] mt-1 font-black uppercase tracking-widest ${isActive ? 'text-orange-600' : 'text-rose-600'}`}>
                    {item.label}
                  </span>
                </button>
              );
            }

            return (
              <button
                key={idx}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-1.5 transition-colors pb-1 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}
              >
                <i className={`fa-solid ${item.icon} text-lg`}></i>
                <span className="text-[10px] font-black uppercase tracking-tighter">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
