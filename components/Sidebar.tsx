
import React, { useState } from 'react';
import { 
  LayoutDashboard, MessageSquare, BarChart3, Settings as SettingsIcon, 
  Zap, ShieldCheck, HelpCircle, X, ChevronDown, Plus, ExternalLink, Database 
} from 'lucide-react';
import { ViewType, Workspace } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, onClose }) => {
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  
  const navItems = [
    { id: ViewType.DASHBOARD, icon: LayoutDashboard, label: 'Dashboard' },
    { id: ViewType.CHAT, icon: MessageSquare, label: 'Intelligence' },
    { id: ViewType.ANALYTICS, icon: BarChart3, label: 'Analytics' },
    { id: ViewType.DATA_MANAGEMENT, icon: Database, label: 'Data Hub' },
    { id: ViewType.SETTINGS, icon: SettingsIcon, label: 'Settings' },
  ];

  return (
    <aside className={`
      w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col h-screen fixed left-0 top-0 z-50
      transition-transform duration-300 ease-in-out
      lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="p-4 border-b border-zinc-900">
        <div className="flex items-center gap-3 px-2 mb-6">
          <div className="w-7 h-7 bg-indigo-600 rounded flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Zap className="text-white w-4 h-4 fill-current" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">NexusAI</span>
        </div>

        <button 
          onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
          className="w-full bg-zinc-900 border border-zinc-800/50 hover:bg-zinc-800 rounded-xl p-3 flex items-center justify-between transition-all group"
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center font-bold text-xs text-indigo-400 border border-zinc-700 group-hover:border-indigo-500/30 transition-colors flex-shrink-0">NX</div>
            <div className="text-left overflow-hidden">
              <p className="text-xs font-bold text-white truncate">Main Workspace</p>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Enterprise</p>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-zinc-600 transition-transform ${isWorkspaceOpen ? 'rotate-180' : ''}`} />
        </button>

        {isWorkspaceOpen && (
          <div className="mt-2 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="text-[9px] font-black text-zinc-600 uppercase tracking-[2px] px-3 py-2">Switch Workspace</div>
            <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-zinc-900 rounded-lg text-xs text-zinc-400 hover:text-white transition-colors">
              <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Staging Env
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-zinc-900 rounded-lg text-xs text-zinc-400 hover:text-white transition-colors">
              <Plus className="w-3 h-3" /> Create New
            </button>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        <div className="text-[9px] font-black text-zinc-700 uppercase tracking-[2px] px-4 mb-4">Platform</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-indigo-600/10 text-white shadow-sm ring-1 ring-indigo-500/20' 
                  : 'text-zinc-500 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-indigo-400' : 'group-hover:text-indigo-400'}`} />
              <span className="text-sm font-semibold">{item.label}</span>
              {isActive && <div className="ml-auto w-1 h-4 rounded-full bg-indigo-500 shadow-[0_0_8px_indigo]" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-900">
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl p-4 border border-zinc-800 relative overflow-hidden group cursor-pointer hover:border-zinc-700 transition-all">
          <div className="flex items-center gap-2 mb-2 text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">Trust Center</span>
          </div>
          <p className="text-[10px] text-zinc-500 leading-relaxed font-medium">
            Health: 100%. Ops: Stable.
          </p>
          <ExternalLink className="absolute top-2 right-2 w-3 h-3 text-zinc-700" />
        </div>
      </div>
      
      <button onClick={onClose} className="lg:hidden absolute top-4 right-[-50px] p-2 bg-zinc-900 rounded-xl text-white border border-zinc-800">
        <X className="w-6 h-6" />
      </button>
    </aside>
  );
};

export default Sidebar;
