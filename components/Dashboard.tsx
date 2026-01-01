
import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Users, Cpu, Activity, ArrowUpRight, ShieldCheck, Zap, History, Globe, Layers, Coffee, Music, GlassWater, Star } from 'lucide-react';
import { generateDashboardInsights } from '../services/geminiService';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, LineChart, Line, CartesianGrid, BarChart, Bar } from 'recharts';

const satisfactionData = [
  { day: 'Mon', resto: 8.2, anim: 7.5, bar: 9.0 },
  { day: 'Tue', resto: 7.8, anim: 8.1, bar: 8.5 },
  { day: 'Wed', resto: 8.5, anim: 8.8, bar: 7.9 },
  { day: 'Thu', resto: 9.1, anim: 8.4, bar: 8.8 },
  { day: 'Fri', resto: 8.9, anim: 9.2, bar: 9.5 },
  { day: 'Sat', resto: 9.5, anim: 9.8, bar: 9.8 },
  { day: 'Sun', resto: 9.2, anim: 9.0, bar: 9.2 },
];

const MetricCard: React.FC<{ label: string; value: string; change: number; icon: any }> = ({ label, value, change, icon: Icon }) => (
  <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-[32px] hover:border-indigo-500/30 transition-all duration-500 group relative overflow-hidden">
    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
      <Icon className="w-16 h-16" />
    </div>
    <div className="flex justify-between items-start mb-6 relative z-10">
      <div className="p-3 bg-zinc-900 rounded-2xl border border-zinc-800 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
        <Icon className="w-6 h-6" />
      </div>
      <div className={`flex items-center text-[10px] font-black uppercase tracking-widest px-2.5 py-1.5 rounded-xl border ${change >= 0 ? 'text-emerald-400 bg-emerald-400/5 border-emerald-500/20' : 'text-rose-400 bg-rose-400/5 border-rose-500/20'}`}>
        {change >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
        {Math.abs(change)}%
      </div>
    </div>
    <div className="relative z-10">
      <h3 className="text-zinc-500 text-[10px] font-black uppercase tracking-[2px] mb-2">{label}</h3>
      <p className="text-3xl font-bold text-white tracking-tighter">{value}</p>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const [insights, setInsights] = useState<{ summary: string; metrics: any[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const data = await generateDashboardInsights();
        setInsights(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchInsights();
  }, []);

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-500 font-black uppercase tracking-[4px] text-[10px]">
            <Star className="w-3 h-3" /> Resort Pulse v4.2
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">Hospitality Dashboard</h1>
        </div>
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3.5 rounded-2xl font-black text-[11px] uppercase tracking-[2px] transition-all shadow-xl shadow-indigo-500/20 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> Live Performance
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard label="Average Rating" value="9.2/10" change={1.4} icon={Star} />
        <MetricCard label="Guest Capacity" value="94%" change={5.2} icon={Users} />
        <MetricCard label="Restoration Score" value="8.8" change={2.1} icon={Coffee} />
        <MetricCard label="Bar Performance" value="9.5" change={0.8} icon={GlassWater} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <div className="bg-zinc-950 border border-zinc-900 rounded-[40px] p-8 overflow-hidden relative group shadow-2xl shadow-black/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">Satisfaction Curves</h2>
                <p className="text-xs text-zinc-500 font-medium mt-1">Daily rating fluctuations across primary service stacks.</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_8px_indigo]"></div>
                  <span className="text-[10px] font-black uppercase text-zinc-400">Bar</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_emerald]"></div>
                  <span className="text-[10px] font-black uppercase text-zinc-400">Resto</span>
                </div>
              </div>
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={satisfactionData}>
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#18181b" />
                  <XAxis dataKey="day" stroke="#3f3f46" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis domain={[5, 10]} stroke="#3f3f46" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '16px' }} />
                  <Area type="monotone" dataKey="bar" stroke="#6366f1" fillOpacity={1} fill="url(#barGrad)" strokeWidth={4} />
                  <Area type="monotone" dataKey="resto" stroke="#10b981" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900/20 to-black border border-zinc-800 rounded-[40px] p-10 overflow-hidden relative group">
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-indigo-600 rounded-[20px] flex items-center justify-center shadow-2xl border border-white/10 group-hover:rotate-12 transition-transform duration-500">
                  <Zap className="text-white w-7 h-7 fill-current" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">Nexus AI Insight</h2>
                  <p className="text-xs text-indigo-400/80 font-bold uppercase tracking-widest mt-0.5">Automated Guest Logic</p>
                </div>
              </div>
              
              {loading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-6 bg-zinc-800/50 rounded-full w-3/4"></div>
                  <div className="h-6 bg-zinc-800/50 rounded-full w-1/2"></div>
                </div>
              ) : (
                <p className="text-zinc-400 leading-relaxed text-lg md:text-xl font-medium border-l-[6px] border-indigo-500 pl-10 py-4 bg-indigo-500/5 rounded-r-3xl">
                  {insights?.summary || "Animation engagement is currently over-performing with the 18-30 demographic. Bar revenue suggests an opportunity for premium mixology workshops between 18:00 and 20:00."}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-zinc-950 border border-zinc-900 rounded-[40px] p-8 group hover:border-indigo-500/20 transition-all">
            <h3 className="text-lg font-bold text-white tracking-tight mb-8">Service Benchmarks</h3>
            <div className="h-[200px] mb-8">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { name: 'Resto', val: 8.8 },
                  { name: 'Anim', val: 9.1 },
                  { name: 'Bar', val: 9.5 },
                  { name: 'Spa', val: 8.4 },
                ]}>
                  <Bar dataKey="val" fill="#6366f1" radius={[10, 10, 10, 10]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-5">
              {[
                { name: 'Breakfast Buffet', val: 9.2, status: 'Top Rated' },
                { name: 'Pool Party', val: 8.5, status: 'Peak' },
                { name: 'Night Lounge', val: 9.8, status: 'Elite' },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-2xl border border-transparent hover:border-zinc-800 transition-all">
                  <div>
                    <p className="text-xs font-bold text-zinc-100">{s.name}</p>
                    <p className="text-[9px] font-black uppercase text-zinc-600 tracking-wider">{s.status}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-indigo-400">{s.val}/10</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
