import React from 'react';

interface Props {
  onTermsClick: () => void;
  onPrivacyClick: () => void;
}

const Footer: React.FC<Props> = ({ onTermsClick, onPrivacyClick }) => {
  return (
    <footer className="py-8 px-6 text-center border-t border-slate-100 bg-white">
      <div className="max-w-6xl mx-auto">
        <p className="text-slate-400 text-[9px] font-bold uppercase tracking-[0.2em] mb-3">
          © 2026 SoftSync Agency. Secure Software Solutions.
        </p>
        <div className="flex items-center justify-center gap-5">
          <button 
            onClick={onTermsClick}
            className="text-[9px] font-bold text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors"
          >
            Terms of Service
          </button>
          <div className="h-2 w-px bg-slate-200"></div>
          <button 
            onClick={onPrivacyClick}
            className="text-[9px] font-bold text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors"
          >
            Privacy Policy
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
