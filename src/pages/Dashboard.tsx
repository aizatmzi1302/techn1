
import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  AlertCircle, 
  UserMinus, 
  CheckCircle2, 
  Clock, 
  ChevronRight,
  TrendingUp,
  MessageSquare,
  UserPlus,
  ClipboardCheck
} from 'lucide-react';

const MetricCard = ({ icon: Icon, label, value, subtext, alert = false }: any) => {
  return (
    <div className="bg-surface-dim p-8 border border-outline relative group overflow-hidden">
      <div className="flex justify-between items-start">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-primary"><Icon size={16} /></span>
            <p className="text-[10px] uppercase tracking-[0.3em] font-black text-on-surface-variant">
              {label}
            </p>
          </div>
          <div className="flex items-baseline gap-3">
            <h3 className="text-5xl font-black tracking-tighter text-white">{value}</h3>
            {subtext && <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{subtext}</span>}
          </div>
        </div>
        {alert && (
          <div className="bg-primary text-black text-[8px] font-black px-2 py-1 uppercase tracking-widest">
            Critical
          </div>
        )}
      </div>
      <div className="absolute right-0 bottom-0 w-24 h-24 pt-8 pl-8 opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-700">
        <Icon size={120} fill="currentColor" />
      </div>
    </div>
  );
};

const ScheduleItem = ({ time, period, discipline, room, title, students, total, instructor, status }: any) => {
  return (
    <div className="flex group border-b border-outline last:border-b-0 hover:bg-white/[0.02] transition-colors">
      <div className="w-32 p-8 border-r border-outline flex flex-col items-center shrink-0">
        <span className="text-2xl font-black tracking-tighter text-white">{time}</span>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">{period}</span>
      </div>
      <div className="flex-1 p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <span className="text-[9px] font-black uppercase tracking-[0.3em] text-primary">
            {discipline} // {room}
          </span>
          <h4 className="text-2xl font-black tracking-tighter text-white group-hover:text-primary transition-colors">
            {title}
          </h4>
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">
            {students} / {total} CAPACITY // LEAD: {instructor}
          </p>
        </div>
        <div className="flex items-center gap-6">
          {status === 'completed' ? (
            <span className="text-[10px] font-black border border-white/20 px-4 py-1 uppercase tracking-widest opacity-30">Archive</span>
          ) : status === 'soon' ? (
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-primary animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Live Potential</span>
            </div>
          ) : null}
          <div className="flex -space-x-1 grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all">
            {[1, 2, 3].map((i) => (
              <img 
                key={i}
                src={`https://i.pravatar.cc/100?u=${title}${i}`}
                className="w-8 h-8 border border-outline bg-surface"
                alt=""
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-20"
    >
      <section className="flex flex-col xl:flex-row xl:items-end justify-between gap-12">
        <div className="space-y-6">
          <h2 className="hero-text text-white">
            RAW<br />FORM<span className="text-primary">.</span>
          </h2>
          <p className="max-w-md text-sm font-medium leading-relaxed text-on-surface-variant tracking-wide">
            EXPLORATION OF MONOLITHIC STRUCTURES AND THE INTERSECTION OF BRUTALISM AND DIGITAL INTERFACES. A CURATED EXPERIENCE FOR THE MODERN OPERATOR.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button className="w-32 h-32 rounded-full border border-primary text-primary flex flex-col items-center justify-center gap-2 font-black text-[9px] uppercase tracking-[0.2em] hover:bg-primary hover:text-black transition-all duration-500">
            <ClipboardCheck size={20} />
            <span>Attendance</span>
          </button>
          <button className="w-32 h-32 rounded-full border border-white text-white flex flex-col items-center justify-center gap-2 font-black text-[9px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500">
            <MessageSquare size={20} />
            <span>Update</span>
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-outline divide-x divide-outline">
        <MetricCard icon={Users} label="Active Learners" value="142" />
        <MetricCard icon={AlertCircle} label="Revenue Gap" value="RM 4,250" alert={true} />
        <MetricCard icon={UserMinus} label="Idle State" value="05" subtext="Units" />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between border-b border-outline pb-6">
            <h3 className="text-2xl font-black tracking-tighter uppercase">Daily Iteration</h3>
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Timeline Archive</span>
          </div>
          
          <div className="border border-outline bg-surface-dim">
            <ScheduleItem 
              time="09:00" period="AM" discipline="Binary" room="Node 302"
              title="Python Explorers" students={12} total={15}
              instructor="Syamil" status="active" color="blue"
            />
            <ScheduleItem 
              time="10:30" period="AM" discipline="Visual" room="Studio B"
              title="Watercolor Form" students={8} total={10}
              instructor="Lim" status="soon" color="amber"
            />
            <ScheduleItem 
              time="01:00" period="PM" discipline="Audio" room="Hall 1"
              title="Ukulele Modern" students={22} total={25}
              instructor="Haris" status="completed" color="emerald"
            />
            <ScheduleItem 
              time="03:00" period="PM" discipline="Robotic" room="Node 101"
              title="Lego EV3" students={6} total={8}
              instructor="Tan" status="active" color="purple"
            />
          </div>
        </div>

        <div className="lg:col-span-4 space-y-12">
          <section className="bg-surface-dim border border-outline overflow-hidden">
            <div className="p-8 border-b border-outline">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Persistence Streak</h3>
            </div>
            <div className="p-8 space-y-8">
              <div className="flex justify-between">
                {['M', 'T', 'W', 'T', 'F'].map((day, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-3">
                    <div className={`w-12 h-12 border transition-all duration-700 flex items-center justify-center
                      ${day === 'W' ? 'border-primary bg-primary text-black' : 
                        idx < 2 ? 'border-white bg-white text-black' : 'border-outline text-on-surface-variant'}
                    `}>
                      <span className="text-xs font-black">{day}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-px bg-outline">
                <div className="bg-surface p-4 flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-outline grayscale group-hover:grayscale-0 transition-all">
                      <img src="https://i.pravatar.cc/100?u=izzah" alt="" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-white">N. Izzah</p>
                      <p className="text-[8px] font-bold uppercase tracking-widest text-on-surface-variant">Piano II</p>
                    </div>
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] text-primary underline underline-offset-4">Void</span>
                </div>
                <div className="bg-surface p-4 flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-outline grayscale group-hover:grayscale-0 transition-all">
                      <img src="https://i.pravatar.cc/100?u=aidan" alt="" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-white">A. Wong</p>
                      <p className="text-[8px] font-bold uppercase tracking-widest text-on-surface-variant">Binary I</p>
                    </div>
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/40">Present</span>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 space-y-8 relative group">
            <div className="absolute right-0 top-0 opacity-[0.03] rotate-12 transition-transform duration-1000 group-hover:rotate-0 pointer-events-none">
              <TrendingUp size={120} />
            </div>
            <div className="space-y-2">
              <span className="text-[9px] font-black text-black uppercase tracking-[0.4em]">Next Cycle</span>
              <h2 className="text-6xl font-black tracking-tighter text-black leading-none">01.06</h2>
            </div>
            <div className="space-y-4 pt-4 border-t border-black/10">
              <div className="flex justify-between items-center text-[10px] font-black uppercase text-black/60">
                <span>Expected Value</span>
                <span>RM 18,400</span>
              </div>
              <div className="h-[2px] bg-black/5 overflow-hidden">
                <div className="h-full bg-black w-3/4" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
