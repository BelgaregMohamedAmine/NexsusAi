
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { Calendar, Download, RefreshCw } from 'lucide-react';

const data = [
  { name: 'Mon', usage: 4000, latency: 240 },
  { name: 'Tue', usage: 3000, latency: 139 },
  { name: 'Wed', usage: 2000, latency: 980 },
  { name: 'Thu', usage: 2780, latency: 390 },
  { name: 'Fri', usage: 1890, latency: 480 },
  { name: 'Sat', usage: 2390, latency: 380 },
  { name: 'Sun', usage: 3490, latency: 430 },
];

const modelDistribution = [
  { name: 'Pro', value: 45, color: '#6366f1' },
  { name: 'Flash', value: 35, color: '#a855f7' },
  { name: 'Internal', value: 20, color: '#ec4899' },
];

const Analytics: React.FC = () => {
  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Platform Analytics</h1>
          <p className="text-zinc-500 text-sm md:text-base">Token consumption and performance telemetry.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl p-1">
            <button className="px-3 md:px-4 py-1.5 md:py-2 text-[10px] md:text-xs font-semibold bg-zinc-800 text-white rounded-lg">Real-time</button>
            <button className="px-3 md:px-4 py-1.5 md:py-2 text-[10px] md:text-xs font-semibold text-zinc-500 hover:text-zinc-300">7 Days</button>
          </div>
          <button className="p-2 md:p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400">
            <Calendar className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          <button className="p-2 md:p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400">
            <Download className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 md:p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-base md:text-lg font-bold text-white">Usage Trend</h2>
            <div className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
              <RefreshCw className="w-3 h-3 animate-spin-slow" />
              Live
            </div>
          </div>
          <div className="h-[250px] md:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px', fontSize: '12px' }} 
                />
                <Area type="monotone" dataKey="usage" stroke="#6366f1" fillOpacity={1} fill="url(#colorUsage)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 md:p-6">
          <h2 className="text-base md:text-lg font-bold text-white mb-8">Model Allocation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
            <div className="h-[200px] md:h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={modelDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {modelDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              {modelDistribution.map((m, idx) => (
                <div key={idx} className="flex items-center justify-between group">
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="w-2 h-2 md:w-3 md:h-3 rounded-full" style={{ backgroundColor: m.color }}></div>
                    <span className="text-xs md:text-sm font-medium text-zinc-400">{m.name}</span>
                  </div>
                  <span className="text-xs md:text-sm font-bold text-white">{m.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
