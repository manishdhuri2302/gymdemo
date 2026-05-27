import React, { useState } from 'react';
import { Dumbbell, Heart, Flame, ShieldAlert, Award, Calendar, Zap, Sparkles } from 'lucide-react';

const Services = () => {
  const [activeDay, setActiveDay] = useState('Monday');

  const classes = [
    { name: 'Beast Strength', desc: 'Master major barbell movements: deadlifts, back squats, and bench presses. Emphasizes progressive loading protocols.', duration: '60 mins', level: 'Advanced', icon: Dumbbell, color: 'text-gym-accent bg-gym-accent/15' },
    { name: 'Cardio Core HIIT', desc: 'High-intensity conditioning circuits using rowing systems, kettlebells, and bodyweight intervals.', duration: '45 mins', level: 'Moderate', icon: Flame, color: 'text-rose-500 bg-rose-500/10' },
    { name: 'Vinyasa Power Flow', desc: 'Active yoga sequences focusing on structural alignment, flexibility, balance, and breathing core controls.', duration: '50 mins', level: 'Beginner', icon: Heart, color: 'text-emerald-500 bg-emerald-500/10' },
    { name: 'Athletic Conditioning', desc: 'Sports-inspired performance speed drills, agility ladder intervals, and sled push-pull operations.', duration: '60 mins', level: 'Advanced', icon: Zap, color: 'text-indigo-500 bg-indigo-500/10' }
  ];

  const timetable = {
    Monday: [
      { time: '07:00 AM', name: 'Cardio Core HIIT', coach: 'Sarah Connor' },
      { time: '12:00 PM', name: 'Beast Strength', coach: 'Coach Marcus' },
      { time: '06:00 PM', name: 'Athletic Conditioning', coach: 'Elena Rostova' }
    ],
    Tuesday: [
      { time: '07:00 AM', name: 'Vinyasa Power Flow', coach: 'Sarah Connor' },
      { time: '12:00 PM', name: 'Cardio Core HIIT', coach: 'Elena Rostova' },
      { time: '06:00 PM', name: 'Beast Strength', coach: 'Coach Marcus' }
    ],
    Wednesday: [
      { time: '07:00 AM', name: 'Cardio Core HIIT', coach: 'Sarah Connor' },
      { time: '12:00 PM', name: 'Athletic Conditioning', coach: 'Elena Rostova' },
      { time: '06:00 PM', name: 'Vinyasa Power Flow', coach: 'Coach Marcus' }
    ],
    Thursday: [
      { time: '07:00 AM', name: 'Vinyasa Power Flow', coach: 'Sarah Connor' },
      { time: '12:00 PM', name: 'Beast Strength', coach: 'Coach Marcus' },
      { time: '06:00 PM', name: 'Cardio Core HIIT', coach: 'Elena Rostova' }
    ],
    Friday: [
      { time: '07:00 AM', name: 'Cardio Core HIIT', coach: 'Sarah Connor' },
      { time: '12:00 PM', name: 'Athletic Conditioning', coach: 'Elena Rostova' },
      { time: '06:00 PM', name: 'Beast Strength', coach: 'Coach Marcus' }
    ],
    Saturday: [
      { time: '09:00 AM', name: 'Vinyasa Power Flow', coach: 'Sarah Connor' },
      { time: '11:00 AM', name: 'Beast Strength', coach: 'Coach Marcus' },
      { time: '04:00 PM', name: 'Cardio Core HIIT', coach: 'Elena Rostova' }
    ]
  };

  const days = Object.keys(timetable);

  return (
    <div className="bg-slate-50 dark:bg-gym-dark-950 text-slate-800 dark:text-slate-100 min-h-screen pt-18">
      
      {/* Page Header */}
      <section className="bg-slate-900 py-16 sm:py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200" 
            alt="Gym barbell lifting" 
            className="w-full h-full object-cover opacity-15"
          />
        </div>
        <div className="relative z-10 max-w-xl mx-auto space-y-3 px-4">
          <span className="text-[10px] font-black uppercase text-gym-accent tracking-widest block">
            Train with purpose
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight leading-none">
            WORKOUT PROGRAMS
          </h1>
          <div className="h-1 w-12 bg-gym-accent mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-slate-400 mt-3 font-medium">
            Explore our specialized weightlifting, high-intensity cardio, and flexibility programs.
          </p>
        </div>
      </section>

      {/* Classes Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {classes.map((c, idx) => {
            const Icon = c.icon;
            return (
              <div 
                key={idx} 
                className="p-6 bg-white dark:bg-gym-dark-900 border border-slate-200/60 dark:border-slate-800/50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl w-fit ${c.color}`}>
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight">
                      {c.name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {c.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/40 pt-4 mt-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    Class Length: <strong className="text-slate-700 dark:text-slate-300">{c.duration}</strong>
                  </span>
                  <span className={`px-2.5 py-1 rounded-full ${
                    c.level === 'Advanced' 
                      ? 'bg-rose-100 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400' 
                      : c.level === 'Moderate'
                      ? 'bg-indigo-100 dark:bg-indigo-950/30 text-indigo-600'
                      : 'bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600'
                  }`}>
                    {c.level}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Timetable Calendar Section */}
      <section className="bg-slate-100 dark:bg-gym-dark-900/60 border-t border-b border-slate-200/50 dark:border-slate-800/40 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
            <span className="text-[10px] font-black uppercase text-primary-500 tracking-widest block">
              Weekly Timetable
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display uppercase">
              ATHLETIC CLASS SCHEDULES
            </h2>
            <div className="h-1 w-12 bg-gym-accent mx-auto rounded-full" />
          </div>

          {/* Timetable Days Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-3xl mx-auto">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeDay === day
                    ? 'bg-primary-600 text-white shadow-md shadow-primary-500/10'
                    : 'bg-white dark:bg-gym-dark-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Timetable Slots display */}
          <div className="max-w-3xl mx-auto bg-white dark:bg-gym-dark-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl shadow-xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800/40">
            {timetable[activeDay].map((slot, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 gap-3 hover:bg-slate-50/50 dark:hover:bg-gym-dark-800/20 transition-all">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-slate-100 dark:bg-gym-dark-800 text-slate-500 dark:text-gym-accent rounded-xl">
                    <Calendar className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase font-display">
                      {slot.name}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
                      Coached by: <strong className="text-slate-500 dark:text-slate-300">{slot.coach}</strong>
                    </span>
                  </div>
                </div>
                
                <span className="text-xs font-black text-primary-600 dark:text-gym-accent bg-primary-50 dark:bg-gym-accent/10 px-3 py-1.5 rounded-lg border border-primary-100/30 dark:border-gym-accent/10">
                  {slot.time}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};

export default Services;
