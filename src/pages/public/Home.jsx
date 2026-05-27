import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, ShieldAlert, Users, Award, Clock, ArrowRight, Star, Heart, CheckCircle2 } from 'lucide-react';

const Home = () => {
  const stats = [
    { label: 'Active Members', value: '500+', icon: Users },
    { label: 'Certified Trainers', value: '12+', icon: Award },
    { label: 'Workout Programs', value: '8+', icon: Dumbbell },
    { label: 'Operational Hours', value: '24/7', icon: Clock },
  ];

  const highlights = [
    { title: 'Elite Equipment', desc: 'Train with professional biomechanically correct weight systems, Hammer Strength racks, and interactive cardio consoles.', icon: Dumbbell, color: 'text-gym-accent bg-gym-accent/10' },
    { title: 'Expert Coaching', desc: 'Get personalized training plans and regular posture assessments from our certified strength and conditioning coaches.', icon: Award, color: 'text-emerald-500 bg-emerald-500/10' },
    { title: 'Athletic Nutrition', desc: 'Customized macro meal prep plans aligned with your target fitness goals: bulking, leaning, or endurance conditioning.', icon: Heart, color: 'text-rose-500 bg-rose-500/10' },
  ];

  const trainers = [
    { name: 'Coach Marcus', role: 'Head Strength Trainer', certs: 'CSCS *D, NASM-PES', image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=300' },
    { name: 'Elena Rostova', role: 'Powerlifting Specialist', certs: 'USAPL Coach L2, MSc Sports Sci', image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=300' },
    { name: 'Sarah Connor', role: 'Cardio & HIIT Coach', certs: 'ACE-GFI, CPR/AED', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300' }
  ];

  const testimonials = [
    { quote: "FitFlow completely overhauled my workout mindset. The coaches are top-tier and the equipment is easily the best in the city. The dashboard tracking makes consistency easy!", name: "Alex Mercer", progress: "Lost 18 lbs fat, Gained 10 lbs muscle" },
    { quote: "The community here keeps me motivated every single day. I love the cleanliness of the facilities and the seamless attendance logging with the calendar tracking.", name: "Sarah Connor", progress: "Achieved new Squat PR (225 lbs)" }
  ];

  return (
    <div className="bg-slate-50 dark:bg-gym-dark-950 text-slate-800 dark:text-slate-100 min-h-screen pt-18 overflow-hidden">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-900 overflow-hidden">
        {/* Dynamic Fitness Background overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920" 
            alt="Gym Athlete Training" 
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-20">
          <div className="max-w-2xl space-y-6">
            <span className="inline-block px-3 py-1 bg-gym-accent/15 border border-gym-accent/30 text-gym-accent rounded-full text-xs font-black uppercase tracking-widest">
              Unleash your full potential
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white font-display tracking-tight leading-none uppercase">
              BECOME THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-accent to-lime-400">
                STRONGEST
              </span> VERSION
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
              Join FitFlow Premium Fitness Studio. Master your power lifts, sharpen your cardio conditioning, and monitor your athletic performance in real-time with our administrative dashboard tracking.
            </p>

            {/* Glowing CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-3">
              <Link 
                to="/pricing" 
                className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider px-6 py-4 rounded-xl bg-gym-accent text-slate-950 hover:bg-gym-accent-hover shadow-lg shadow-gym-accent/15 transition-all"
              >
                <span>Select Membership Plan</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/about" 
                className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider px-6 py-4 rounded-xl bg-slate-800 text-white border border-slate-700/60 hover:bg-slate-700/60 transition-all"
              >
                <span>Walkthrough Gym</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Statistics Bar */}
      <section className="bg-slate-100 dark:bg-gym-dark-900 border-y border-slate-200/50 dark:border-slate-800/40 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {stats.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} className="flex flex-col items-center p-4 bg-white/40 dark:bg-gym-dark-800/20 backdrop-blur-xs rounded-2xl border border-slate-200/30 dark:border-slate-800/20 shadow-xs">
                  <Icon className="w-5 h-5 text-gym-accent mb-2" />
                  <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display">
                    {s.value}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Core Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] font-black uppercase text-primary-500 dark:text-gym-accent tracking-widest block">
            Why choose fitflow
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display uppercase leading-tight">
            ELEVATE YOUR ATHLETIC WORKOUT STANDARD
          </h2>
          <div className="h-1 w-12 bg-gym-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((h, idx) => {
            const Icon = h.icon;
            return (
              <div 
                key={idx} 
                className="p-6 bg-white dark:bg-gym-dark-900 rounded-2xl border border-slate-200/60 dark:border-slate-800/50 shadow-md hover:shadow-xl group transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className={`p-3.5 rounded-xl w-fit ${h.color} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight mb-2">
                  {h.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {h.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Certified Trainers */}
      <section className="bg-slate-100 dark:bg-gym-dark-900/60 border-y border-slate-200/50 dark:border-slate-800/40 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <span className="text-[10px] font-black uppercase text-primary-500 dark:text-gym-accent tracking-widest block">
              Meet our staff
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display uppercase leading-tight">
              EXPERT COACHES READY TO PUSH YOU
            </h2>
            <div className="h-1 w-12 bg-gym-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {trainers.map((t, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-gym-dark-900 border border-slate-200/60 dark:border-slate-800/50 rounded-2xl overflow-hidden shadow-lg group hover:shadow-xl transition-all duration-300"
              >
                <div className="relative overflow-hidden aspect-square">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-[10px] font-bold text-gym-accent uppercase tracking-wider">
                      {t.certs}
                    </span>
                  </div>
                </div>
                <div className="p-5 text-center">
                  <h4 className="text-base font-extrabold text-slate-900 dark:text-white font-display uppercase">
                    {t.name}
                  </h4>
                  <span className="text-xs text-slate-400 font-semibold mt-0.5 block">
                    {t.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonial Carousels */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] font-black uppercase text-primary-500 dark:text-gym-accent tracking-widest block">
            Client Success
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-display uppercase leading-tight">
            WHAT OUR POWER BEASTS SAY
          </h2>
          <div className="h-1 w-12 bg-gym-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="p-6 bg-white dark:bg-gym-dark-900 rounded-2xl border border-slate-200/60 dark:border-slate-800/50 shadow-md relative space-y-4"
            >
              <div className="flex items-center gap-1 text-gym-accent">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gym-accent" />)}
              </div>
              <p className="text-xs sm:text-sm italic text-slate-500 dark:text-slate-400 leading-relaxed">
                "{t.quote}"
              </p>
              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
                <span className="text-sm font-extrabold text-slate-900 dark:text-white font-display">{t.name}</span>
                <span className="text-[10px] px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded-full font-bold">
                  {t.progress}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Gym Membership Join CTA */}
      <section className="bg-slate-950 relative py-16 sm:py-24 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1920" 
            alt="Gym Kettlebell Workout" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-slate-950/80" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight uppercase leading-none">
            START YOUR ATHLETIC PERFORMANCE TRANSFORMATION TODAY
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
            Stop waiting for tomorrow. Join FitFlow, choose a flexible membership plan that fits your athletic goals, and unlock full access to our gym floors.
          </p>
          <div className="pt-2">
            <Link 
              to="/pricing" 
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider px-8 py-4 rounded-xl bg-gym-accent text-slate-950 hover:bg-gym-accent-hover shadow-lg shadow-gym-accent/15 transition-all"
            >
              <span>Explore Pricing Plans</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
