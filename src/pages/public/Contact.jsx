import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { addMessage } from '../../firebase/db';
import { Mail, Phone, MapPin, Clock, Send, ShieldAlert, Heart, Star } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Membership Plan Query',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, message } = formData;

    // Standard client side validation
    if (!name.trim()) {
      toast.error('Please enter your name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    if (!message.trim() || message.length < 10) {
      toast.error('Please write a message containing at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await addMessage(formData);
      toast.success('Inquiry submitted successfully! A trainer will reach out soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Membership Plan Query',
        message: ''
      });
    } catch (err) {
      console.error(err);
      toast.error('Failed to submit inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-gym-dark-950 text-slate-800 dark:text-slate-100 min-h-screen pt-18">
      
      {/* Page Header */}
      <section className="bg-slate-900 py-16 sm:py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200" 
            alt="Gym details" 
            className="w-full h-full object-cover opacity-15"
          />
        </div>
        <div className="relative z-10 max-w-xl mx-auto space-y-3 px-4">
          <span className="text-[10px] font-black uppercase text-gym-accent tracking-widest block">
            Get in touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight leading-none">
            CONTACT FITFLOW
          </h1>
          <div className="h-1 w-12 bg-gym-accent mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-slate-400 mt-3 font-medium">
            Have questions? Submit an inquiry form or visit our strength facility today.
          </p>
        </div>
      </section>

      {/* Main Grid Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Contact Information & Styled Map */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight">
              GYM HQ CHANNELS
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Reach out directly via support lines or stop by during our standard operating slots.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-white dark:bg-gym-dark-900 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl flex gap-4 items-center shadow-md">
              <div className="p-2.5 bg-gym-accent/15 text-primary-500 dark:text-gym-accent rounded-xl">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-slate-900 dark:text-white uppercase font-display">Arena Address</h4>
                <p className="text-slate-400 mt-0.5">123 Powerlifting Arena, Gym Road, NY 10001</p>
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-gym-dark-900 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl flex gap-4 items-center shadow-md">
              <div className="p-2.5 bg-gym-accent/15 text-primary-500 dark:text-gym-accent rounded-xl">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-slate-900 dark:text-white uppercase font-display">Support Desk</h4>
                <p className="text-slate-400 mt-0.5">+1 888 555 GYMS | +1 888 555 4967</p>
              </div>
            </div>

            <div className="p-4 bg-white dark:bg-gym-dark-900 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl flex gap-4 items-center shadow-md">
              <div className="p-2.5 bg-gym-accent/15 text-primary-500 dark:text-gym-accent rounded-xl">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-slate-900 dark:text-white uppercase font-display">Direct Email</h4>
                <p className="text-slate-400 mt-0.5">info@fitflow.com | memberships@fitflow.com</p>
              </div>
            </div>
          </div>

          {/* Premium Styled Map Mockup */}
          <div className="relative border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xl aspect-video sm:aspect-[4/3] bg-slate-900">
            {/* Custom SVG premium map graphic */}
            <svg className="w-full h-full opacity-65" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Fake road networks */}
              <path d="M-20 80 H420 M-20 220 H420 M120 -20 V320 M280 -20 V320" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M-20 150 Q200 130 420 150" stroke="#475569" strokeWidth="6" />
              <path d="M50 -20 L350 320" stroke="#334155" strokeWidth="1" />
              
              {/* Fake blocks */}
              <rect x="20" y="20" width="80" height="40" rx="4" fill="#1e293b" />
              <rect x="140" y="20" width="120" height="80" rx="4" fill="#1e293b" />
              <rect x="300" y="20" width="80" height="40" rx="4" fill="#1e293b" />
              <rect x="20" y="240" width="80" height="40" rx="4" fill="#1e293b" />
              <rect x="140" y="240" width="120" height="40" rx="4" fill="#1e293b" />
              <rect x="300" y="240" width="80" height="40" rx="4" fill="#1e293b" />
            </svg>

            {/* Glowing Radar pin marker representing Gym site */}
            <div className="absolute top-[138px] left-[190px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="absolute flex h-10 w-10 animate-ping rounded-full bg-gym-accent/30 opacity-75" />
              <span className="relative flex h-4 w-4 rounded-full bg-gym-accent border-2 border-slate-950 shadow-md" />
              <div className="mt-2 bg-slate-950 text-white border border-slate-800 rounded-lg px-2.5 py-1 text-[9px] font-black uppercase tracking-wider shadow-lg">
                FitFlow HQ
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Responsive Inquiries Input Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 bg-white dark:bg-gym-dark-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl shadow-xl space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight">
              SEND AN INQUIRY
            </h3>
            <p className="text-[11px] text-slate-400 mt-1">
              Complete the quick contact form, and our sales team will address your request within 24 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Your Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gym-accent focus:border-gym-accent"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. john@doe.com"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gym-accent focus:border-gym-accent"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone Number (Optional)</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 9876543210"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gym-accent"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Inquiry Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent cursor-pointer"
                >
                  <option value="Membership Plan Query">Membership Plan Query</option>
                  <option value="Corporate Membership Request">Corporate Membership Request</option>
                  <option value="Personal Trainer Inquiry">Personal Trainer Inquiry</option>
                  <option value="Feedback / Suggestions">Feedback / Suggestions</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Your Message</label>
              <textarea 
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your questions or details here... (min 10 characters)"
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gym-accent"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider py-4 rounded-xl bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-gym-accent-hover shadow-lg hover:shadow-xl transition-all cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <span>Submitting request...</span>
              ) : (
                <>
                  <span>Submit Inquiry Request</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

        </div>

      </section>

    </div>
  );
};

export default Contact;
