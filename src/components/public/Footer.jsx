import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Dumbbell, Mail, Phone, MapPin, Send, Instagram, Facebook, Youtube, Shield } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success('Successfully subscribed to FitFlow newsletter!');
    setEmail('');
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400">
      
      {/* Upper Footer: Branding, Info, Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Gym Brand block */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-gym-accent rounded-xl text-slate-950">
              <Dumbbell className="w-5 h-5" />
            </div>
            <span className="text-lg font-black text-white font-display tracking-tight">
              FIT<span className="text-gym-accent">FLOW</span>
            </span>
          </Link>
          <p className="text-xs leading-relaxed text-slate-400">
            FitFlow is a state-of-the-art training studio dedicated to empowering individuals on their athletic health journeys. Premium training systems, expert coaches, and supportive community.
          </p>
          
          {/* Social icons */}
          <div className="flex items-center gap-3.5 pt-2">
            <a href="#" className="p-2 bg-slate-800 hover:bg-gym-accent hover:text-slate-950 rounded-xl transition-all"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="p-2 bg-slate-800 hover:bg-gym-accent hover:text-slate-950 rounded-xl transition-all"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="p-2 bg-slate-800 hover:bg-gym-accent hover:text-slate-950 rounded-xl transition-all"><Youtube className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Operating Hours block */}
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display mb-4">
            Opening Hours
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li className="flex justify-between border-b border-slate-800 pb-1.5">
              <span>Weekdays (Mon-Fri)</span>
              <strong className="text-white">05:00 AM - 10:00 PM</strong>
            </li>
            <li className="flex justify-between border-b border-slate-800 pb-1.5">
              <span>Saturdays</span>
              <strong className="text-white">06:00 AM - 08:00 PM</strong>
            </li>
            <li className="flex justify-between pb-1">
              <span>Sundays</span>
              <strong className="text-gym-accent uppercase font-bold">Closed</strong>
            </li>
          </ul>
        </div>

        {/* Quick Links block */}
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link to="/about" className="hover:text-gym-accent transition-colors">Our Story & Staff</Link></li>
            <li><Link to="/services" className="hover:text-gym-accent transition-colors">Workout Classes</Link></li>
            <li><Link to="/pricing" className="hover:text-gym-accent transition-colors">Membership Pricing</Link></li>
            <li><Link to="/contact" className="hover:text-gym-accent transition-colors">Location & Contact</Link></li>
            <li><Link to="/login" className="hover:text-gym-accent transition-colors flex items-center gap-1"><Shield className="w-3 h-3 text-gym-accent" /> Staff Login Portal</Link></li>
          </ul>
        </div>

        {/* Contact Info / Newsletter block */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display mb-4">
            Newsletter
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Subscribe to our weekly news list to receive nutrition tips and membership promotions.
          </p>

          <form onSubmit={handleSubscribe} className="relative mt-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700/60 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-gym-accent focus:border-gym-accent"
            />
            <button 
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-gym-accent hover:bg-gym-accent-hover text-slate-950 rounded-lg transition-all"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Lower Footer: Copyright details */}
      <div className="bg-slate-950 py-6 text-center text-xs border-t border-slate-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>&copy; {new Date().getFullYear()} FitFlow Gym Management System. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-[10px] text-slate-500">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
