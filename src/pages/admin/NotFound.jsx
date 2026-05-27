import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Dumbbell } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen relative flex items-center justify-center bg-slate-950 p-4 text-center overflow-hidden">
      
      {/* Background weight stack backdrop */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200" 
          alt="Gym plates stack close up" 
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-slate-950/80" />
      </div>

      {/* Main card box */}
      <div className="relative z-10 max-w-md bg-white/5 border border-white/15 rounded-3xl p-8 space-y-6 backdrop-blur-md shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="p-4 bg-gym-accent/15 text-gym-accent border border-gym-accent/30 rounded-full w-fit mx-auto animate-bounce">
          <Dumbbell className="w-12 h-12" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-6xl font-black text-white font-display tracking-tight">404</h1>
          <h3 className="text-lg font-bold text-gym-accent uppercase tracking-wider font-display">
            Muscle Group Missing!
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
            The page you are trying to lift does not exist. It may have been moved or retired from our training schedule.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-6 py-3.5 bg-gym-accent text-slate-950 hover:bg-gym-accent-hover rounded-xl shadow-md transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>

    </div>
  );
};

export default NotFound;
