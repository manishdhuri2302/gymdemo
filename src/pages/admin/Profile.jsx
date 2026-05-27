import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { User, Dumbbell, Save, Image, Mail } from 'lucide-react';

const Profile = () => {
  const { currentUser, updateAdminProfile } = useAuth();

  const [name, setName] = useState(currentUser?.name || 'FitFlow Manager');
  const [gymName, setGymName] = useState(currentUser?.gymName || 'FitFlow Premium Gym');
  const [avatar, setAvatar] = useState(currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200');
  const [updating, setUpdating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !gymName.trim()) {
      toast.error('Please complete name and gym fields.');
      return;
    }

    setUpdating(true);
    try {
      await updateAdminProfile({
        name,
        gymName,
        avatar
      });
      toast.success('Admin personal profile saved successfully.');
    } catch (err) {
      toast.error('Failed to update admin profile.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-4">
      
      {/* 1. Header controls */}
      <div className="border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
          Personal account
        </span>
        <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-display uppercase tracking-tight">
          Admin Profile Coordinator
        </h3>
      </div>

      {/* 2. Visual layout grids */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Avatar Display card */}
        <div className="md:col-span-4 glass-card p-6 text-center space-y-4">
          <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden border-4 border-slate-100 dark:border-gym-dark-800 shadow-md">
            <img 
              src={avatar} 
              alt="Admin Profile Preview" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white font-display uppercase truncate">
              {name}
            </h4>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">
              {gymName}
            </span>
          </div>

          <div className="p-3 bg-slate-50 dark:bg-gym-dark-950/40 border border-slate-200/30 dark:border-slate-800/20 rounded-xl text-[10px] font-semibold text-slate-400 space-y-2 text-left">
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span className="truncate">{currentUser?.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Dumbbell className="w-3.5 h-3.5 text-slate-400" />
              <span>Role: Administrator</span>
            </div>
          </div>
        </div>

        {/* Right Side: Configuration Inputs Form */}
        <div className="md:col-span-8 p-6 bg-white dark:bg-gym-dark-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl shadow-xl space-y-4">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight border-b border-slate-100 dark:border-slate-800/40 pb-3 flex items-center gap-2">
              <User className="w-4 h-4 text-gym-accent" /> Profile Identity
            </h4>
            <p className="text-[10px] text-slate-400 mt-1">Update display credentials used across dashboard panels and reports compilation.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Administrator Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Gym Studio Master Name</label>
              <div className="relative">
                <Dumbbell className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={gymName}
                  onChange={(e) => setGymName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Avatar Profile Picture URL</label>
              <div className="relative">
                <Image className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="url" 
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={updating}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{updating ? 'Saving Changes...' : 'Save Profile Changes'}</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};

export default Profile;
