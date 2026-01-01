
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2, Paperclip, Eraser, MessageSquare, BarChart3, Database, TrendingUp, Info, Coffee, Users } from 'lucide-react';
import { chatWithNexus } from '../services/geminiService';
import { Message, DataRecord } from '../types';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface ChatPanelProps {
  initialContext?: any[];
}

const SUGGESTIONS = [
  { text: "Compare Restoration scores by Age Group", icon: <Coffee className="w-4 h-4" /> },
  { text: "Animation engagement for Gen Z guests", icon: <Users className="w-4 h-4" /> },
  { text: "Predict Bar satisfaction for next weekend", icon: <TrendingUp className="w-4 h-4" /> },
  { text: "Top rated service stack by gender", icon: <BarChart3 className="w-4 h-4" /> }
];

const ChatPanel: React.FC<ChatPanelProps> = ({ initialContext }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: initialContext 
        ? `Nexus Hospitality Link Active. Analyzing ${initialContext.length} guest profiles. I can identify patterns between guest demographics and service ratings. How shall we optimize the resort experience?`
        : "Nexus Operational Intelligence is online. I can process your 500+ guest records to identify high-performing services and demographic gaps. Ask me about trends or satisfaction curves.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string = input) => {
    const finalInput = text || input;
    if (!finalInput.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: finalInput,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithNexus(finalInput, initialContext);
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text,
        chartData: response.chartData,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: "Error: Analytics link lost. Re-establishing Guest Experience protocols...",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-zinc-950 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
      {initialContext && (
        <div className="bg-indigo-600/10 border-b border-indigo-500/20 px-8 py-3 flex items-center justify-between">
           <div className="flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-[10px] font-black uppercase tracking-[2px] text-indigo-300">Resort Insights Active: {initialContext.length} Guest Records</span>
           </div>
        </div>
      )}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 space-y-10 max-w-6xl mx-auto w-full"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex gap-4 md:gap-8 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-2xl transition-all ${
              msg.role === 'user' 
                ? 'bg-zinc-800 border border-zinc-700 text-zinc-300' 
                : 'bg-indigo-600 text-white shadow-indigo-500/30 ring-4 ring-indigo-500/10'
            }`}>
              {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-7 h-7" />}
            </div>
            <div className={`max-w-[95%] md:max-w-[85%] rounded-[32px] p-6 md:p-8 ${
              msg.role === 'user' 
                ? 'bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-tr-none' 
                : 'bg-zinc-900/40 border border-zinc-800/50 text-zinc-300 rounded-tl-none backdrop-blur-xl'
            }`}>
              <div className="prose prose-invert prose-p:leading-relaxed prose-pre:bg-zinc-950 prose-pre:rounded-2xl prose-table:my-6 prose-table:border-collapse prose-th:bg-zinc-800 prose-th:p-3 prose-th:text-[10px] prose-th:font-black prose-th:uppercase prose-th:tracking-widest prose-td:p-3 prose-td:border-b prose-td:border-zinc-800 prose-td:text-sm max-w-none mb-4">
                {msg.content}
              </div>

              {msg.chartData && msg.chartData.length > 0 && (
                <div className="my-8 p-6 bg-zinc-950/50 border border-zinc-800 rounded-3xl animate-in zoom-in-95 duration-500 shadow-2xl">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase tracking-[3px] text-zinc-500">Satisfaction Trend Curve</span>
                  </div>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={msg.chartData}>
                        <defs>
                          <linearGradient id="chatAreaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#18181b" />
                        <XAxis dataKey="name" stroke="#3f3f46" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis domain={[0, 10]} stroke="#3f3f46" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #27272a', borderRadius: '12px' }} />
                        <Area type="monotone" dataKey="value" stroke="#6366f1" fillOpacity={1} fill="url(#chatAreaGrad)" strokeWidth={3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 md:gap-8 animate-pulse">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-indigo-600/50 flex items-center justify-center">
              <Loader2 className="w-6 h-6 text-white animate-spin" />
            </div>
            <div className="bg-zinc-900/40 border border-zinc-800/50 p-6 md:p-8 rounded-[32px] rounded-tl-none w-32 flex gap-1 items-center justify-center">
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 md:p-10 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent">
        <div className="max-w-4xl mx-auto">
          {messages.length < 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {SUGGESTIONS.map((s, i) => (
                <button 
                  key={i} 
                  onClick={() => handleSend(s.text)}
                  className="p-5 bg-zinc-900/40 border border-zinc-800 hover:border-indigo-500/40 hover:bg-zinc-800/60 rounded-3xl text-left transition-all flex items-center gap-4 group"
                >
                  <div className="p-3 bg-zinc-900 rounded-2xl text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    {s.icon}
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-zinc-100 transition-colors">{s.text}</span>
                </button>
              ))}
            </div>
          )}
          <div className="relative flex items-center bg-zinc-900/80 border border-zinc-800 rounded-[32px] p-2 md:p-3 shadow-2xl focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:border-indigo-500/50 transition-all backdrop-blur-md">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Query Guest Experience Stream..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-zinc-200 py-4 px-4 resize-none h-16 max-h-40 text-sm md:text-base font-medium"
            />
            <div className="flex items-center gap-2 px-2">
              <button
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="bg-indigo-600 text-white p-4 rounded-2xl hover:bg-indigo-500 disabled:opacity-50 transition-all shadow-2xl shadow-indigo-500/40 active:scale-95"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
