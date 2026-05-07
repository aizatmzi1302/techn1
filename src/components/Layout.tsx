
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Users, 
  WalletCards, 
  MessageSquare, 
  Settings, 
  LogOut,
  Plus,
  Search,
  Bell,
  HelpCircle,
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
}

const SidebarItem = ({ to, icon: Icon, label }: SidebarItemProps) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `
        flex items-center gap-3 px-6 py-4 transition-all duration-300 relative group
        ${isActive 
          ? 'text-primary' 
          : 'text-on-surface-variant hover:text-white'}
      `}
    >
      <Icon size={18} />
      <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{label}</span>
      <div className={`absolute left-0 w-0.5 h-full bg-primary transition-all duration-300 
        ${to === window.location.pathname ? 'opacity-100' : 'opacity-0'}
      `} />
    </NavLink>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-surface">
      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full w-20 md:w-64 z-50 flex flex-col border-r bg-surface border-outline">
        <div className="p-10 flex flex-col items-center md:items-start">
          <h1 className="text-3xl font-black text-white leading-none">H.</h1>
          <div className="hidden md:block mt-8 vertical-brand text-[10px] uppercase tracking-[0.4em] text-on-surface-variant opacity-30 select-none [writing-mode:vertical-rl] rotate-180">
            OPERATOR ARCHIVE MMXXVI
          </div>
        </div>

        <nav className="flex-1 mt-10">
          <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem to="/classes" icon={CalendarDays} label="Classes" />
          <SidebarItem to="/students" icon={Users} label="Students" />
          <SidebarItem to="/payments" icon={WalletCards} label="Payments" />
          <SidebarItem to="/communications" icon={MessageSquare} label="Communications" />
        </nav>

        <div className="mt-auto space-y-4 pb-10 flex flex-col items-center md:items-stretch px-4">
          <button className="w-12 h-12 md:w-full md:h-auto md:py-4 bg-primary text-on-primary rounded-full md:rounded-none flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all">
            <Plus size={18} />
            <span className="hidden md:block">New Class</span>
          </button>
          
          <div className="hidden md:flex flex-col border-t border-outline pt-4">
            <SidebarItem icon={Settings} to="/settings" label="Settings" />
            <SidebarItem icon={LogOut} to="/logout" label="Logout" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="ml-20 md:ml-64 flex-1 flex flex-col min-w-0">
        {/* TopAppBar */}
        <header className="fixed top-0 right-0 w-[calc(100%-5rem)] md:w-[calc(100%-16rem)] z-40 bg-surface/90 backdrop-blur-xl flex justify-between items-center h-20 px-10 border-b border-outline">
          <div className="flex items-center gap-6 flex-1 max-w-sm">
            <div className="relative w-full group">
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="SEARCH ARCHIVE" 
                className="w-full pl-8 pr-4 py-2 bg-transparent text-[10px] font-black uppercase tracking-[0.2em] outline-none placeholder:text-on-surface-variant/30"
              />
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden sm:flex items-center gap-6 text-on-surface-variant">
              <button className="hover:text-primary transition-colors"><Bell size={18} /></button>
              <button className="hover:text-primary transition-colors"><HelpCircle size={18} /></button>
            </div>
            
            <div className="flex items-center gap-4 pl-8 border-l border-outline">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-white uppercase tracking-widest">Aminah S.</p>
                <p className="text-[8px] font-bold text-primary uppercase tracking-[0.2em]">Operator</p>
              </div>
              <div className="w-10 h-10 bg-primary-container border border-outline relative">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=128&h=128&auto=format&fit=crop" 
                  alt="Profile" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mt-20 p-10 md:p-16 max-w-[1400px] mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
};
