import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { subscribePlans } from '../../firebase/db';
import { Check, Dumbbell, Award, Flame, HelpCircle } from 'lucide-react';

const PublicPlans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  // Subscribe to real-time database plans
  useEffect(() => {
    const unsubscribe = subscribePlans((list) => {
      setPlans(list);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const getPerks = (planName) => {
    const name = planName.toLowerCase();
    if (name.includes('basic') || name.includes('standard') || name.includes('monthly')) {
      return [
        'Full access to cardio & weight floors',
        'Locker rooms & shower access',
        'Free high-speed WiFi',
        '1 complimentary trainer onboarding consultation'
      ];
    }
    if (name.includes('warrior') || name.includes('quarterly') || name.includes('power')) {
      return [
        'Full access to cardio & weight floors',
        'Locker rooms & shower access',
        '5 guest passes per month',
        'Access to group training classes',
        '2 personal trainer evaluation coupons'
      ];
    }
    return [
      'Full 24/7 access to all facility zones',
      'VIP locker rooms & dry sauna access',
      'Unlimited group fitness & Yoga classes',
      '1-on-1 personal coach guidance (2 sessions/mo)',
      'Free body composition analysis checks'
    ];
  };

  const getPlanIcon = (planName) => {
    const name = planName.toLowerCase();
    if (name.includes('annual') || name.includes('elite') || name.includes('beast')) {
      return Award;
    }
    if (name.includes('quarterly') || name.includes('warrior') || name.includes('power')) {
      return Flame;
    }
    return Dumbbell;
  };

  return (
    <div className="bg-slate-50 dark:bg-gym-dark-950 text-slate-800 dark:text-slate-100 min-h-screen pt-18">
      
      {/* Page Header */}
      <section className="bg-slate-900 py-16 sm:py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200" 
            alt="Gym weights" 
            className="w-full h-full object-cover opacity-15"
          />
        </div>
        <div className="relative z-10 max-w-xl mx-auto space-y-3 px-4">
          <span className="text-[10px] font-black uppercase text-gym-accent tracking-widest block">
            Flexible memberships
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight leading-none">
            MEMBERSHIP TIERS
          </h1>
          <div className="h-1 w-12 bg-gym-accent mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-slate-400 mt-3 font-medium">
            Select the training package that fits your schedule, budget, and fitness objective.
          </p>
        </div>
      </section>

      {/* Plans Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {loading ? (
          /* Loading states */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-8 bg-white dark:bg-gym-dark-900 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl animate-pulse space-y-5">
                <div className="w-12 h-12 bg-slate-200 dark:bg-slate-800 rounded-xl" />
                <div className="w-32 h-6 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="w-20 h-10 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="space-y-2">
                  <div className="w-full h-4 bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="w-5/6 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="w-4/5 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : plans.length === 0 ? (
          <div className="text-center py-12">
            <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-4 animate-bounce" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">No plans configured yet.</h3>
            <p className="text-sm text-slate-400 mt-1">Please log into the Admin Portal to create your membership plans!</p>
          </div>
        ) : (
          /* Plans Grids */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {plans.map((p) => {
              const Icon = getPlanIcon(p.name);
              const perks = getPerks(p.name);
              const isPopular = p.name.toLowerCase().includes('warrior') || p.name.toLowerCase().includes('quarterly') || p.name.toLowerCase().includes('power');

              return (
                <div 
                  key={p.id}
                  className={`relative p-8 bg-white dark:bg-gym-dark-900 border rounded-2xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                    isPopular 
                      ? 'border-primary-500 dark:border-gym-accent shadow-xl scale-100 md:scale-105' 
                      : 'border-slate-200/60 dark:border-slate-800/60 shadow-md'
                  }`}
                >
                  {isPopular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary-600 text-white dark:bg-gym-accent dark:text-slate-950 text-[10px] font-black uppercase tracking-widest rounded-full shadow-md">
                      Most Popular
                    </span>
                  )}

                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${isPopular ? 'bg-primary-500/10 text-primary-500 dark:text-gym-accent dark:bg-gym-accent/15' : 'bg-slate-100 dark:bg-gym-dark-800 text-slate-500'}`}>
                        <Icon className="w-5.5 h-5.5" />
                      </div>
                      <h3 className="text-lg font-black text-slate-900 dark:text-white font-display uppercase tracking-tight">
                        {p.name}
                      </h3>
                    </div>

                    {/* Price Tag */}
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-slate-950 dark:text-white font-display">
                        ${p.price}
                      </span>
                      <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                        / {p.duration} {p.durationUnit || 'months'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                      {p.description || 'Flexible gym access membership plan.'}
                    </p>

                    {/* Perks Checklist */}
                    <ul className="space-y-3 pt-3">
                      {perks.map((perk, i) => (
                        <li key={i} className="flex gap-2.5 items-start text-xs text-slate-600 dark:text-slate-300">
                          <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions CTA */}
                  <div className="pt-8">
                    <Link
                      to="/contact"
                      className={`w-full flex items-center justify-center py-3.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-md hover:shadow-lg transition-all ${
                        isPopular
                          ? 'bg-primary-600 text-white dark:bg-gym-accent dark:text-slate-950 hover:bg-primary-700 dark:hover:bg-gym-accent-hover'
                          : 'bg-slate-900 text-white dark:bg-gym-dark-800 dark:text-slate-200 hover:bg-slate-800 dark:hover:bg-gym-dark-750'
                      }`}
                    >
                      Enquire To Join
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </section>

    </div>
  );
};

export default PublicPlans;
