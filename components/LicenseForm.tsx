import React, { useState } from 'react';
import { License } from '../models/types';
import { Android, Apple, Flutter } from '../components/Icons';

interface Props {
 onSubmit: (license: License) => void;
}

const LicenseForm: React.FC<Props> = ({ onSubmit }) => {
 const [clientName, setClientName] = useState('');
 const [androidIdentifier, setAndroidIdentifier] = useState('');
 const [iosIdentifier, setIosIdentifier] = useState('');
 const [platform, setPlatform] = useState<'android' | 'ios' | 'both'>('android');

 const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  
  // Construct a display name for the package name field
  let combinedName = '';
  if (platform === 'android') combinedName = androidIdentifier;
  else if (platform === 'ios') combinedName = iosIdentifier;
  else combinedName = `${androidIdentifier} | ${iosIdentifier}`;

  const newLicense: License = {
   id: Math.random().toString(36).substring(2, 11),
   clientName,
   packageName: combinedName,
   androidIdentifier: platform !== 'ios' ? androidIdentifier : undefined,
   iosIdentifier: platform !== 'android' ? iosIdentifier : undefined,
   platform,
   status: 'active',
   createdAt: new Date().toISOString(),
   secretKey: `SS_${Math.random().toString(36).substring(2, 15).toUpperCase()}_${Date.now().toString(36)}`,
  };

  onSubmit(newLicense);
  setClientName('');
  setAndroidIdentifier('');
  setIosIdentifier('');
  setPlatform('android');
 };

 return (
  <form onSubmit={handleSubmit} className="space-y-6">
   {/* 1. Client Name */}
   <div className="space-y-2">
    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Client/Owner Name</label>
    <div className="relative">
     <i className="ri-user-line absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400"></i>
     <input 
      required
      type="text" 
      value={clientName}
      onChange={(e) => setClientName(e.target.value)}
      placeholder="e.g. Acme Corporation"
      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition "
     />
    </div>
   </div>

   {/* 2. Identifier Inputs (Android & iOS) */}
   <div className="space-y-4">
    {(platform === 'android' || platform === 'both') && (
     <div className="space-y-2 animate-in fade-in slide-in-from-top-1 duration-300">
      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Android Package Name</label>
      <div className="relative">
       <Android className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2" />
       <input 
        required
        type="text" 
        value={androidIdentifier}
        onChange={(e) => setAndroidIdentifier(e.target.value)}
        placeholder="com.company.app"
        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition font-mono "
       />
      </div>
     </div>
    )}

    {(platform === 'ios' || platform === 'both') && (
     <div className="space-y-2 animate-in fade-in slide-in-from-top-1 duration-300">
      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">iOS Bundle ID</label>
      <div className="relative">
       <Apple className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 fill-slate-400" />
       <input 
        required
        type="text" 
        value={iosIdentifier}
        onChange={(e) => setIosIdentifier(e.target.value)}
        placeholder="com.company.bundle"
        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition font-mono "
       />
      </div>
     </div>
    )}
   </div>

   {/* 3. Target Platform Selection */}
   <div className="space-y-2 pt-2 border-t border-slate-100">
    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Target Platform</label>
     <div className="grid grid-cols-3 gap-3">
      {[
       { id: 'android', label: 'Android', icon: <Android className="w-6 h-6" /> },
       { id: 'ios', label: 'iOS', icon: <Apple className="w-6 h-6 fill-current" /> },
       { id: 'both', label: 'Both', icon: <i className="ri-stack-line text-2xl"></i> }
      ].map((opt) => (
       <button
        key={opt.id}
        type="button"
        onClick={() => setPlatform(opt.id as any)}
        className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${
         platform === opt.id 
         ? 'bg-blue-50 border-blue-600 text-blue-600 ring-1 ring-blue-600' 
         : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
        }`}
       >
        {opt.icon}
        <span className="text-[10px] font-bold uppercase">{opt.label}</span>
       </button>
      ))}
     </div>
   </div>

   <button 
    type="submit"
    className="group relative w-full bg-slate-900 hover:bg-blue-600 text-white font-bold py-5 rounded-2xl transition-all hover:-600/20 active:scale-[0.98] overflow-hidden"
   >
    <div className="flex items-center justify-center gap-2 relative z-10">
     <i className="ri-key-2-line text-xl"></i>
     <span>Generate Secure Access Key</span>
    </div>
    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
   </button>
   
   <p className="text-[10px] text-center text-slate-400 italic">
    By clicking generate, you agree to SoftSync's Software Usage Policy.
   </p>
  </form>
 );
};

export default LicenseForm;
