import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children }) => {
  // Prevent body scrolling when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-0 sm:p-4">
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-h-[92vh] sm:max-w-2xl bg-white dark:bg-gym-dark-900 border-t sm:border border-slate-200/60 dark:border-slate-800/60 rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col z-10 transform transition-all duration-300 ease-out animate-in slide-in-from-bottom sm:slide-in-from-bottom-4 sm:zoom-in-95">
        
        {/* Mobile Header Notch handle */}
        <div className="sm:hidden w-12 h-1 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto my-3 flex-shrink-0" />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 pb-4 sm:py-5 border-b border-slate-200/50 dark:border-slate-800/50 flex-shrink-0">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
            {title}
          </h3>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-gym-accent hover:bg-slate-100 dark:hover:bg-gym-dark-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="p-6 overflow-y-auto max-h-[70vh] sm:max-h-[75vh]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
