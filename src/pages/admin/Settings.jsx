import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { seedDatabase } from '../../firebase/db';
import { 
  Settings as SettingsIcon, ShieldCheck, Database, KeyRound, 
  MapPin, Phone, Mail, Dumbbell, Save, RefreshCw, Sparkles 
} from 'lucide-react';

const Settings = () => {
  const { currentUser, updateAdminProfile } = useAuth();
  
  // Gym Details Form
  const [gymName, setGymName] = useState(currentUser?.gymName || 'FitFlow Premium Gym');
  const [address, setAddress] = useState('123 Powerlifting Arena, Gym Road, NY 10001');
  const [phone, setPhone] = useState('+1 888 555 GYMS');
  const [email, setEmail] = useState('support@fitflow.com');
  const [savingGym, setSavingGym] = useState(false);

  // Security Form State
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  // Seeding State
  const [seeding, setSeeding] = useState(false);

  const handleUpdateGym = async (e) => {
    e.preventDefault();
    setSavingGym(true);
    try {
      await updateAdminProfile({
        name: currentUser?.name || 'Administrator',
        avatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
        gymName: gymName
      });
      // Save other meta locally for simulation
      localStorage.setItem('gym_address', address);
      localStorage.setItem('gym_phone', phone);
      localStorage.setItem('gym_email', email);
      
      toast.success('Gym operational details updated successfully.');
    } catch (err) {
      toast.error('Failed to update details.');
    } finally {
      setSavingGym(false);
    }
  };

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      toast.error('Please enter old and new passwords.');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('New password must contain at least 6 characters.');
      return;
    }

    setSavingPassword(true);
    setTimeout(() => {
      toast.success('Admin password updated successfully! Session remains valid.');
      setOldPassword('');
      setNewPassword('');
      setSavingPassword(false);
    }, 1000);
  };

  const handleForceSeed = async () => {
    if (window.confirm('WARNING: Force seeding will wipe all current local database entries and override them with standard mock plans, members, payments, and attendance. Proceed?')) {
      setSeeding(true);
      try {
        await seedDatabase(true);
        toast.success('Database seeded and reset successfully! Reloading...');
        setTimeout(() => {
          window.location.reload();
        }, 1200);
      } catch (err) {
        toast.error('Seeding triggered an error.');
      } finally {
        setSeeding(false);
      }
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header controls */}
      <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            System configs
          </span>
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-display uppercase tracking-tight">
            Administrative Settings Panel
          </h3>
        </div>
      </div>

      {/* 2. Main Config grids */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Gym Profile & Password Security */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Gym operational details */}
          <div className="glass-card p-5 sm:p-6 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight border-b border-slate-100 dark:border-slate-800/40 pb-3 flex items-center gap-2">
                <Dumbbell className="w-4 h-4 text-gym-accent animate-pulse" /> Gym Operational Profile
              </h4>
              <p className="text-[10px] text-slate-400 mt-1">Configure gym coordinates shown on printable receipts and landing footers.</p>
            </div>

            <form onSubmit={handleUpdateGym} className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Gym Studio Name</label>
                  <input 
                    type="text" 
                    value={gymName}
                    onChange={(e) => setGymName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Contact Phone Line</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Support Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Arena Address Coordinates</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingGym}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{savingGym ? 'Saving Coordinates...' : 'Save Profile Changes'}</span>
              </button>
            </form>
          </div>

          {/* Admin password security */}
          <div className="glass-card p-5 sm:p-6 space-y-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight border-b border-slate-100 dark:border-slate-800/40 pb-3 flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-slate-400" /> Security Credentials
              </h4>
              <p className="text-[10px] text-slate-400 mt-1">Simulate updating secure administrative dashboard password credentials.</p>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Old Password</label>
                  <input 
                    type="password" 
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="e.g. password123"
                    className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">New Password</label>
                  <input 
                    type="password" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="min 6 characters"
                    className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingPassword}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-950 text-white dark:bg-gym-dark-800 dark:text-slate-200 hover:bg-slate-800 rounded-xl shadow-md transition-all cursor-pointer disabled:opacity-50"
              >
                <KeyRound className="w-4 h-4" />
                <span>{savingPassword ? 'Updating Password...' : 'Save Password Changes'}</span>
              </button>
            </form>
          </div>

        </div>

        {/* Right Side: Database seeding / mock controllers */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-5 sm:p-6 space-y-6 border border-indigo-500/20 dark:border-gym-accent/20">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight flex items-center gap-2">
                <Database className="w-4 h-4 text-indigo-500 dark:text-gym-accent" /> Sandbox seeder
              </h4>
              <p className="text-[10px] text-slate-400">Database resets and mock files controls.</p>
            </div>

            <div className="p-4 bg-indigo-500/5 dark:bg-gym-accent/5 border border-indigo-500/10 dark:border-gym-accent/15 rounded-xl flex gap-3 text-xs text-slate-400 dark:text-slate-300">
              <Sparkles className="w-5 h-5 text-indigo-500 dark:text-gym-accent flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed text-[11px]">
                Clicking the reset button below overrides the active LocalStorage/Firebase databases, seeding standard membership plans, roster members, transactions, checked-in logs, and messages!
              </p>
            </div>

            <button
              onClick={handleForceSeed}
              disabled={seeding}
              className="w-full flex items-center justify-center gap-1.5 py-3 rounded-xl text-xs font-black uppercase tracking-wider bg-indigo-600 text-white dark:bg-gym-accent dark:text-slate-950 hover:bg-indigo-700 dark:hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${seeding ? 'animate-spin' : ''}`} />
              <span>{seeding ? 'Seeding Database...' : 'Force Seed Database'}</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Settings;
