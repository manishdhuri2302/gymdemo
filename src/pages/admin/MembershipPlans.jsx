import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { subscribePlans, addPlan, updatePlan, deletePlan } from '../../firebase/db';
import Modal from '../../components/ui/Modal';
import { Plus, Edit2, Trash2, Dumbbell, Tag, Calendar, DollarSign, Award, ArrowRight } from 'lucide-react';

const MembershipPlans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals active states
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    duration: '',
    durationUnit: 'months',
    description: ''
  });

  // Subscribe to Plans database collection in real-time
  useEffect(() => {
    const unsubscribe = subscribePlans((list) => {
      setPlans(list);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      duration: '',
      durationUnit: 'months',
      description: ''
    });
    setEditMode(false);
    setSelectedPlan(null);
  };

  const handleOpenAddModal = () => {
    resetForm();
    setModalOpen(true);
  };

  const handleOpenEditModal = (plan) => {
    setSelectedPlan(plan);
    setFormData({
      name: plan.name,
      price: plan.price,
      duration: plan.duration,
      durationUnit: plan.durationUnit || 'months',
      description: plan.description || ''
    });
    setEditMode(true);
    setModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const { name, price, duration, description } = formData;

    if (!name.trim() || !price || !duration || !description.trim()) {
      toast.error('Please enter all required plan details.');
      return;
    }

    const planData = {
      ...formData,
      price: Number(price),
      duration: Number(duration)
    };

    try {
      if (editMode && selectedPlan) {
        await updatePlan(selectedPlan.id, planData);
        toast.success('Membership plan updated successfully.');
      } else {
        await addPlan(planData);
        toast.success('New membership plan created successfully.');
      }
      setModalOpen(false);
      resetForm();
    } catch (err) {
      toast.error('An error occurred during submission.');
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you absolutely sure you want to retire and delete plan: ${name}? Active members tied to this plan will remain unaffected.`)) {
      try {
        await deletePlan(id);
        toast.success('Membership plan deleted successfully.');
      } catch (err) {
        toast.error('Failed to delete plan.');
      }
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header controls */}
      <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Pricing setups
          </span>
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-display uppercase tracking-tight">
            Membership Plans Configurator
          </h3>
        </div>
        
        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl bg-gym-accent text-slate-950 hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create Plan</span>
        </button>
      </div>

      {/* 2. Visual Plans Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="p-6 bg-white dark:bg-gym-dark-900 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl animate-pulse space-y-4">
              <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-xl" />
              <div className="w-24 h-5 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="w-16 h-8 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="w-full h-12 bg-slate-200 dark:bg-slate-800 rounded" />
            </div>
          ))}
        </div>
      ) : plans.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-gym-dark-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 shadow-md max-w-lg mx-auto">
          <Award className="w-12 h-12 text-slate-400 mx-auto mb-4 animate-bounce" />
          <h4 className="text-base font-bold text-slate-800 dark:text-white">No plans active.</h4>
          <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">
            Build your first membership card package to enable member registrations.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className="p-6 bg-white dark:bg-gym-dark-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl shadow-md flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
            >
              <div className="space-y-4">
                {/* Visual Icon */}
                <div className="flex justify-between items-start">
                  <div className="p-2.5 bg-slate-50 dark:bg-gym-dark-800 text-slate-500 dark:text-gym-accent rounded-xl">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  
                  {/* Actions buttons absolute tools */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEditModal(plan)}
                      className="p-1.5 bg-slate-50 dark:bg-gym-dark-850 hover:text-gym-accent rounded-md transition-colors cursor-pointer text-slate-400"
                      title="Edit Details"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(plan.id, plan.name)}
                      className="p-1.5 bg-slate-50 dark:bg-gym-dark-850 hover:text-rose-500 rounded-md transition-colors cursor-pointer text-slate-400"
                      title="Retire Plan"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-extrabold text-slate-900 dark:text-white font-display uppercase truncate">
                    {plan.name}
                  </h4>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-2xl font-black text-slate-950 dark:text-white font-display">${plan.price}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">/ {plan.duration} {plan.durationUnit || 'months'}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed min-h-[40px]">
                  {plan.description}
                </p>
              </div>

              {/* Roster counts mock tags */}
              <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/40 pt-4 mt-6 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                <span>Access tier validity</span>
                <span className="text-primary-600 dark:text-gym-accent font-extrabold">Active</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. CRUD Modal (Add / Edit Plan) */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editMode ? 'Edit Membership Plan' : 'Create Custom Membership Plan'}
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Plan Title *</label>
            <div className="relative">
              <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g. Quarterly Heavy Powerlifting"
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Plan Billing Cost ($ USD) *</label>
              <div className="relative">
                <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="number" 
                  value={formData.price}
                  onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                  placeholder="e.g. 79"
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                  required
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Billing Duration (Months) *</label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="number" 
                  value={formData.duration}
                  onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                  placeholder="e.g. 3"
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Included Perks Description *</label>
            <textarea 
              rows="4"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="e.g. Includes full equipment floor access + 5 group conditioning slots..."
              className="w-full px-4 py-2.5 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-slate-800 dark:hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer pt-3"
          >
            {editMode ? 'Update Membership Plan' : 'Publish Membership Plan'}
          </button>
        </form>
      </Modal>

    </div>
  );
};

export default MembershipPlans;
