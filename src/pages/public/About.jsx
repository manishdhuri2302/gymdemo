import React from 'react';
import { ShieldCheck, Heart, Award, Sparkles, Trophy, Users } from 'lucide-react';

const About = () => {
  const values = [
    { title: 'Safety First', desc: 'All equipment undergoes rigid weekly calibration checks, and every trainer is CPR/AED certified.', icon: ShieldCheck, color: 'text-emerald-500 bg-emerald-500/10' },
    { title: 'Premium Standards', desc: 'We invest only in top-tier biomechanically correct systems to maximize muscular recruitment.', icon: Trophy, color: 'text-gym-accent bg-gym-accent/10' },
    { title: 'Supportive Tribe', desc: 'No egos. We foster a highly encouraging, goal-oriented athletic environment for everyone.', icon: Users, color: 'text-indigo-500 bg-indigo-500/10' },
  ];

  const milestones = [
    { year: '2022', title: 'FitFlow Founded', desc: 'Launched our first core facility with 120 prime lifting systems.' },
    { year: '2024', title: 'E-Attendance Integration', desc: 'Equipped our registers with automated calendar check-ins and mock QR logs.' },
    { year: '2026', title: 'FitFlow Expansion', desc: 'Broadened our facilities to include specialized high-altitude training zones.' }
  ];

  return (
    <div className="bg-slate-50 dark:bg-gym-dark-950 text-slate-800 dark:text-slate-100 min-h-screen pt-18">
      
      {/* Page Header */}
      <section className="bg-slate-900 py-16 sm:py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200" 
            alt="Gym weight stack" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-xl mx-auto space-y-3 px-4">
          <span className="text-[10px] font-black uppercase text-gym-accent tracking-widest block">
            Our history & culture
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight leading-none">
            ABOUT FITFLOW
          </h1>
          <div className="h-1 w-12 bg-gym-accent mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-slate-400 mt-3 font-medium">
            Discover the philosophy and team driving our premium athletic fitness standards.
          </p>
        </div>
      </section>

      {/* Philosophy Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-[10px] font-black uppercase text-primary-500 dark:text-gym-accent tracking-widest block">
            Core Philosophy
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display uppercase leading-tight">
            WE BELIEVE IN SCIENTIFIC ATHLETIC TRAINING
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            At FitFlow, we reject the notion of random routines. We focus on structured progressive overloading, science-backed nutritional targets, and meticulous metrics tracking (attendance, schedules, payments) to secure sustainable, permanent health improvements.
          </p>
          <div className="p-5 bg-white dark:bg-gym-dark-900 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl flex gap-4 items-start shadow-md">
            <Sparkles className="w-6 h-6 text-gym-accent flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase font-display">
                State-of-the-art facility
              </h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Featuring high-end customized machinery from Hammer Strength, Eleiko bar racks, and pristine locker rooms equipped with dry saunas.
              </p>
            </div>
          </div>
        </div>
        <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video sm:aspect-square">
          <img 
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=600" 
            alt="FitFlow Strength Equipment Room" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Values Grid */}
      <section className="bg-slate-100 dark:bg-gym-dark-900/60 border-y border-slate-200/50 dark:border-slate-800/40 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <span className="text-[10px] font-black uppercase text-primary-500 tracking-widest block">Our Core Pillars</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display uppercase">WE TRAIN WITH INTENSITY & INTEGRITY</h2>
            <div className="h-1 w-12 bg-gym-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div key={idx} className="p-6 bg-white dark:bg-gym-dark-900 border border-slate-200/60 dark:border-slate-800/50 rounded-2xl shadow-md text-center flex flex-col items-center">
                  <div className={`p-3.5 rounded-xl w-fit ${v.color} mb-5`}>
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight mb-2">
                    {v.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] font-black uppercase text-primary-500 dark:text-gym-accent tracking-widest block">
            Our Journey
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display uppercase">
            FITFLOW EVOLUTION TIMELINE
          </h2>
          <div className="h-1 w-12 bg-gym-accent mx-auto rounded-full" />
        </div>

        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 max-w-2xl mx-auto pl-6 sm:pl-8 space-y-12">
          {milestones.map((m, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline dot */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-slate-900 dark:bg-gym-accent border-4 border-slate-50 dark:border-gym-dark-950 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <div className="w-1.5 h-1.5 rounded-full bg-white dark:bg-slate-950" />
              </div>
              
              <span className="text-base font-black text-primary-600 dark:text-gym-accent font-display">
                {m.year}
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display uppercase mt-0.5">
                {m.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;
