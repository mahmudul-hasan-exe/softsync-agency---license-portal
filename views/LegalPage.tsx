import React, { useState } from 'react';

interface Props {
  type: 'terms' | 'privacy';
  onBack: () => void;
}

const LegalPage: React.FC<Props> = ({ type, onBack }) => {
  const [activeTab, setActiveTab] = useState<'terms' | 'privacy'>(type);
  const isTerms = activeTab === 'terms';
  
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Navigation Header */}
      <nav className="px-6 py-3 flex items-center justify-between sticky top-0 bg-white z-50 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <img 
            src="https://softsync.agency/img/softsync_logo.png" 
            alt="SoftSync Logo" 
            className="h-7 object-contain"
          />
          <div className="h-4 w-px bg-slate-200"></div>
          <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase">Legal & Compliance</span>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600 uppercase tracking-widest transition-all group"
        >
          <i className="ri-arrow-left-line text-lg group-hover:-translate-x-1 transition-transform"></i>
          Back to Portal
        </button>
      </nav>

      <div className="flex flex-1">
        {/* Sidebar Switcher (Docs style) */}
        <aside className="hidden md:block w-72 bg-[#fafafa] border-r border-slate-200/60 p-8 shrink-0">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Legal Documents</div>
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('terms')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-bold ${
                activeTab === 'terms' 
                ? 'bg-blue-50/50 text-blue-700 border border-blue-100/50' 
                : 'text-slate-500 hover:text-blue-600'
              }`}
            >
              <i className="ri-article-line"></i>
              Terms of Service
            </button>
            <button 
              onClick={() => setActiveTab('privacy')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-bold ${
                activeTab === 'privacy' 
                ? 'bg-blue-50/50 text-blue-700 border border-blue-100/50' 
                : 'text-slate-500 hover:text-blue-600'
              }`}
            >
              <i className="ri-shield-user-line"></i>
              Privacy Policy
            </button>
          </nav>

          <div className="mt-12 p-6 bg-white border border-slate-200/60 rounded-2xl">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Support</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
              Facing legal or compliance issues? Contact our compliance department.
            </p>
            <button className="text-[11px] font-bold text-blue-600 hover:underline block mb-6">hello@softsync.agency</button>
            
            <div className="pt-6 border-t border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400">
                <i className="ri-shield-check-line text-lg"></i>
              </div>
              <div>
                <p className="text-[9px] font-bold text-slate-900 uppercase tracking-wider">Certified Protocol</p>
                <p className="text-[9px] text-slate-400 font-medium">March 21, 2026 Update</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 px-8 md:px-20 py-16 overflow-y-auto">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Official Protocol v2.5
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
              {isTerms ? 'Terms of Service' : 'Privacy Policy'}
            </h1>
            <p className="text-slate-500 font-medium mb-12">
              {isTerms 
                ? 'Legal agreement between your agency and SoftSync R&D.' 
                : 'How we manage and protect data across the SoftSync ecosystem.'
              }
            </p>
            
            <div className="space-y-12">
              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-slate-200"></span>
                  <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">01. Core Agreement</h2>
                </div>
                <div className="text-slate-600 leading-[1.8] space-y-4 text-base">
                  <p>
                    By accessing SoftSync (the "Platform"), you, as an authorized agency representative, 
                    enter into a legally binding agreement. This service provides cryptographic 
                    protection for binary distributions.
                  </p>
                  <p>
                    SoftSync is designed exclusively for technical developers and distribution 
                    agencies. No individual without an authorized access key should interact 
                    with the binary verification layer.
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-slate-200"></span>
                  <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">02. Technical Compliance</h2>
                </div>
                <div className="text-slate-600 leading-[1.8] space-y-4 text-base">
                  <p>
                    Users must provide accurate Package IDs and Bundle Identifiers. Our system 
                    generates keys that are uniquely tied to these identifiers. 
                  </p>
                  <p>
                    {isTerms 
                      ? 'Distribution of keys outside the registered package environment is strictly prohibited and will result in immediate license suspension.' 
                      : 'Our data protection layer ensures that no personal telemetry is collected. We strictly monitor API request volume and license status only.'
                    }
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-px bg-slate-200"></span>
                  <h2 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">03. Security & Termination</h2>
                </div>
                <div className="text-slate-600 leading-[1.8] space-y-4 text-base">
                  <p>
                    SoftSync reserves the right to terminate access to any license key found to be 
                    involved in unauthorized cracking or reverse engineering attempts.
                  </p>
                  <p>
                    {isTerms 
                      ? 'All legal disputes shall be settled under the jurisdiction where SoftSync R&D is registered.' 
                      : 'All data is stored in ISO 27001 compliant data centers with end-to-end encryption.'
                    }
                  </p>
                </div>
              </section>

              <div className="pt-20"></div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LegalPage;
