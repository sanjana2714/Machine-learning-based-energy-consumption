import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import Analytics from './components/Analytics';
import Forecasting from './components/Forecasting';
import Predictor from './components/Predictor';
import Landing from './components/Landing';

function App() {
  const [view, setView] = useState('landing');
  const [activePage, setActivePage] = useState('overview');

  const renderPage = () => {
    switch (activePage) {
      case 'overview': return <Overview setActivePage={setActivePage} />;
      case 'eda': return <Analytics />;
      case 'forecasting': return <Forecasting setActivePage={setActivePage} />;
      case 'interactive': return <Predictor />;
      default: return <Overview setActivePage={setActivePage} />;
    }
  };

  if (view === 'landing') {
    return <Landing onStart={() => setView('dashboard')} setActivePage={setActivePage} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Sidebar activePage={activePage} setActivePage={setActivePage} setView={setView} />

      <main className="flex-1 p-8 lg:p-12 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Top Bar / Breadcrumb */}
          <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Project</span>
            <span className="opacity-50">/</span>
            <span className="text-indigo-600">{activePage.replace('_', ' ')}</span>
          </div>

          {/* Page Content */}
          <div className="animate-in fade-in duration-500">
            {renderPage()}
          </div>

          {/* Footer */}
          <footer className="pt-12 border-t border-slate-200">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-slate-400">
              <p className="text-xs font-medium">© 2026 EnergyForecast AI. All Rights Reserved.</p>
              <div className="flex space-x-6 text-[10px] font-bold uppercase tracking-widest">
                <a href="#" className="hover:text-indigo-600 transition-colors">Documentation</a>
                <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
                <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
