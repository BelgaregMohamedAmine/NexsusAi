
import React, { useState, useMemo } from 'react';
import { Plus, Search, Filter, MoreHorizontal, CheckCircle2, Clock, AlertCircle, Calendar as CalendarIcon, Database, ChevronDown, Download, RefreshCw, Sparkles, Trash2, Users, Star } from 'lucide-react';
import { DataRecord } from '../types';

const CATEGORIES = ['Restoration', 'Animation', 'Bar', 'Spa', 'Concierge'];
const GENDERS = ['Male', 'Female', 'Non-binary'];
const NAMES = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason', 'Isabella', 'William', 'Mia', 'James', 'Charlotte', 'Benjamin'];

const generateHospitalityRecords = (): any[] => {
  const records: any[] = [];
  for (let i = 1; i <= 500; i++) {
    const age = Math.floor(Math.random() * (85 - 18 + 1)) + 18;
    const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
    const score = Math.floor(Math.random() * 5) + 6; // High satisfaction default 6-10
    const gender = GENDERS[Math.floor(Math.random() * GENDERS.length)];
    const name = NAMES[Math.floor(Math.random() * NAMES.length)] + " " + String.fromCharCode(65 + (i % 26)) + ".";
    
    records.push({
      id: `GUEST-${1000 + i}`,
      label: name,
      category: category,
      value: score,
      age: age,
      gender: gender,
      date: `2024-10-${String(Math.max(1, 31 - (i % 31))).padStart(2, '0')}`,
      status: score > 7 ? 'synced' : score > 5 ? 'pending' : 'error'
    });
  }
  return records;
};

const INITIAL_RECORDS = generateHospitalityRecords();

const DataManagement: React.FC<{ onAnalyze?: (data: any[]) => void }> = ({ onAnalyze }) => {
  const [records, setRecords] = useState<any[]>(INITIAL_RECORDS);
  const [search, setSearch] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const filteredRecords = useMemo(() => {
    return records.filter(r => 
      r.label.toLowerCase().includes(search.toLowerCase()) || 
      r.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, records]);

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in slide-in-from-left-6 duration-700">
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-500 font-black uppercase tracking-[4px] text-[10px]">
            <Users className="w-3 h-3" /> Guest Experience Lake
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">Guest Insights</h1>
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Tracking 500+ Unique Interactions Across Resort Clusters</p>
        </div>
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <button 
            onClick={() => onAnalyze?.(filteredRecords)}
            className="flex-1 lg:flex-none flex items-center justify-center gap-3 bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 text-indigo-400 px-6 py-4 rounded-2xl font-black text-[11px] uppercase tracking-[2px] transition-all group"
          >
            <Sparkles className="w-5 h-5 group-hover:animate-pulse" /> Analyze Satisfaction
          </button>
          <button className="flex-[2] lg:flex-none flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-[2px] transition-all shadow-xl shadow-indigo-500/20">
            <Plus className="w-5 h-5" /> Log Interaction
          </button>
        </div>
      </header>

      <div className="bg-zinc-950 border border-zinc-900 rounded-[48px] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6 bg-zinc-900/20">
          <div className="relative flex-1 w-full max-w-xl">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
            <input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by Guest, Age, or Service Stack..."
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-[24px] py-4 pl-14 pr-6 text-sm text-white focus:border-indigo-500 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex bg-zinc-900 border border-zinc-800 rounded-2xl p-1">
              <button className="px-4 py-2 text-[10px] font-black uppercase text-white bg-zinc-800 rounded-xl">Active</button>
              <button className="px-4 py-2 text-[10px] font-black uppercase text-zinc-600">History</button>
            </div>
            <button className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-zinc-500"><RefreshCw className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[700px]">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10">
              <tr className="bg-zinc-900/95 backdrop-blur-md border-b border-zinc-800">
                <th className="px-10 py-6 text-[10px] font-black uppercase text-zinc-600 tracking-[3px]">Guest</th>
                <th className="px-10 py-6 text-[10px] font-black uppercase text-zinc-600 tracking-[3px]">Demographics</th>
                <th className="px-10 py-6 text-[10px] font-black uppercase text-zinc-600 tracking-[3px]">Service Area</th>
                <th className="px-10 py-6 text-[10px] font-black uppercase text-zinc-600 tracking-[3px]">Rating</th>
                <th className="px-10 py-6 text-[10px] font-black uppercase text-zinc-600 tracking-[3px]">Date</th>
                <th className="px-10 py-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {filteredRecords.slice(0, 50).map((r) => (
                <tr key={r.id} className="group hover:bg-indigo-500/[0.02] transition-colors">
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800 text-indigo-400 font-bold text-[10px]">{r.id.split('-')[1]}</div>
                       <span className="text-base font-bold text-white">{r.label}</span>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex flex-col">
                       <span className="text-xs font-bold text-zinc-300">{r.age} Years</span>
                       <span className="text-[10px] font-black uppercase text-zinc-600 tracking-wider">{r.gender}</span>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border ${
                      r.category === 'Restoration' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' :
                      r.category === 'Animation' ? 'text-amber-400 border-amber-500/20 bg-amber-500/5' :
                      'text-indigo-400 border-indigo-500/20 bg-indigo-500/5'
                    }`}>{r.category}</span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-1.5">
                       <Star className="w-4 h-4 text-amber-500 fill-current" />
                       <span className="text-lg font-black text-white">{r.value}/10</span>
                    </div>
                  </td>
                  <td className="px-10 py-8 text-xs font-bold text-zinc-500">{r.date}</td>
                  <td className="px-10 py-8 text-right">
                    <button className="p-3 text-zinc-800 hover:text-white transition-all"><MoreHorizontal className="w-5 h-5" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-10 text-center border-t border-zinc-900 bg-zinc-900/10">
           <p className="text-[10px] font-black uppercase text-zinc-600 tracking-[4px]">Showing 50 of 500 Active Interactions</p>
        </div>
      </div>
    </div>
  );
};

export default DataManagement;
