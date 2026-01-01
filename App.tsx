
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './components/Dashboard';
import ChatPanel from './components/ChatPanel';
import Analytics from './components/Analytics';
import Settings from './components/Settings';
import Auth from './components/Auth';
import DataManagement from './components/DataManagement';
import { HelpCircle, Sparkles, X } from 'lucide-react';
import { ViewType, DataRecord } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAppLoading, setIsAppLoading] = useState(true);
  const [showHelp, setShowHelp] = useState(false);
  const [analysisContext, setAnalysisContext] = useState<DataRecord[] | undefined>(undefined);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAppLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = () => {
    setIsAppLoading(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      setIsAppLoading(false);
    }, 800);
  };

  const handleAnalyzeData = (data: DataRecord[]) => {
    setAnalysisContext(data);
    setCurrentView(ViewType.CHAT);
  };

  if (isAppLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-indigo-600 rounded-[20px] flex items-center justify-center animate-bounce shadow-2xl shadow-indigo-500/30 mb-8 border border-white/10">
          <Sparkles className="text-white w-8 h-8 fill-current" />
        </div>
        <div className="w-48 h-1 bg-zinc-900 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 w-1/2 animate-[loading_1.5s_ease-in-out_infinite] rounded-full shadow-[0_0_10px_indigo]"></div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case ViewType.DASHBOARD: return <Dashboard />;
      case ViewType.CHAT: return <ChatPanel initialContext={analysisContext} />;
      case ViewType.ANALYTICS: return <Analytics />;
      case ViewType.DATA_MANAGEMENT: return <DataManagement onAnalyze={handleAnalyzeData} />;
      case ViewType.SETTINGS: return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 selection:bg-indigo-500/30 overflow-x-hidden text-zinc-100 font-inter">
      <Sidebar 
        currentView={currentView} 
        setView={(v) => { 
          setCurrentView(v); 
          setIsSidebarOpen(false); 
          if (v !== ViewType.CHAT) setAnalysisContext(undefined); 
        }} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-xl z-40 lg:hidden animate-in fade-in duration-500"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="flex flex-col min-h-screen lg:pl-64 transition-all duration-500">
        <TopBar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 w-full max-w-[1800px] mx-auto relative">
          {renderContent()}
        </main>
      </div>

      {/* Global Help Toggle */}
      <button 
        onClick={() => setShowHelp(!showHelp)}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-indigo-600 text-white rounded-[18px] flex items-center justify-center shadow-2xl shadow-indigo-500/40 hover:scale-110 active:scale-95 transition-all border border-white/10"
      >
        {showHelp ? <X className="w-6 h-6" /> : <HelpCircle className="w-6 h-6" />}
      </button>

      {showHelp && (
        <div className="fixed bottom-24 right-8 w-80 bg-zinc-900 border border-zinc-800 rounded-[32px] p-6 shadow-2xl animate-in slide-in-from-bottom-4 duration-300 z-50 backdrop-blur-xl">
           <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                 <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest">Nexus Guide</h4>
                <p className="text-[10px] text-zinc-500 font-bold uppercase">Enterprise Assistance</p>
              </div>
           </div>
           <div className="space-y-4">
              <button 
                onClick={() => { setCurrentView(ViewType.CHAT); setShowHelp(false); }}
                className="w-full text-left p-4 bg-zinc-950 border border-zinc-800 rounded-2xl hover:border-indigo-500/30 transition-all group"
              >
                <p className="text-xs font-bold text-zinc-200 group-hover:text-indigo-400">Ask Intelligence Core</p>
                <p className="text-[10px] text-zinc-500 mt-1">Get instant answers about infrastructure.</p>
              </button>
              <button 
                onClick={() => { setCurrentView(ViewType.DATA_MANAGEMENT); setShowHelp(false); }}
                className="w-full text-left p-4 bg-zinc-950 border border-zinc-800 rounded-2xl hover:border-indigo-500/30 transition-all group"
              >
                <p className="text-xs font-bold text-zinc-200 group-hover:text-indigo-400">Ingest New Dataset</p>
                <p className="text-[10px] text-zinc-500 mt-1">Update operational telemetry lakes.</p>
              </button>
           </div>
        </div>
      )}
      
      {/* Dynamic Background Elements */}
      <div className="fixed top-[-300px] left-[-200px] w-[800px] h-[800px] bg-indigo-600/[0.03] rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="fixed bottom-[-300px] right-[-200px] w-[800px] h-[800px] bg-purple-600/[0.03] rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse delay-1000"></div>
      
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default App;
