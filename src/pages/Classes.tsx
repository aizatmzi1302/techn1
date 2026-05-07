
import React from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Filter, 
  Search,
  Palette,
  Music,
  Dumbbell,
  Users,
  Clock,
  MoreVertical,
  ChevronDown,
  Download,
  Edit2,
  CheckCircle2
} from 'lucide-react';

const ClassCard = ({ icon: Icon, title, schedule, enrollment, total, instructor, price, status, statusColor }: any) => {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className={`bg-surface-dim border p-8 flex flex-col cursor-pointer transition-all duration-500 group relative overflow-hidden
        ${statusColor === 'red' ? 'border-primary shadow-[0_0_40px_rgba(255,77,0,0.05)]' : 'border-outline hover:border-white'}
      `}
    >
      <div className="flex justify-between items-start mb-10">
        <div className="w-16 h-16 border border-outline flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500">
          <Icon size={32} />
        </div>
        <div className={`px-4 py-1 text-[8px] font-black uppercase tracking-[0.2em] border
          ${statusColor === 'green' ? 'text-white border-white/20' : 
            statusColor === 'blue' ? 'text-primary border-primary' : 
            statusColor === 'red' ? 'text-primary border-primary animate-pulse' : 'text-on-surface-variant border-outline'}
        `}>
          {status}
        </div>
      </div>

      <h3 className="text-3xl font-black text-white group-hover:text-primary transition-colors leading-[0.9] uppercase tracking-tighter mb-4">
        {title}
      </h3>
      <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-12">
        {schedule}
      </p>

      <div className="space-y-4 mb-12">
        <div className="flex justify-between items-end text-[9px] font-black uppercase tracking-widest">
          <span className="text-on-surface-variant">Capacity Flow</span>
          <span className={`${enrollment / total > 0.9 ? 'text-primary' : 'text-white'}`}>{enrollment} / {total}</span>
        </div>
        <div className="w-full bg-outline h-1 overflow-hidden relative">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(enrollment / total) * 100}%` }}
            transition={{ duration: 1, delay: 0.2 }}
            className={`h-full absolute ${enrollment / total > 0.9 ? 'bg-primary' : 'bg-white'}`} 
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-8 border-t border-outline mt-auto">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border border-outline grayscale group-hover:grayscale-0 transition-all overflow-hidden p-1">
            <img 
              src={`https://i.pravatar.cc/100?u=${instructor}`} 
              className="w-full h-full object-cover" 
              alt="" 
            />
          </div>
          <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">{instructor}</span>
        </div>
        <span className="text-xl font-black text-primary tracking-tighter uppercase leading-none">{price.split('/')[0]}</span>
      </div>
    </motion.div>
  );
};

export default function Classes() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-16 pb-20"
    >
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-b border-outline pb-12">
        <div className="space-y-2">
          <h2 className="text-6xl font-black text-white tracking-tighter uppercase">Curriculum</h2>
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Operational Frame // Active Suites</p>
        </div>
        <div className="flex gap-4">
          <button className="px-8 py-3 border border-outline text-[10px] uppercase tracking-widest font-black hover:bg-white hover:text-black transition-all">
            Filter
          </button>
          <button className="px-8 py-3 bg-primary text-black text-[10px] uppercase tracking-widest font-black transition-all">
            New Entity
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-outline divide-x divide-outline divide-y md:divide-y-0">
        <ClassCard 
          icon={Palette} title="Advanced Oil" 
          schedule="MON • 10:00AM - 12:30PM"
          enrollment={12} total={15} instructor="Elena V." price="RM 450/term"
          status="Active" statusColor="green"
        />
        <ClassCard 
          icon={Music} title="Piano Theory" 
          schedule="WED • 3:00PM - 4:30PM"
          enrollment={6} total={8} instructor="David C." price="RM 600/term"
          status="June Start" statusColor="blue"
        />
        <ClassCard 
          icon={Dumbbell} title="Yoga Flow" 
          schedule="FRI • 7:00AM - 8:15AM"
          enrollment={19} total={20} instructor="Sarah L." price="RM 320/term"
          status="Critical" statusColor="red"
        />
      </div>

      <section className="bg-surface-dim border border-outline overflow-hidden">
        <div className="p-10 border-b border-outline flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 bg-white/5">
          <div className="flex items-center gap-10">
            <div className="w-20 h-20 border border-primary flex items-center justify-center text-primary">
              <Palette size={40} />
            </div>
            <div>
              <div className="flex items-center gap-6 mb-2">
                <h3 className="text-4xl font-black text-white uppercase tracking-tighter">Advanced Oil</h3>
                <span className="text-[9px] font-black text-primary border border-primary px-4 py-1 uppercase tracking-[0.4em]">Archive_01</span>
              </div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Studio_A // Lead_Elena // Schedule_Mondays 1000</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-3 border border-outline text-[10px] uppercase tracking-widest font-black hover:bg-white hover:text-black transition-all">Export Archive</button>
            <button className="px-8 py-3 bg-primary text-black text-[10px] uppercase tracking-widest font-black transition-all">Modify Schema</button>
          </div>
        </div>

        <div className="p-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
            <h4 className="text-2xl font-black tracking-tighter uppercase">Integrity Report</h4>
            <div className="flex items-center gap-8 text-[9px] font-black uppercase tracking-widest">
              <div className="flex items-center gap-3"><div className="w-2 h-2 bg-white" /> Present</div>
              <div className="flex items-center gap-3"><div className="w-2 h-2 bg-primary" /> Absent</div>
              <div className="flex items-center gap-3"><div className="w-2 h-2 border border-outline" /> Excused</div>
            </div>
          </div>

          <div className="overflow-x-auto border border-outline">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-outline text-[9px] font-black uppercase tracking-widest text-on-surface-variant">
                  <th className="py-6 px-10">Entity Name</th>
                  <th className="py-6 px-10">Financial State</th>
                  <th className="py-6 px-10 text-center">Persistence Streak</th>
                  <th className="py-6 px-10 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {[
                  { name: 'Jasmine Singh', id: '#88219', status: 'Verified', color: 'text-white', attendance: [1,1,1,0,1,1,1,1,1,1] },
                  { name: 'Wei Ling Tan', id: '#88224', status: 'Gap Detected', color: 'text-primary', attendance: [1,1,-1,1,1,1,1,1,1,1] },
                  { name: 'Marcus Khor', id: '#88231', status: 'Verified', color: 'text-white', attendance: [0,0,1,1,-1,1,1,1,1,1] },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="py-8 px-10">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 border border-outline flex items-center justify-center text-xs font-black grayscale group-hover:grayscale-0 transition-all">
                          {row.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-lg font-black text-white uppercase tracking-tighter leading-none mb-2">{row.name}</p>
                          <p className="text-[8px] font-bold text-on-surface-variant uppercase tracking-[0.4em]">ID: {row.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-8 px-10">
                      <span className={`text-[9px] font-black uppercase tracking-widest ${row.color}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="py-8 px-10">
                      <div className="flex justify-center gap-2">
                        {row.attendance.map((dot, j) => (
                          <div 
                            key={j} 
                            className={`w-2 h-2 ${dot === 1 ? 'bg-white' : dot === 0 ? 'bg-primary' : 'border border-outline'} ${j === 9 && dot === 1 ? 'shadow-[0_0_10px_#fff] animate-pulse' : ''}`} 
                          />
                        ))}
                      </div>
                    </td>
                    <td className="py-8 px-10 text-right">
                      <button className="p-2 text-on-surface-variant hover:text-primary transition-all">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
