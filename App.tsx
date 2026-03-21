
import React, { useState, useEffect } from 'react';
import { License } from './models/types';
import LicenseList from './components/LicenseList';
import Login from './views/Login';
import PublicHome from './views/PublicHome';
import Documentation from './views/Documentation';
import LegalPage from './views/LegalPage';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [view, setView] = useState<'public' | 'login' | 'admin' | 'docs' | 'terms' | 'privacy'>('public');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [licenses, setLicenses] = useState<License[]>(() => {
    const saved = localStorage.getItem('ss_licenses');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ss_licenses', JSON.stringify(licenses));
  }, [licenses]);

  const addLicense = (newLicense: License) => {
    setLicenses([...licenses, newLicense]);
  };

  const deleteLicense = (id: string) => {
    setLicenses(licenses.filter(l => l.id !== id));
  };

  const toggleStatus = (id: string) => {
    setLicenses(licenses.map(l => 
      l.id === id ? { ...l, status: l.status === 'active' ? 'inactive' : 'active' } : l
    ));
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setView('admin');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setView('public');
  };

  // Public View
  if (view === 'public') {
    return (
      <PublicHome 
        onGenerate={addLicense} 
        onGoToLogin={() => setView('login')} 
        onGoToDocs={() => setView('docs')}
        onGoToTerms={() => setView('terms')}
        onGoToPrivacy={() => setView('privacy')}
      />
    );
  }

  // Legal Views
  if (view === 'terms' || view === 'privacy') {
    return (
      <LegalPage 
        type={view} 
        onBack={() => setView('public')} 
      />
    );
  }

  // Developer Documentation View
  if (view === 'docs') {
    return (
      <Documentation 
        onBack={() => setView('public')} 
        onGoToTerms={() => setView('terms')}
        onGoToPrivacy={() => setView('privacy')}
      />
    );
  }

  // Login View
  if (view === 'login') {
    return (
      <Login 
        onSuccess={handleLoginSuccess} 
        onCancel={() => setView('public')} 
      />
    );
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#fdfdfd] font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-[#fafafa] border-r border-slate-200/60 p-8 shrink-0 flex flex-col">
        <div className="flex items-center">
          <img 
            src="https://softsync.agency/img/softsync_logo.png" 
            alt="SoftSync Logo" 
            className="h-7 object-contain"
          />
        </div>

        <nav className="space-y-6 flex-1">
          {/* Management Section */}
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 px-2">Management</div>
            <div className="space-y-1">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50/50 text-blue-700 text-[13px] font-bold border border-blue-100/50 shadow-none transition-all">
                <i className="ri-layout-grid-line text-lg"></i>
                <span>Master Logs</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50/30 text-[13px] font-medium transition-all cursor-pointer">
                <i className="ri-bar-chart-2-line text-lg"></i>
                <span>Analytics</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50/30 text-[13px] font-medium transition-all cursor-pointer">
                <i className="ri-shield-flash-line text-lg"></i>
                <span>Security</span>
              </div>
            </div>
          </div>

          {/* System Section */}
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 px-2">System</div>
            <div className="space-y-1">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50/30 text-[13px] font-medium transition-all cursor-pointer">
                <i className="ri-settings-3-line text-lg"></i>
                <span>Agency Config</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50/30 text-[13px] font-medium transition-all cursor-pointer">
                <i className="ri-key-line text-lg"></i>
                <span>API Keys</span>
              </div>
            </div>
          </div>

          {/* Resources Section */}
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 px-2">Resources</div>
            <div className="space-y-1">
              <button 
                onClick={() => setView('docs')}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50/30 text-[13px] font-medium transition-all cursor-pointer"
              >
                <i className="ri-book-open-line text-lg"></i>
                <span>Documentation</span>
              </button>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50/30 text-[13px] font-medium transition-all cursor-pointer">
                <i className="ri-customer-service-2-line text-lg"></i>
                <span>Support</span>
              </div>
            </div>
          </div>
        </nav>

        <div className="mt-auto space-y-6 pt-8 border-t border-slate-100">
          <button 
            onClick={() => setView('public')}
            className="w-full flex items-center justify-between px-3 py-2 text-slate-500 hover:text-blue-600 transition-colors text-xs font-bold uppercase tracking-widest group"
          >
            <div className="flex items-center gap-2">
              <i className="ri-share-box-line text-base"></i>
              <span>Public Portal</span>
            </div>
            <i className="ri-arrow-right-s-line opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all"></i>
          </button>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-rose-500 hover:text-rose-600 transition-colors text-xs font-bold uppercase tracking-widest"
          >
            <i className="ri-shut-down-line text-base"></i>
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto max-h-screen">
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded uppercase">Authenticated</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">License Management</h2>
            <p className="text-slate-500">Oversee all active software distributions and issued keys.</p>
          </div>
        </header>

        <div className="max-w-6xl mb-20">
          <LicenseList 
            licenses={licenses} 
            onDelete={deleteLicense} 
            onToggleStatus={toggleStatus} 
          />
        </div>

      </main>
    </div>
  );
};

export default App;