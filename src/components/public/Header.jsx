import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Dumbbell, Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';

const Header = () => {
  const { currentUser } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Shrink and add glass background on window scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Membership Plans', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 dark:bg-gym-dark-950/95 backdrop-blur-md shadow-lg border-b border-slate-200/50 dark:border-slate-800/40 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo Link */}
        <Link to="/" className="flex items-center gap-2">
          <div className="p-2 bg-gym-accent rounded-xl text-slate-950 shadow-md">
            <Dumbbell className="w-5.5 h-5.5" />
          </div>
          <span className="text-xl font-extrabold text-slate-900 dark:text-white font-display tracking-tight leading-none">
            FIT<span className="text-primary-500 dark:text-gym-accent">FLOW</span>
          </span>
        </Link>

        {/* Desktop Navigation Link items */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => 
                `text-sm font-bold tracking-wide transition-colors ${
                  isActive 
                    ? 'text-primary-600 dark:text-gym-accent font-extrabold'
                    : scrolled
                      ? 'text-slate-600 hover:text-primary-600 dark:text-slate-300 dark:hover:text-gym-accent'
                      : 'text-slate-700 hover:text-primary-600 dark:text-slate-200 dark:hover:text-gym-accent'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Utility: Theme + Admin Portal Button */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-gym-accent hover:bg-slate-100 dark:hover:bg-gym-dark-800 transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <Link
            to={currentUser ? "/admin/dashboard" : "/login"}
            className="flex items-center gap-2 text-xs font-black uppercase tracking-wider px-5 py-3 rounded-xl bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-gym-accent-hover shadow-md hover:shadow-lg transition-all"
          >
            <span>{currentUser ? "Dashboard" : "Admin Portal"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Navbar Hamburger & Tools toggler */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-gym-accent hover:bg-slate-100 dark:hover:bg-gym-dark-800 transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-gym-dark-800 transition-colors"
          >
            {isOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay navigation */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white dark:bg-gym-dark-950 border-b border-slate-200/60 dark:border-slate-800/60 shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-5 pt-3 pb-6 space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => 
                  `block text-base font-bold py-2 border-b border-slate-100 dark:border-slate-800/40 ${
                    isActive ? 'text-primary-600 dark:text-gym-accent' : 'text-slate-600 dark:text-slate-300'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to={currentUser ? "/admin/dashboard" : "/login"}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider w-full py-3.5 rounded-xl bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 shadow-md transition-all"
            >
              <span>{currentUser ? "Dashboard" : "Admin Portal"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
