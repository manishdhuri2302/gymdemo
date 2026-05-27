import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { Dumbbell, Mail, Lock, ShieldAlert, Sparkles, KeyRound, ArrowLeft } from 'lucide-react';

const Login = () => {
  const { login, resetPassword } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error('Please fill in all credentials.');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      toast.success('Admin authentication successful! Welcome back.');
      navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.message || 'Authentication failed. Please verify credentials.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your admin email address first.');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email);
      toast.success('Password recovery link has been dispatched to your email.');
      setForgotMode(false);
    } catch (err) {
      toast.error(err.message || 'Reset triggered an error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillQuickCredentials = () => {
    setEmail('admin@fitflow.com');
    setPassword('password123');
    toast.success('Admin credentials preset applied.');
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-slate-950 p-4 sm:p-6 overflow-hidden">
      
      {/* 1. Athletic Background Image & gradients */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200" 
          alt="Gym Barbell Close Up" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs" />
      </div>

      {/* 2. Login Card Container */}
      <div className="relative w-full max-w-md bg-white/10 dark:bg-gym-dark-900/60 backdrop-blur-md border border-white/10 dark:border-slate-800/40 rounded-3xl shadow-2xl p-6 sm:p-8 z-10 flex flex-col justify-between animate-in zoom-in-95 duration-200">
        
        <div className="space-y-6">
          {/* Logo Branding */}
          <div className="flex flex-col items-center text-center space-y-2">
            <Link to="/" className="p-2.5 bg-gym-accent rounded-xl text-slate-950 shadow-lg shadow-gym-accent/20 mb-1">
              <Dumbbell className="w-6 h-6 animate-pulse" />
            </Link>
            <h2 className="text-2xl font-black text-white font-display tracking-tight leading-none">
              FITFLOW PORTAL
            </h2>
            <span className="text-[10px] font-bold text-gym-accent uppercase tracking-wider">
              Secure Staff Authentication
            </span>
          </div>

          {/* Switchable login / recovery form */}
          {!forgotMode ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Admin Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="email" 
                    placeholder="admin@fitflow.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-900/50 border border-slate-700/60 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-gym-accent"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Password</label>
                  <button 
                    type="button"
                    onClick={() => setForgotMode(true)}
                    className="text-[9px] font-bold text-gym-accent hover:underline focus:outline-none cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="password" 
                    placeholder="password123" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-900/50 border border-slate-700/60 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-gym-accent"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center py-3.5 rounded-xl text-xs font-black uppercase tracking-wider bg-gym-accent text-slate-950 hover:bg-gym-accent-hover shadow-lg hover:shadow-xl transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Authenticating Staff...' : 'Sign In To Dashboard'}
              </button>
            </form>
          ) : (
            /* Forgot Password Flow */
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div className="p-4 bg-gym-accent/5 border border-gym-accent/15 rounded-xl flex gap-3 text-xs text-slate-300">
                <KeyRound className="w-5 h-5 text-gym-accent flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Enter your registered administrator email address below. We'll transmit a secure link to reset your account credentials.
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Admin Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="email" 
                    placeholder="admin@fitflow.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-900/50 border border-slate-700/60 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-gym-accent"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setForgotMode(false)}
                  className="flex-1 py-3 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-750 transition-all border border-slate-750 cursor-pointer"
                >
                  Back To Sign In
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 bg-gym-accent text-slate-950 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-gym-accent-hover transition-all cursor-pointer disabled:opacity-50"
                >
                  {loading ? 'Dispatched...' : 'Dispatch Reset'}
                </button>
              </div>
            </form>
          )}

          {/* Quick-credentials Preset (Shown when not in forgot mode) */}
          {!forgotMode && (
            <div className="pt-4 border-t border-white/5 space-y-3">
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                <span>Demo Sandbox Mode</span>
                <span className="flex items-center gap-1 text-gym-accent"><Sparkles className="w-3 h-3" /> Quick fill</span>
              </div>
              <button
                onClick={fillQuickCredentials}
                className="w-full py-3 bg-slate-800/40 hover:bg-slate-800/80 border border-slate-800 text-[11px] font-bold text-slate-300 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Apply admin@fitflow.com credentials</span>
              </button>
            </div>
          )}
        </div>

        {/* Foot links */}
        <div className="pt-6 text-center text-xs">
          <Link to="/" className="text-slate-500 hover:text-slate-300 inline-flex items-center gap-1.5 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Public Homepage</span>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;
