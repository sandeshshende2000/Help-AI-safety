
import React, { useState, useEffect, createContext, useContext } from 'react';
import { Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { User, PlanType, Contact, EmergencyLog } from './types';
import * as store from './store';

// Pages
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import PermissionsPage from './pages/Permissions';
import DashboardPage from './pages/Dashboard';
import ContactsPage from './pages/Contacts';
import LogsPage from './pages/Logs';
import AccountPage from './pages/Account';
import EmergencyPage from './pages/Emergency';
import PaymentPage from './pages/Payment';

// Components
import Layout from './components/Layout';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  contacts: Contact[];
  setContacts: (contacts: Contact[]) => void;
  logs: EmergencyLog[];
  setLogs: (logs: EmergencyLog[]) => void;
  isEmergencyActive: boolean;
  setEmergencyActive: (active: boolean) => void;
  checkTrialStatus: () => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

const App: React.FC = () => {
  const [user, setUserState] = useState<User | null>(store.getUser());
  const [contacts, setContactsState] = useState<Contact[]>(store.getContacts());
  const [logs, setLogsState] = useState<EmergencyLog[]>(store.getLogs());
  const [isEmergencyActive, setEmergencyActive] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const setUser = (u: User | null) => {
    setUserState(u);
    if (u) store.saveUser(u);
    else store.clearAll();
  };

  const setContacts = (c: Contact[]) => {
    setContactsState(c);
    store.saveContacts(c);
  };

  const setLogs = (l: EmergencyLog[]) => {
    setLogsState(l);
    store.saveLogs(l);
  };

  const checkTrialStatus = () => {
    if (!user) return false;
    if (user.planActive !== PlanType.NONE && user.planActive !== PlanType.FREE_TRIAL) return true;
    if (user.planActive === PlanType.FREE_TRIAL && user.planExpiresAt) {
      const expiry = new Date(user.planExpiresAt).getTime();
      return Date.now() < expiry;
    }
    return false;
  };

  useEffect(() => {
    if (!user && !['/login', '/register'].includes(location.pathname)) {
      navigate('/login');
    } else if (user && !user.permissionsGranted.microphone && location.pathname !== '/permissions') {
      navigate('/permissions');
    }
  }, [user, location.pathname, navigate]);

  return (
    <AppContext.Provider value={{ 
      user, setUser, 
      contacts, setContacts, 
      logs, setLogs,
      isEmergencyActive, setEmergencyActive,
      checkTrialStatus
    }}>
      <div className="max-w-md mx-auto h-screen relative bg-slate-50 text-slate-900 overflow-hidden font-sans border-x border-slate-200 shadow-2xl">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/permissions" element={<PermissionsPage />} />
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/logs" element={<LogsPage />} />
            <Route path="/account" element={<AccountPage />} />
          </Route>
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/payment" element={<PaymentPage />} />
        </Routes>
      </div>
    </AppContext.Provider>
  );
};

export default App;
