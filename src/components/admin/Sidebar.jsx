import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  Award, 
  DollarSign, 
  Mail, 
  FileText, 
  Settings, 
  LogOut,
  Dumbbell
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { logout, currentUser } = useAuth();

  const navigation = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Members', path: '/admin/members', icon: Users },
    { name: 'Attendance', path: '/admin/attendance', icon: CalendarCheck },
    { name: 'Membership Plans', path: '/admin/plans', icon: Award },
    { name: 'Payments', path: '/admin/payments', icon: DollarSign },
    { name: 'Inquiries', path: '/admin/inquiries', icon: Mail },
    { name: 'Reports', path: '/admin/reports', icon: FileText },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Navigation Panel */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-40 flex flex-col w-64 bg-slate-900 border-r border-slate-800 text-slate-300 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Gym Brand Header */}
        <div className="flex items-center gap-3 px-6 h-18 border-b border-slate-800 flex-shrink-0">
          <div className="p-2 bg-gym-accent rounded-xl text-slate-950 shadow-lg shadow-gym-accent/10">
            <Dumbbell className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-black text-white font-display tracking-tight leading-tight">
              FITFLOW
            </h1>
            <span className="text-[10px] font-bold text-gym-accent uppercase tracking-wider">
              Management backend
            </span>
          </div>
        </div>

        {/* Admin Short Profile */}
        <div className="p-4 mx-4 my-3 bg-slate-800/40 border border-slate-800/60 rounded-2xl flex items-center gap-3 flex-shrink-0">
          <img 
            src={currentUser?.avatar} 
            alt="Admin" 
            className="w-10 h-10 rounded-full object-cover border-2 border-gym-accent"
          />
          <div className="overflow-hidden">
            <h4 className="text-xs font-bold text-white font-display truncate">
              {currentUser?.name || 'Administrator'}
            </h4>
            <span className="text-[10px] text-slate-400 font-semibold truncate block">
              {currentUser?.gymName || 'FitFlow Elite Gym'}
            </span>
          </div>
        </div>

        {/* Scrolling Navigation Links */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto pt-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => {
                  // Auto-close sidebar on mobile after clicking
                  if (window.innerWidth < 1024) toggleSidebar();
                }}
                className={({ isActive }) => 
                  `flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${
                    isActive 
                      ? 'bg-gym-accent text-slate-950 shadow-md shadow-gym-accent/15'
                      : 'hover:bg-slate-800/50 hover:text-white text-slate-400'
                  }`
                }
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer Log Out button */}
        <div className="p-4 border-t border-slate-800 flex-shrink-0">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold text-slate-400 hover:text-rose-400 hover:bg-slate-800/30 rounded-xl transition-all cursor-pointer"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
