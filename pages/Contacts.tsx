
import React, { useState } from 'react';
import { useApp } from '../App';
import { Contact, ContactRole } from '../types';

const ContactsPage: React.FC = () => {
  const { contacts, setContacts } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newRole, setNewRole] = useState<ContactRole>(ContactRole.OTHER);

  const addContact = () => {
    if (!newName || !newPhone) return;
    const newContact: Contact = {
      id: Math.random().toString(36).substr(2, 9),
      name: newName,
      phone: newPhone,
      role: newRole
    };
    setContacts([...contacts, newContact]);
    setNewName('');
    setNewPhone('');
    setShowAdd(false);
  };

  const removeContact = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  return (
    <div className="p-6 pb-24 h-full bg-slate-50">
      <div className="mb-8 flex justify-between items-end pt-4">
        <div>
          <h1 className="text-3xl font-black italic tracking-tighter text-slate-900 leading-none">TRUSTED CIRCLE.</h1>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Verified Response Network</p>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="w-14 h-14 rounded-[1.5rem] bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-100 active:scale-90 transition-transform"
        >
          <i className="fa-solid fa-plus text-xl"></i>
        </button>
      </div>

      {contacts.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-[2.5rem] p-16 text-center shadow-sm">
          <i className="fa-solid fa-users-slash text-5xl text-slate-100 mb-6"></i>
          <p className="text-slate-300 font-black text-[10px] uppercase tracking-widest">Deployment Empty</p>
        </div>
      ) : (
        <div className="space-y-4">
          {contacts.map(contact => (
            <div key={contact.id} className="bg-white p-5 rounded-[2.5rem] border border-slate-200 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black italic text-xl shadow-sm ${contact.role === ContactRole.PRIMARY ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'}`}>
                  {contact.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-black text-slate-900 flex items-center gap-2 italic tracking-tight">
                    {contact.name}
                    {contact.role === ContactRole.PRIMARY && <span className="bg-rose-50 text-rose-600 text-[8px] px-2 py-0.5 rounded-full uppercase font-black border border-rose-100">Primary</span>}
                  </h4>
                  <p className="text-slate-400 text-xs font-bold font-mono tracking-tighter mt-1">{contact.phone}</p>
                </div>
              </div>
              <button onClick={() => removeContact(contact.id)} className="text-slate-200 hover:text-rose-500 p-3 active:scale-90 transition-all">
                <i className="fa-solid fa-trash-can"></i>
              </button>
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-[110] bg-slate-900/40 backdrop-blur-sm flex items-end">
          <div className="w-full bg-white rounded-t-[3rem] p-10 space-y-8 animate-slide-up shadow-[0_-20px_80px_rgba(0,0,0,0.1)] border-t border-slate-100">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-black italic tracking-tighter text-slate-900">ADD CONTACT.</h3>
              <button onClick={() => setShowAdd(false)} className="bg-slate-50 w-10 h-10 rounded-full text-slate-400 flex items-center justify-center"><i className="fa-solid fa-xmark"></i></button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Identity Name</label>
                <input 
                  placeholder="e.g. Rahul Sharma" 
                  value={newName} 
                  onChange={e => setNewName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-900 font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Communication Link</label>
                <input 
                  placeholder="+91 00000 00000" 
                  value={newPhone} 
                  onChange={e => setNewPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-900 font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Response Authorization</label>
                <select 
                  value={newRole} 
                  onChange={e => setNewRole(e.target.value as ContactRole)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-900 font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
                >
                  <option value={ContactRole.PRIMARY}>Primary (Authority)</option>
                  <option value={ContactRole.SECONDARY}>Secondary Support</option>
                  <option value={ContactRole.OTHER}>External Circle</option>
                </select>
              </div>
            </div>

            <button 
              onClick={addContact}
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black italic tracking-tighter text-lg shadow-xl shadow-slate-200 active:scale-95 transition-all"
            >
              SAVE TO CIRCLE
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactsPage;
