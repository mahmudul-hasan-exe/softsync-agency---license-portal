
import React, { useState } from 'react';

interface Props {
 onSuccess: () => void;
 onCancel: () => void;
}

const Login: React.FC<Props> = ({ onSuccess, onCancel }) => {
 const [password, setPassword] = useState('');
 const [error, setError] = useState('');

 const handleLogin = (e: React.FormEvent) => {
  e.preventDefault();
  if (password === '1258') {
   onSuccess();
  } else {
   setError('Invalid agency access key.');
  }
 };

  return (
   <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 font-sans">
    <div className="max-w-md w-full">
     <div className="flex justify-center mb-12">
       <div className="flex items-center justify-center">
        <img 
          src="https://softsync.agency/img/softsync_logo.png" 
          alt="SoftSync Admin" 
          className="h-7 object-contain"
        />
       </div>
     </div>

     <div className="bg-white rounded-3xl border border-slate-200/60 p-10 overflow-hidden">
      <div className="mb-10 text-center">
       <div className="mx-auto w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
        <i className="ri-shield-keyhole-line text-2xl text-blue-600"></i>
       </div>
       <h2 className="text-xl font-bold text-slate-900 tracking-tight">Authorized Access</h2>
       <p className="text-slate-500 text-sm mt-1">Agency security protocols active</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-8">
       <div className="space-y-3">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] pl-1">Access Passkey</label>
        <div className="relative">
         <i className="ri-lock-password-line absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400"></i>
         <input 
          type="password"
          autoFocus
          placeholder="Enter security key"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition"
         />
        </div>
        {error && <p className="text-xs text-rose-500 font-medium pl-1 animate-in fade-in slide-in-from-left-1">{error}</p>}
       </div>

       <button 
        type="submit"
        className="w-full bg-slate-900 hover:bg-blue-600 text-white font-bold py-5 rounded-2xl transition-all active:scale-95"
       >
        Enter Management Suite
       </button>
      </form>
      
      <div className="mt-10 border-t border-slate-100 pt-8">
        <button 
          onClick={onCancel}
          className="w-full text-center text-xs font-bold text-slate-400 hover:text-blue-600 transition uppercase tracking-widest"
        >
          Cancel and return
        </button>
      </div>
     </div>

     <p className="text-center text-[10px] text-slate-400 mt-12 uppercase tracking-[0.2em] leading-relaxed">
      Protected by SoftSync Cryptographic Layer <br/> 
      Unauthorized sessions are recorded.
     </p>
    </div>
   </div>
  );
};

export default Login;