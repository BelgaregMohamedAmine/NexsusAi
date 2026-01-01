
import React, { useState } from 'react';
import { Search, Bell, ChevronDown, Menu, Info, AlertTriangle, CheckCircle, Trash2 } from 'lucide-react';
import { Notification } from '../types';

interface TopBarProps {
  onMenuClick: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ onMenuClick }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', title: 'Usage Alert', description: 'Token usage is at 85% of monthly limit.', type: 'alert', time: '12m ago', isRead: false },
    { id: '2', title: 'System Update', description: 'Nexus Core 2.5 successfully deployed.', type: 'success', time: '1h ago', isRead: true },
    { id: '3', title: 'New API Key', description: 'A new production key was generated.', type: 'info', time: '4h ago', isRead: false },
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="h-16 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-xl flex items-center justify-between px-4 md:px-8 sticky top-0 z-40 transition-all">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-xl transition-all"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="flex-1 max-w-lg hidden md:block">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-indigo-400 transition-colors" />
            <input
              type="text"
              placeholder="Search workspaces, deployments, or logs... (⌘K)"
              className="w-full bg-zinc-900/50 border border-zinc-800 text-sm py-2.5 pl-12 pr-4 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all placeholder:text-zinc-600"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-8">
        {/* Notification Bell */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-2 rounded-xl transition-all relative ${showNotifications ? 'bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-500/30' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}`}
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-indigo-600 text-[10px] font-black text-white flex items-center justify-center border-2 border-zinc-950 rounded-full animate-in zoom-in">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-4 w-80 md:w-96 bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl p-2 animate-in slide-in-from-top-4 duration-300 z-50 overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-zinc-800">
                <h3 className="text-sm font-bold text-white">Notifications</h3>
                <button 
                  onClick={() => setNotifications(notifications.map(n => ({...n, isRead: true})))}
                  className="text-[10px] text-indigo-400 font-bold uppercase hover:underline"
                >
                  Mark all read
                </button>
              </div>
              <div className="max-h-[400px] overflow-y-auto py-2">
                {notifications.length > 0 ? (
                  notifications.map((n) => (
                    <div key={n.id} className={`p-4 hover:bg-zinc-800/50 rounded-2xl transition-all cursor-pointer group flex items-start gap-4 ${!n.isRead ? 'bg-indigo-500/5' : ''}`}>
                      <div className={`mt-1 p-2 rounded-lg ${
                        n.type === 'alert' ? 'bg-rose-500/10 text-rose-500' : 
                        n.type === 'success' ? 'bg-emerald-500/10 text-emerald-500' : 
                        'bg-indigo-500/10 text-indigo-500'
                      }`}>
                        {n.type === 'alert' ? <AlertTriangle className="w-4 h-4" /> : n.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <Info className="w-4 h-4" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-zinc-100">{n.title}</h4>
                          <span className="text-[10px] text-zinc-600 font-medium">{n.time}</span>
                        </div>
                        <p className="text-xs text-zinc-500 mt-1 line-clamp-2">{n.description}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center">
                    <Trash2 className="w-10 h-10 text-zinc-800 mx-auto mb-2" />
                    <p className="text-sm text-zinc-600">All caught up!</p>
                  </div>
                )}
              </div>
              <button className="w-full py-3 text-center text-xs font-bold text-zinc-500 hover:text-white border-t border-zinc-800 transition-colors">
                View All Activity
              </button>
            </div>
          )}
        </div>

        <div className="h-8 w-px bg-zinc-900 hidden xs:block"></div>

        <button className="flex items-center gap-3 p-1 sm:pr-4 hover:bg-zinc-900 rounded-2xl transition-all border border-transparent hover:border-zinc-800 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white overflow-hidden flex-shrink-0 shadow-lg group-hover:shadow-indigo-500/20">
            <img src="https://picsum.photos/seed/user1/64/64" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="hidden sm:flex flex-col items-start">
            <span className="text-sm font-bold text-zinc-200 group-hover:text-white transition-colors">Alex Chen</span>
            <span className="text-[10px] text-zinc-600 uppercase tracking-widest font-black">Admin Level</span>
          </div>
          <ChevronDown className="w-4 h-4 text-zinc-700 hidden xs:block group-hover:text-zinc-500 transition-colors" />
        </button>
      </div>
    </header>
  );
};

export default TopBar;
