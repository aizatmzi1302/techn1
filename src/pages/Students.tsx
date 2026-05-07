
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  UserPlus, 
  Filter, 
  Search,
  MoreVertical,
  Calendar,
  User,
  X,
  MessageSquare,
  Phone,
  Edit2,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

const StudentCard = ({ student, isActive, onClick }: any) => {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={`bg-surface-dim border p-6 flex flex-col gap-6 cursor-pointer transition-all duration-500 group relative overflow-hidden
        ${isActive ? 'border-primary outline outline-1 outline-primary shadow-[0_0_40px_rgba(255,77,0,0.1)]' : 'border-outline hover:border-white'}
      `}
    >
      <div className="flex items-start gap-6">
        <div className="relative w-24 h-24 shrink-0 overflow-hidden border border-outline">
          <img 
            src={student.avatar} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            alt={student.name}
          />
          <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors" />
        </div>
        <div className="flex-1 min-w-0 py-1">
          <div className="flex justify-between items-start gap-4 mb-2">
            <h3 className="text-xl font-black text-white leading-none uppercase tracking-tighter group-hover:text-primary transition-colors truncate">
              {student.name}
            </h3>
            <span className={`px-2 py-1 text-[8px] font-black uppercase tracking-widest shrink-0 border
              ${student.paymentStatus === 'Paid' ? 'text-white border-white/20' : 
                student.paymentStatus === 'Overdue' ? 'text-primary border-primary' : 'text-on-surface-variant border-outline'}
            `}>
              {student.paymentStatus}
            </span>
          </div>
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">
            {student.class} // {student.level}
          </p>
          <div className="flex gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <Calendar size={12} />
              <span className="text-[9px] font-bold uppercase tracking-widest">{student.attendance}% ATTN</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <User size={12} />
              <span className="text-[9px] font-bold uppercase tracking-widest truncate max-w-[80px]">{student.parent}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full bg-outline h-px overflow-hidden relative">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${student.attendance}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-primary h-full absolute" 
        />
      </div>
    </motion.div>
  );
};

export default function Students() {
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  const students = [
    {
      id: 1,
      name: "Arief bin Razak",
      avatar: "https://i.pravatar.cc/150?u=arief",
      class: "Watercolor Mastery",
      level: "Level 1",
      attendance: 88,
      parent: "Puan Sarah",
      paymentStatus: "Paid",
      joinDate: "Jan 2024",
    },
    {
      id: 2,
      name: "Mia Tan",
      avatar: "https://i.pravatar.cc/150?u=mia",
      class: "Junior Robotics",
      level: "Saturday",
      attendance: 92,
      parent: "Mr. David Tan",
      paymentStatus: "Overdue",
      joinDate: "Jan 2024",
    },
    {
      id: 3,
      name: "Kumar s/o Ravi",
      avatar: "https://i.pravatar.cc/150?u=kumar",
      class: "Creative Chess",
      level: "Intermediates",
      attendance: 74,
      parent: "Mr. Ravi",
      paymentStatus: "Partial",
      joinDate: "Feb 2024",
    },
    {
      id: 4,
      name: "Siti Nurhaliza",
      avatar: "https://i.pravatar.cc/150?u=siti",
      class: "Vocal Training",
      level: "Sun 2PM",
      attendance: 100,
      parent: "Puan Aminah",
      paymentStatus: "Paid",
      joinDate: "Mar 2024",
    },
  ];

  return (
    <div className="flex gap-16">
      <div className="flex-1 space-y-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-b border-outline pb-12">
          <div>
            <h2 className="text-5xl font-black text-white tracking-tighter uppercase">Directory</h2>
            <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mt-2">Active Archive // 42 Learners</p>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-3 border border-outline text-[10px] uppercase tracking-widest font-black hover:bg-white hover:text-black transition-all">
              Filter
            </button>
            <button className="px-8 py-3 bg-primary text-black text-[10px] uppercase tracking-widest font-black transition-all">
              Initialize Student
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-0 border border-outline divide-y divide-outline xl:divide-y-0 xl:divide-x">
          {students.map((student) => (
            <StudentCard 
              key={student.id} 
              student={student} 
              isActive={selectedStudent?.id === student.id}
              onClick={() => setSelectedStudent(student)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedStudent && (
          <motion.aside 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="w-[450px] bg-surface-dim border border-outline flex flex-col h-[calc(100vh-140px)] sticky top-24 overflow-hidden"
          >
            <div className="p-8 border-b border-outline flex items-center justify-between">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Full Metadata</h3>
              <button 
                onClick={() => setSelectedStudent(null)}
                className="hover:text-primary transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-12 space-y-16 custom-scrollbar">
              <div className="text-center space-y-6">
                <div className="relative inline-block">
                  <div className="w-32 h-32 border border-outline p-2">
                    <img 
                      src={selectedStudent.avatar} 
                      className="w-full h-full object-cover grayscale" 
                      alt="" 
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-primary w-4 h-4 border-2 border-black" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">{selectedStudent.name}</h2>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">
                    Active since {selectedStudent.joinDate.toUpperCase()}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-px bg-outline">
                <button className="flex items-center justify-center gap-3 py-5 bg-surface text-white text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                  <MessageSquare size={14} />
                  <span>Connect</span>
                </button>
                <button className="flex items-center justify-center gap-3 py-5 bg-surface text-white text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                  <Phone size={14} />
                  <span>Call Signal</span>
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-outline pb-4">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Persistence Index</h4>
                  <span className="text-[8px] font-black text-primary uppercase tracking-widest">Q1 Analysis</span>
                </div>
                <div className="flex items-end justify-between h-32 gap-1 px-4">
                  {[30, 60, 45, 80, 95, 40].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      className={`w-full transition-all duration-700 ${i === 4 ? 'bg-primary' : 'bg-outline-variant hover:bg-white/20'}`} 
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white border-b border-outline pb-4">Iteration Notes</h4>
                <div className="space-y-10">
                  <div className="relative pl-8 border-l border-outline">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 bg-primary rounded-full" />
                    <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-2">Cycle_Final_05</p>
                    <p className="text-[11px] font-bold text-white leading-relaxed uppercase tracking-tight">"Demonstrated structural integrity in assembly. Recommended progression to higher tiers."</p>
                  </div>
                  <div className="relative pl-8 border-l border-outline">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 bg-white/20 rounded-full" />
                    <p className="text-[9px] font-black text-on-surface-variant uppercase tracking-widest mb-2">Cycle_Base_08</p>
                    <p className="text-[11px] font-bold text-white/40 leading-relaxed uppercase tracking-tight">"Theoretical foundation established. Logic modules verified."</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white border-b border-outline pb-4">Financial Flow</h4>
                <div className="border border-outline divide-y divide-outline">
                  <div className="p-4 flex justify-between items-center hover:bg-white/5 transition-colors">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase text-white">Current Tuition</p>
                      <p className="text-[8px] font-black text-primary uppercase tracking-widest">Gap Detected</p>
                    </div>
                    <p className="text-sm font-black text-primary tracking-tighter">RM 180.00</p>
                  </div>
                  <div className="p-4 flex justify-between items-center opacity-40">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase text-white">Previous Cycle</p>
                      <p className="text-[8px] font-black uppercase tracking-widest text-emerald-500">Verified</p>
                    </div>
                    <p className="text-sm font-black text-white tracking-tighter">RM 180.00</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-outline">
              <button className="w-full py-5 border border-outline text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                Modify Metadata
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
