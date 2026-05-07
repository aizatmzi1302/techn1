
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  MessageSquare, 
  Send, 
  Search,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  XCircle,
  Mail,
  ChevronRight,
  Plus
} from 'lucide-react';

const TemplateCard = ({ title, content, icon: Icon, active, onClick }: any) => {
  return (
    <button 
      onClick={onClick}
      className={`w-full text-left p-6 border transition-all duration-500 group group
        ${active 
          ? 'bg-primary text-black border-primary' 
          : 'bg-transparent border-outline hover:border-white text-on-surface-variant hover:text-white'
        }
      `}
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-[9px] font-black uppercase tracking-[0.2em]">{title}</span>
        <Icon size={14} />
      </div>
      <p className="text-[10px] font-bold line-clamp-2 opacity-60 leading-relaxed uppercase tracking-widest">{content}</p>
    </button>
  );
};

export default function Communications() {
  const [message, setMessage] = useState("Hi [Parent Name],\n\nWe noticed [Student Name] hasn't arrived for today's Art Class (3:00 PM). Is everything okay? \n\nPlease let us know if they are running late or won't be attending.\n\nBest,\nTeacher Aminah");
  const [selectedTemplate, setSelectedTemplate] = useState('Attendance Reminder');

  const templates = [
    { title: 'Attendance_Gap', icon: CheckCircle2, content: 'Hi [Parent Name], we noticed [Student Name] hasn\'t arrived for today\'s...' },
    { title: 'Cycle_Notice', icon: AlertCircle, content: 'Gentle reminder that fees for [Month] are due by [Date]. Please ignore...' },
    { title: 'Persistence_Update', icon: TrendingUp, content: 'Great work from [Student Name] today! They successfully completed the...' },
    { title: 'Operational_Shift', icon: XCircle, content: 'Apologies, but the class scheduled for [Time] today has been cancelled due to...' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-16 pb-20"
    >
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-b border-outline pb-12">
        <div className="space-y-2">
          <h2 className="text-6xl font-black text-white tracking-tighter uppercase">Signal</h2>
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Parent-Node Communication // Multi-Channel Broadcast</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 space-y-10">
          <div className="bg-surface-dim border border-outline p-8 space-y-8">
            <h3 className="text-[10px] font-black text-primary flex items-center gap-4 uppercase tracking-[0.4em]">
              <Sparkles size={16} />
              Quick_Schema
            </h3>
            <div className="space-y-4">
              {templates.map((t) => (
                <TemplateCard 
                  key={t.title}
                  {...t}
                  active={selectedTemplate === t.title}
                  onClick={() => setSelectedTemplate(t.title)}
                />
              ))}
            </div>
          </div>

          <div className="bg-surface-dim border border-outline p-8 space-y-8">
            <h3 className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Signal_Paths</h3>
            <div className="space-y-4">
              {[
                { name: 'WhatsApp', icon: MessageSquare, sub: 'High_Priority', active: true, color: 'text-primary' },
                { name: 'Email', icon: Mail, sub: 'Archival_State', active: false, color: 'text-white' },
              ].map((channel, i) => (
                <label key={i} className="flex items-center justify-between p-6 bg-white/5 border border-outline cursor-pointer hover:bg-white/10 transition-all">
                  <div className="flex items-center gap-6">
                    <div className={`w-12 h-12 border border-outline flex items-center justify-center ${channel.color}`}>
                      <channel.icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-white uppercase tracking-tighter leading-none mb-1">{channel.name}</p>
                      <p className="text-[9px] text-on-surface-variant uppercase tracking-widest font-black opacity-40">{channel.sub}</p>
                    </div>
                  </div>
                  <div className={`w-10 h-4 border border-outline relative transition-colors ${channel.active ? 'bg-primary' : 'bg-transparent'}`}>
                    <div className={`absolute top-0.5 w-2 h-2 bg-black transition-all ${channel.active ? 'right-0.5' : 'left-0.5'}`} />
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-10">
          <div className="bg-surface-dim border border-outline overflow-hidden">
            <div className="bg-white/5 p-8 border-b border-outline flex flex-wrap justify-between items-center gap-6">
              <div className="flex items-center gap-4 text-primary">
                <MessageSquare size={20} />
                <h3 className="text-2xl font-black tracking-tighter uppercase">Processor</h3>
              </div>
              <div>
                <select className="bg-black border border-outline text-[9px] font-black uppercase tracking-widest py-3 px-6 text-white appearance-none cursor-pointer outline-none hover:border-white transition-all">
                  <option>Target: All_Nodes</option>
                  <option>Target: Active_Suite</option>
                  <option>Target: Single_Entity</option>
                </select>
              </div>
            </div>
            <div className="p-10 space-y-10">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.4em]">Input_Buffer</label>
                <textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-8 border border-outline bg-transparent text-white text-lg font-bold tracking-tighter uppercase leading-tight outline-none focus:border-primary transition-all min-h-[250px] placeholder:text-outline"
                  placeholder="Awaiting input..."
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-8 pt-6 border-t border-outline">
                <div className="flex gap-4">
                  <button className="px-6 py-2 border border-outline text-[9px] font-black uppercase tracking-widest text-on-surface-variant hover:text-white hover:border-white transition-all">
                    + Parent_ID
                  </button>
                  <button className="px-6 py-2 border border-outline text-[9px] font-black uppercase tracking-widest text-on-surface-variant hover:text-white hover:border-white transition-all">
                    + Student_ID
                  </button>
                </div>
                <button className="bg-primary text-black px-12 py-4 text-[10px] uppercase font-black tracking-widest flex items-center gap-4 transition-all">
                  <Send size={16} />
                  Execute Broadcast
                </button>
              </div>
            </div>
          </div>

          <div className="bg-surface-dim border border-outline overflow-hidden">
            <div className="p-8 border-b border-outline flex justify-between items-center bg-white/5">
              <h3 className="text-[10px] font-black text-white uppercase tracking-[0.4em]">Signal_Log</h3>
              <button className="text-primary text-[9px] font-black uppercase tracking-widest flex items-center gap-2 hover:underline transition-all">
                Full Archive <ChevronRight size={14} />
              </button>
            </div>
            <div className="divide-y divide-outline">
              {[
                { title: 'Attendance_Gap', time: '15:15 SEP23', sentTo: '12 Parents', class: 'Archived Workshop', type: ['mail', 'chat'] },
                { title: 'Cycle_Notice', time: '10:00 SEP22', sentTo: '4 Parents', class: 'Gap detected', type: ['chat'] },
                { title: 'Operational_Shift', time: '09:00 SEP21', sentTo: 'Global', class: 'System wide', type: ['mail', 'chat'] },
              ].map((log, i) => (
                <div key={i} className="p-8 hover:bg-white/[0.02] transition-colors group">
                  <div className="flex justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-primary shadow-[0_0_10px_#FF4D00]" />
                      <span className="text-xl font-black text-white uppercase tracking-tighter">{log.title}</span>
                    </div>
                    <span className="text-[8px] font-black text-on-surface-variant uppercase tracking-[0.4em]">{log.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                      Signal sent to <span className="text-white">{log.sentTo}</span> // scope: {log.class}
                    </p>
                    <div className="flex gap-3">
                      {log.type.map((t, idx) => (
                        <div key={idx} className="w-8 h-8 border border-outline flex items-center justify-center text-white group-hover:border-primary group-hover:text-primary transition-all">
                          {t === 'mail' ? <Mail size={12} /> : <MessageSquare size={12} />}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
