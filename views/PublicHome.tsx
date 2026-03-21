import React, { useState } from 'react';
import { License } from '../models/types';
import LicenseForm from '../components/LicenseForm';
import { Android, Apple } from './Icons';

interface Props {
  onGenerate: (license: License) => void;
  onGoToLogin: () => void;
  onGoToDocs: () => void;
  onGoToTerms: () => void;
  onGoToPrivacy: () => void;
}

import Footer from '../components/Footer';

const PublicHome: React.FC<Props> = ({ onGenerate, onGoToLogin, onGoToDocs, onGoToTerms, onGoToPrivacy }) => {
 const [lastGenerated, setLastGenerated] = useState<License | null>(null);
 const [copied, setCopied] = useState(false);

 const handleGenerate = (license: License) => {
  onGenerate(license);
  setLastGenerated(license);
  setCopied(false);
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
 };

 const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
  setCopied(true);
  setTimeout(() => setCopied(false), 2000);
 };

 return (
  <div className="min-h-screen bg-white">
   {/* Navigation */}
   <nav className="px-6 py-3 flex items-center justify-between sticky top-0 bg-white z-50 border-b border-slate-100">
     <div className="flex items-center">
      <img 
        src="https://softsync.agency/img/softsync_logo.png" 
        alt="SoftSync Logo" 
        className="h-7 object-contain"
      />
     </div>
    <div className="flex items-center gap-6">
     <button 
      onClick={onGoToDocs}
      className="text-xs font-semibold text-slate-500 hover:text-blue-600 transition flex items-center gap-2"
     >
      <i className="ri-book-open-line text-lg"></i>
      Dev Documentation
     </button>
     <div className="h-4 w-px bg-slate-200"></div>
     <button 
      onClick={onGoToLogin}
      className="flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition"
     >
      <i className="ri-user-line text-lg"></i>
      Agency Login
     </button>
    </div>
   </nav>

   {/* Hero */}
    <header className="relative pt-32 pb-24 px-6 bg-[#fafafa] border-b border-slate-200/60">
     <div className="max-w-4xl mx-auto text-center">
     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
      <i className="ri-sparkling-2-line"></i>
      Software Protection Protocol
     </div>
     <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
      Secure Your Source Code <br/>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-600">Instantly.</span>
     </h1>
     <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
      Protect your intellectual property from unauthorized distribution. 
      Generate a unique package-locked license key for your application in seconds.
     </p>
    </div>

    {/* Form Section */}
     <div className="max-w-xl mx-auto mt-16">
      <div className="bg-white p-10 rounded-3xl border border-slate-200/60">
       <div className="flex items-center gap-3 justify-center mb-8">
        <div className="w-8 h-px bg-slate-200"></div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">License Registration</h3>
        <div className="w-8 h-px bg-slate-200"></div>
       </div>
       <LicenseForm onSubmit={handleGenerate} />
      </div>
     </div>
   </header>

   {/* Success Modal/View */}
   {lastGenerated && (
    <section className="max-w-2xl mx-auto px-6 pb-24">
     <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-6">
       <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white">
         <i className="ri-shield-check-line text-3xl"></i>
        </div>
        <div>
         <h4 className="text-xl font-bold text-emerald-900">License Generated Successfully</h4>
         <div className="text-emerald-700/70 text-sm space-y-1 mt-1">
          {lastGenerated.androidIdentifier && (
           <div className="flex items-center gap-1.5">
            <Android className="w-3 h-3" />
            <span className="font-bold">Android:</span> {lastGenerated.androidIdentifier}
           </div>
          )}
          {lastGenerated.iosIdentifier && (
           <div className="flex items-center gap-1.5">
            <Apple className="w-3 h-3 fill-emerald-700/70" />
            <span className="font-bold">iOS:</span> {lastGenerated.iosIdentifier}
           </div>
          )}
         </div>
        </div>
       </div>
       <div className="flex gap-2">
        {lastGenerated.platform === 'android' && (
         <Android className="w-6 h-6" title="Android" />
        )}
        {lastGenerated.platform === 'ios' && (
         <Apple className="w-6 h-6 fill-emerald-600" title="iOS" />
        )}
        {lastGenerated.platform === 'both' && (
         <i className="ri-stack-line text-2xl text-emerald-600" title="Universal"></i>
        )}
       </div>
      </div>

      <div className="space-y-4">
       <div>
        <div className="flex justify-between items-center mb-1">
         <label className="text-[10px] font-bold text-emerald-800/50 uppercase tracking-widest">Your Private Secret Key</label>
         {copied && <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1 animate-pulse"><i className="ri-check-line"></i> Copied to Clipboard</span>}
        </div>
        <div 
         onClick={() => copyToClipboard(lastGenerated.secretKey)}
         className="mt-1 p-4 bg-white rounded-2xl border border-emerald-200 font-mono text-sm break-all text-emerald-700 cursor-pointer hover:border-emerald-400 hover: transition-all active:scale-[0.99] relative group overflow-hidden"
         title="Click to copy key"
        >
         {lastGenerated.secretKey}
         <div className="absolute inset-0 bg-emerald-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
       </div>
       <p className="text-xs text-emerald-600/80 italic">
        * Note: To integrate this into your code, please contact our support team for the Protection SDK.
       </p>
      </div>
     </div>
    </section>
   )}

   {/* Features */}
   <section className="bg-white py-32 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="grid md:grid-cols-3 gap-12">
      <div>
       <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 flex items-center justify-center mb-6">
        <i className="ri-lock-2-line text-2xl text-blue-600"></i>
       </div>
       <h4 className="text-lg font-bold text-slate-800 mb-3">Package-Level Locking</h4>
       <p className="text-slate-500 text-sm leading-relaxed">
        App termination occurs automatically if the runtime package name doesn't match the licensed identifier.
       </p>
      </div>
      <div>
       <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 flex items-center justify-center mb-6">
        <i className="ri-shield-keyhole-line text-2xl text-blue-600"></i>
       </div>
       <h4 className="text-lg font-bold text-slate-800 mb-3">Obfuscated Verification</h4>
       <p className="text-slate-500 text-sm leading-relaxed">
        Deeply integrated verification logic that is difficult for casual crackers to bypass or patch.
       </p>
      </div>
      <div>
       <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 flex items-center justify-center mb-6">
        <i className="ri-global-line text-2xl text-blue-600"></i>
       </div>
       <h4 className="text-lg font-bold text-slate-800 mb-3">Cross-Platform Support</h4>
       <p className="text-slate-500 text-sm leading-relaxed">
        Protection logic available for Android, iOS, Flutter, and React Native source code.
       </p>
      </div>
     </div>
    </div>
   </section>

    <Footer onTermsClick={onGoToTerms} onPrivacyClick={onGoToPrivacy} />
   </div>
  );
};

export default PublicHome;
