import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { subscribeNotifications, dismissNotification, clearAllNotifications } from '../../firebase/db';
import { Menu, Bell, Sun, Moon, LogOut, ArrowUpRight, Check, Trash2, X } from 'lucide-react';

const Navbar = ({ toggleSidebar }) => {
  const { currentUser, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const [notifications, setNotifications] = useState([]);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Derive page titles dynamically
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/dashboard')) return 'Dashboard Overview';
    if (path.includes('/members')) return 'Members Directory';
    if (path.includes('/attendance')) return 'Attendance Ledger';
    if (path.includes('/plans')) return 'Membership Tiers';
    if (path.includes('/payments')) return 'Financial Transactions';
    if (path.includes('/inquiries')) return 'Public Site Inquiries';
    if (path.includes('/reports')) return 'Analytical Reports';
    if (path.includes('/settings')) return 'System Settings';
    if (path.includes('/profile')) return 'Admin Profile';
    return 'Admin Control Panel';
  };

  // Subscribe to real-time notification records
  useEffect(() => {
    const unsubscribe = subscribeNotifications((list) => {
      setNotifications(list);
    });
    return () => unsubscribe();
  }, []);

  // Close notifications dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-18 bg-white/80 dark:bg-gym-dark-950/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/40 flex items-center justify-between px-4 sm:px-6 transition-all duration-300">
      
      {/* Left section: Sidebar Hamburger and Page Name */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-gym-dark-800 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
            {getPageTitle()}
          </h2>
        </div>
      </div>

      {/* Right section: System Utilities */}
      <div className="flex items-center gap-2 sm:gap-3.5">
        
        {/* Public Website portal link */}
        <Link 
          to="/"
          className="hidden sm:flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-gym-accent px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-gym-dark-800 transition-all"
        >
          <span>Public Site</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>

        {/* Theme Switching toggle button */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-gym-accent hover:bg-slate-100 dark:hover:bg-gym-dark-800 transition-colors cursor-pointer"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Dynamic Notification Bell and panel */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowNotifDropdown(!showNotifDropdown)}
            className={`p-2.5 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-gym-accent hover:bg-slate-100 dark:hover:bg-gym-dark-800 transition-colors cursor-pointer ${
              showNotifDropdown ? 'bg-slate-100 dark:bg-gym-dark-800 text-slate-900 dark:text-white' : ''
            }`}
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-extrabold text-white animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifDropdown && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white dark:bg-gym-dark-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-3">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800/60 bg-slate-50 dark:bg-gym-dark-950">
                <span className="text-sm font-bold text-slate-800 dark:text-white font-display flex items-center gap-2">
                  <Bell className="w-4 h-4 text-gym-accent" />
                  Notifications ({notifications.length})
                </span>
                {notifications.length > 0 && (
                  <button 
                    onClick={clearAllNotifications}
                    className="text-xs font-bold text-rose-500 hover:text-rose-600 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear All
                  </button>
                )}
              </div>

              {/* Notification Body List */}
              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/40">
                {notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
                    <Check className="w-8 h-8 text-emerald-500 bg-emerald-100 dark:bg-emerald-950/30 p-1.5 rounded-full mb-2" />
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">All caught up!</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">No new system alerts to review.</p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      className={`flex gap-3 p-4 hover:bg-slate-50 dark:hover:bg-gym-dark-800/30 transition-colors group ${
                        !notif.read ? 'bg-primary-50/20 dark:bg-gym-accent/5' : ''
                      }`}
                    >
                      {/* Notification Icons */}
                      <div className="flex-shrink-0 mt-0.5">
                        <div className={`w-2 h-2 rounded-full mt-1.5 ${
                          notif.type === 'alert' 
                            ? 'bg-rose-500' 
                            : notif.type === 'message' 
                            ? 'bg-indigo-500' 
                            : 'bg-amber-500'
                        }`} />
                      </div>

                      {/* Content details */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          {notif.title}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed break-words">
                          {notif.message}
                        </p>
                        <span className="text-[9px] text-slate-400 font-medium block mt-1.5">
                          {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " - " + new Date(notif.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      {/* Dismiss Action */}
                      <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => dismissNotification(notif.id)}
                          className="p-1 rounded-md text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-gym-dark-800 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Separator line */}
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />

        {/* Profile Avatar Card */}
        <Link 
          to="/admin/profile" 
          className="flex items-center gap-2 group cursor-pointer"
        >
          <img 
            src={currentUser?.avatar} 
            alt="Admin profile" 
            className="w-9 h-9 rounded-full object-cover border border-slate-200 dark:border-slate-800 group-hover:border-gym-accent transition-all"
          />
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
