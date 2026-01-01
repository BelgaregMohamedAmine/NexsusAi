
import React, { useState } from 'react';
import { User, Shield, CreditCard, Key, Bell, Globe, Check } from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="p-4 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Account Settings</h1>
        <p className="text-zinc-500">Manage your account preferences and secure your enterprise workspace.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 flex flex-row lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'bg-zinc-900 text-white border border-zinc-800' 
                    : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-indigo-400' : ''}`} />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 max-w-3xl bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6 md:p-8">
          {activeTab === 'profile' && (
            <div className="space-y-8">
              <div className="flex items-center gap-6 pb-8 border-b border-zinc-800">
                <div className="w-20 h-20 rounded-2xl overflow-hidden relative group">
                  <img src="https://picsum.photos/seed/user1/200/200" alt="Avatar" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer text-[10px] text-white font-bold uppercase">Change</div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Profile Photo</h3>
                  <p className="text-sm text-zinc-500">Min 200x200px, PNG or JPG.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Full Name</label>
                  <input type="text" defaultValue="Alex Chen" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-indigo-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Job Title</label>
                  <input type="text" defaultValue="Lead AI Architect" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-indigo-500 outline-none" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Email Address</label>
                  <div className="flex items-center gap-2">
                    <input type="email" defaultValue="alex.chen@nexusai.com" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-sm text-white opacity-50 cursor-not-allowed" disabled />
                    <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase px-2 py-1 rounded">Verified</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button className="px-6 py-2.5 rounded-xl text-sm font-bold text-zinc-400 hover:text-white transition-colors">Cancel</button>
                <button className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/20">Save Changes</button>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Production Keys</h3>
                  <p className="text-sm text-zinc-500">Keys used to authenticate with Nexus Intelligence Engine.</p>
                </div>
                <button className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-xl text-xs font-bold border border-zinc-700">Create New Key</button>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Main API Key', key: 'nx_live_••••••••••••••••3a9d', lastUsed: '2 mins ago' },
                  { name: 'Staging Environment', key: 'nx_test_••••••••••••••••7f2c', lastUsed: '4 hours ago' }
                ].map((k, i) => (
                  <div key={i} className="bg-zinc-950 border border-zinc-800 p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-zinc-200">{k.name}</h4>
                      <code className="text-xs text-zinc-500 font-mono mt-1 block">{k.key}</code>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-zinc-600 font-bold uppercase block mb-1">Last used {k.lastUsed}</span>
                      <button className="text-rose-500 text-[10px] font-bold uppercase hover:underline">Revoke</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
               <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white relative overflow-hidden">
                 <div className="relative z-10">
                   <span className="text-xs font-bold uppercase tracking-widest opacity-80">Current Plan</span>
                   <h2 className="text-4xl font-black mt-2 mb-6 tracking-tight">Enterprise Plus</h2>
                   <div className="flex items-center gap-6">
                     <div>
                       <div className="text-[10px] uppercase font-bold opacity-60">Next Payment</div>
                       <div className="text-lg font-bold">Oct 12, 2024</div>
                     </div>
                     <div className="h-10 w-px bg-white/20"></div>
                     <div>
                       <div className="text-[10px] uppercase font-bold opacity-60">Amount Due</div>
                       <div className="text-lg font-bold">$1,250.00</div>
                     </div>
                   </div>
                 </div>
                 <Globe className="absolute top-[-20px] right-[-20px] w-64 h-64 text-white/5" />
               </div>

               <div className="space-y-4 pt-4">
                 <h4 className="text-sm font-bold text-white uppercase tracking-wider">Payment Method</h4>
                 <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-2xl flex items-center justify-between">
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-8 bg-zinc-900 rounded border border-zinc-800 flex items-center justify-center font-bold text-[10px] text-white italic">VISA</div>
                     <div>
                       <p className="text-sm font-bold text-zinc-200">Visa ending in 4242</p>
                       <p className="text-xs text-zinc-500">Expires 12/28</p>
                     </div>
                   </div>
                   <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300">Update</button>
                 </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
