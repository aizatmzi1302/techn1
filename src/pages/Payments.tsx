
import React from 'react';
import { motion } from 'motion/react';
import { 
  FileDown, 
  Send, 
  TrendingUp, 
  Wallet, 
  AlertCircle,
  MoreVertical,
  QrCode,
  Landmark,
  ClipboardCheck,
  Clock
} from 'lucide-react';

const TransactionRow = ({ name, initials, amount, date, status, method }: any) => {
  return (
    <tr className="hover:bg-white/[0.02] transition-colors group">
      <td className="px-10 py-8">
        <div className="flex items-center gap-6">
          <div className="w-10 h-10 border border-outline flex items-center justify-center text-[10px] font-black grayscale group-hover:grayscale-0 transition-all">
            {initials}
          </div>
          <span className="text-lg font-black text-white uppercase tracking-tighter leading-none">{name}</span>
        </div>
      </td>
      <td className="px-10 py-8 text-xl font-black text-white tracking-tighter uppercase">{amount.split(' ')[1]}</td>
      <td className="px-10 py-8 text-[9px] font-black text-on-surface-variant uppercase tracking-widest">{date}</td>
      <td className="px-10 py-8">
        <div className="flex justify-center">
          <span className={`px-4 py-1 text-[8px] font-black uppercase tracking-widest border
            ${status === 'Paid' ? 'text-white border-white/20' : 
              status === 'Overdue' ? 'text-primary border-primary animate-pulse' : 'text-on-surface-variant border-outline'}
          `}>
            {status}
          </span>
        </div>
      </td>
      <td className="px-10 py-8">
        <div className="flex items-center gap-3 text-on-surface-variant group-hover:text-white transition-colors">
          {method === 'QR Pay' ? <QrCode size={14} /> : 
           method === 'Bank Transfer' ? <Landmark size={14} /> : 
           method === 'Cash' ? <Wallet size={14} /> : null}
          <span className="text-[9px] font-black uppercase tracking-widest">{method || '---'}</span>
        </div>
      </td>
      <td className="px-10 py-8 text-right">
        {status === 'Overdue' ? (
          <button className="px-6 py-2 border border-primary text-[9px] font-black text-primary hover:bg-primary hover:text-black transition-all uppercase tracking-widest">
            Notify
          </button>
        ) : (
          <button className="p-2 text-on-surface-variant hover:text-primary transition-all">
            <MoreVertical size={16} />
          </button>
        )}
      </td>
    </tr>
  );
};

export default function Payments() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-16 pb-20"
    >
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-b border-outline pb-12">
        <div className="space-y-2">
          <h1 className="text-6xl font-black text-white tracking-tighter uppercase">Ledger</h1>
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Monthly Collection Archive // SEP 2026</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button className="px-8 py-3 border border-outline text-[10px] uppercase tracking-widest font-black hover:bg-white hover:text-black transition-all">
            Export Archive
          </button>
          <button className="px-8 py-3 bg-primary text-black text-[10px] uppercase tracking-widest font-black transition-all">
            Mass Notify
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-outline divide-x divide-outline overflow-hidden">
        <div className="md:col-span-2 relative overflow-hidden bg-primary text-black p-12 flex flex-col justify-between min-h-[250px]">
          <div className="relative z-10 space-y-4">
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Total Verified Volume</span>
            <h2 className="text-7xl font-black tracking-tighter leading-none">RM 14,250.00</h2>
            <div className="flex items-center gap-4 pt-4">
              <span className="flex items-center gap-2 border border-black px-4 py-1 text-[9px] font-black uppercase">
                <TrendingUp size={14} /> +12.5%
              </span>
              <span className="text-[9px] font-black opacity-40 uppercase tracking-widest">Base comparison: prev_cycle</span>
            </div>
          </div>
          <div className="absolute right-10 top-10 opacity-10">
            <Wallet size={160} />
          </div>
        </div>

        <div className="bg-surface-dim p-12 flex flex-col justify-between min-h-[250px]">
          <div className="space-y-4">
            <span className="text-[10px] font-black text-white uppercase tracking-[0.4em] block">Gap Sensitivity</span>
            <h3 className="text-5xl font-black text-primary tracking-tighter leading-none">RM 2,180.00</h3>
          </div>
          <div className="space-y-6">
            <div className="w-full bg-outline h-1 overflow-hidden">
              <div className="bg-primary w-[15%] h-full" />
            </div>
            <div className="flex items-center gap-4 text-primary">
              <AlertCircle size={14} />
              <span className="text-[9px] font-black uppercase tracking-widest leading-none">08 Entities Overdue</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-16">
        {[
          { title: 'Binary_01 - Tier 1', instructor: 'Cheng', schedule: 'MON 1700', count: '12/15 Valid', icon: ClipboardCheck },
          { title: 'Visual_02 - Saturday', instructor: 'Julia', schedule: 'SAT 0900', count: '08/10 Valid', icon: Clock },
        ].map((group, gIdx) => (
          <section key={gIdx} className="bg-surface-dim border border-outline overflow-hidden">
            <div className="px-10 py-8 border-b border-outline flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-8">
                <div className="w-16 h-16 border border-outline flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all">
                  <group.icon size={24} />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-white tracking-tighter uppercase leading-none mb-2">{group.title}</h3>
                  <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-[0.4em]">Lead_{group.instructor} // Schedule_{group.schedule}</span>
                </div>
              </div>
              <span className="text-[9px] font-black text-white border border-white/20 px-6 py-2 uppercase tracking-widest">
                {group.count}
              </span>
            </div>
            <div className="overflow-x-auto border-t border-outline">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-outline">
                    <th className="px-10 py-6 text-[9px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Entity Name</th>
                    <th className="px-10 py-6 text-[9px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Volume</th>
                    <th className="px-10 py-6 text-[9px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Due_Cycle</th>
                    <th className="px-10 py-6 text-[9px] font-black text-on-surface-variant uppercase tracking-[0.2em] text-center">State</th>
                    <th className="px-10 py-6 text-[9px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Channel</th>
                    <th className="px-10 py-6 text-[9px] font-black text-on-surface-variant uppercase tracking-[0.2em] text-right">Integrity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline">
                  {gIdx === 0 ? (
                    <>
                      <TransactionRow name="Adam Lim" initials="AL" amount="RM 150.00" date="01 SEP 2026" status="Paid" method="QR Pay" />
                      <TransactionRow name="Sarah Rosli" initials="SR" amount="RM 150.00" date="01 SEP 2026" status="Overdue" method="" />
                      <TransactionRow name="Jason Tan" initials="JT" amount="RM 150.00" date="01 SEP 2026" status="Pending" method="Bank Transfer" />
                    </>
                  ) : (
                    <TransactionRow name="Maya Elizabeth" initials="ME" amount="RM 280.00" date="05 SEP 2026" status="Paid" method="Cash" />
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </motion.div>
  );
}
