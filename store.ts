
import { User, Contact, EmergencyLog, PlanType } from './types';
import { STORAGE_KEYS } from './constants';

export const saveUser = (user: User) => {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
};

export const getUser = (): User | null => {
  const data = localStorage.getItem(STORAGE_KEYS.USER);
  return data ? JSON.parse(data) : null;
};

export const saveContacts = (contacts: Contact[]) => {
  localStorage.setItem(STORAGE_KEYS.CONTACTS, JSON.stringify(contacts));
};

export const getContacts = (): Contact[] => {
  const data = localStorage.getItem(STORAGE_KEYS.CONTACTS);
  return data ? JSON.parse(data) : [];
};

export const saveLogs = (logs: EmergencyLog[]) => {
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
};

export const getLogs = (): EmergencyLog[] => {
  const data = localStorage.getItem(STORAGE_KEYS.LOGS);
  return data ? JSON.parse(data) : [];
};

export const clearAll = () => {
  localStorage.removeItem(STORAGE_KEYS.USER);
  localStorage.removeItem(STORAGE_KEYS.CONTACTS);
  localStorage.removeItem(STORAGE_KEYS.LOGS);
};

export const addLog = (log: EmergencyLog) => {
  const logs = getLogs();
  const updatedLogs = [log, ...logs].slice(0, 50); // Keep last 50
  saveLogs(updatedLogs);
};
