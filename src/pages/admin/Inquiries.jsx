import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { subscribeMessages, toggleMessageRead } from '../../firebase/db';
import { Mail, Check, Inbox, MessageSquare, Trash2, Calendar, Phone, CheckSquare } from 'lucide-react';

const Inquiries = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Subscribe to messages collection in real-time
  useEffect(() => {
    const unsubscribe = subscribeMessages((list) => {
      setMessages(list);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleToggleRead = async (msg) => {
    try {
      await toggleMessageRead(msg.id, msg.read);
      toast.success(msg.read ? 'Inquiry marked as UNREAD.' : 'Inquiry marked as READ.');
    } catch (err) {
      toast.error('Failed to update message status.');
    }
  };

  const unreadCount = messages.filter(m => !m.read).length;

  return (
    <div className="space-y-6">
      
      {/* 1. Header controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-4 gap-4">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Public communications
          </span>
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-display uppercase tracking-tight">
            Site Inquiries Inbox
          </h3>
        </div>

        {unreadCount > 0 && (
          <span className="px-3.5 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-gym-accent dark:bg-gym-accent/15 dark:border-gym-accent/20 rounded-xl text-xs font-bold uppercase tracking-wider animate-pulse">
            {unreadCount} Unread Queries
          </span>
        )}
      </div>

      {/* 2. Messages lists grid */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="p-6 bg-white dark:bg-gym-dark-900 border rounded-2xl animate-pulse space-y-3">
              <div className="w-32 h-5 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="w-56 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="w-full h-12 bg-slate-200 dark:bg-slate-800 rounded" />
            </div>
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gym-dark-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 shadow-md max-w-lg mx-auto">
          <Inbox className="w-12 h-12 text-slate-400 mx-auto mb-4 animate-bounce" />
          <h4 className="text-base font-bold text-slate-800 dark:text-white">Inbox Empty.</h4>
          <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">
            No inquiries logged yet. Submissions from the public contact form appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`p-6 bg-white dark:bg-gym-dark-900 border rounded-2xl shadow-md transition-all relative overflow-hidden group ${
                !msg.read 
                  ? 'border-indigo-500/65 dark:border-gym-accent/70 shadow-lg shadow-indigo-500/5' 
                  : 'border-slate-200/60 dark:border-slate-800/60'
              }`}
            >
              {/* Highlight badge for unread alerts */}
              {!msg.read && (
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-indigo-500 dark:bg-gym-accent rounded-bl-xl" />
              )}

              {/* Message Details */}
              <div className="space-y-4">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/40 pb-3">
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white font-display uppercase tracking-tight flex items-center gap-2">
                      <MessageSquare className={`w-4.5 h-4.5 ${!msg.read ? 'text-indigo-500 dark:text-gym-accent' : 'text-slate-400'}`} />
                      {msg.subject}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
                      Billed: {msg.name} &bull; <a href={`mailto:${msg.email}`} className="text-primary-500 dark:text-gym-accent hover:underline">{msg.email}</a>
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                </div>

                {/* Content Message */}
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-gym-dark-950/40 border border-slate-200/30 dark:border-slate-800/20 p-4 rounded-xl italic">
                  "{msg.message}"
                </p>

                {/* Footer Controls */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/30 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    Contact No: <strong className="text-slate-600 dark:text-slate-300 font-extrabold ml-1">{msg.phone || 'N/A'}</strong>
                  </span>

                  <button
                    onClick={() => handleToggleRead(msg)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                      msg.read
                        ? 'bg-slate-50 dark:bg-gym-dark-800 border-slate-200 dark:border-slate-700 text-slate-500'
                        : 'bg-indigo-500/10 dark:bg-gym-accent/10 border-indigo-500/20 dark:border-gym-accent/20 text-indigo-600 dark:text-gym-accent'
                    }`}
                  >
                    <CheckSquare className="w-3.5 h-3.5" />
                    <span>{msg.read ? 'Mark Unread' : 'Mark Read'}</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Inquiries;
