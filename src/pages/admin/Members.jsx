import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  subscribeMembers, 
  subscribePlans, 
  addMember, 
  updateMember, 
  deleteMember 
} from '../../firebase/db';
import Table from '../../components/ui/Table';
import Modal from '../../components/ui/Modal';
import { 
  Plus, Edit2, Trash2, Eye, UserPlus, Info, CheckCircle2, 
  XCircle, AlertCircle, Phone, Mail, Calendar, User, QrCode, Tag 
} from 'lucide-react';

const Members = () => {
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals / Drawer active state
  const [modalOpen, setModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [profileDrawerOpen, setProfileDrawerOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gender: 'Male',
    age: '',
    planId: '',
    paymentStatus: 'Pending',
    startDate: '',
    expiryDate: '',
    avatar: ''
  });

  // Subscribe to Members & Plans database collections
  useEffect(() => {
    const unsubMembers = subscribeMembers((list) => {
      setMembers(list);
      setLoading(false);
    });
    const unsubPlans = subscribePlans((list) => {
      setPlans(list);
      if (list.length > 0 && !formData.planId) {
        setFormData(prev => ({ ...prev, planId: list[0].id }));
      }
    });

    return () => {
      unsubMembers();
      unsubPlans();
    };
  }, []);

  // Update dates automatically when plan is chosen or start date is set
  useEffect(() => {
    if (formData.planId && formData.startDate) {
      const selectedPlan = plans.find(p => p.id === formData.planId);
      if (selectedPlan) {
        const start = new Date(formData.startDate);
        const end = new Date(start);
        end.setMonth(start.getMonth() + Number(selectedPlan.duration));
        setFormData(prev => ({ ...prev, expiryDate: end.toISOString().split('T')[0] }));
      }
    }
  }, [formData.planId, formData.startDate, plans]);

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      gender: 'Male',
      age: '',
      planId: plans.length > 0 ? plans[0].id : '',
      paymentStatus: 'Pending',
      startDate: new Date().toISOString().split('T')[0],
      expiryDate: '',
      avatar: ''
    });
    setEditMode(false);
    setSelectedMember(null);
  };

  const handleOpenAddModal = () => {
    resetForm();
    setModalOpen(true);
  };

  const handleOpenEditModal = (member) => {
    setSelectedMember(member);
    setFormData({
      name: member.name,
      email: member.email,
      phone: member.phone,
      gender: member.gender || 'Male',
      age: member.age || '',
      planId: member.planId || (plans.length > 0 ? plans[0].id : ''),
      paymentStatus: member.paymentStatus || 'Pending',
      startDate: member.startDate || '',
      expiryDate: member.expiryDate || '',
      avatar: member.avatar || ''
    });
    setEditMode(true);
    setModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const { name, email, phone, age, planId, startDate, expiryDate } = formData;

    if (!name.trim() || !email.trim() || !phone.trim() || !age || !planId || !startDate || !expiryDate) {
      toast.error('Please fill in all required member details.');
      return;
    }

    const selectedPlan = plans.find(p => p.id === planId);
    const submissionData = {
      ...formData,
      age: Number(age),
      planName: selectedPlan ? selectedPlan.name : 'Custom Plan',
      // Auto assign standard gender vectors for mock pictures
      avatar: formData.avatar || (formData.gender === 'Female' 
        ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
        : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200')
    };

    try {
      if (editMode && selectedMember) {
        await updateMember(selectedMember.id, submissionData);
        toast.success('Member profile updated successfully.');
      } else {
        await addMember(submissionData);
        toast.success('New member registered successfully.');
      }
      setModalOpen(false);
      resetForm();
    } catch (err) {
      toast.error('An error occurred during submission.');
      console.error(err);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you absolutely sure you want to delete member: ${name}? This action wipes all associated logs.`)) {
      try {
        await deleteMember(id);
        toast.success('Member records deleted.');
      } catch (err) {
        toast.error('Delete error.');
      }
    }
  };

  const handleViewProfile = (member) => {
    setSelectedMember(member);
    setProfileDrawerOpen(true);
  };

  // Defining Table columns structures
  const columns = [
    {
      header: 'Member Profile',
      accessor: 'name',
      cell: (item) => (
        <div className="flex items-center gap-3">
          <img 
            src={item.avatar} 
            alt={item.name} 
            className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-800"
          />
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white font-display leading-tight">{item.name}</h4>
            <span className="text-[10px] text-slate-400 font-semibold">{item.email}</span>
          </div>
        </div>
      )
    },
    { header: 'Assigned Plan', accessor: 'planName', cell: (item) => <span className="font-semibold text-xs text-slate-700 dark:text-slate-300">{item.planName}</span> },
    { header: 'Expiry Date', accessor: 'expiryDate', cell: (item) => <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{item.expiryDate || 'N/A'}</span> },
    {
      header: 'Billing Status',
      accessor: 'paymentStatus',
      cell: (item) => {
        const stat = item.paymentStatus;
        if (stat === 'Paid') {
          return (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-wider">
              <CheckCircle2 className="w-3 h-3" /> Paid
            </span>
          );
        }
        if (stat === 'Expired') {
          return (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 rounded-full text-[10px] font-black uppercase tracking-wider">
              <XCircle className="w-3 h-3" /> Expired
            </span>
          );
        }
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-full text-[10px] font-black uppercase tracking-wider">
            <AlertCircle className="w-3 h-3" /> Pending
          </span>
        );
      }
    },
    {
      header: 'Actions',
      cell: (item) => (
        <div className="flex items-center gap-1.5 justify-end">
          <button 
            onClick={() => handleViewProfile(item)}
            className="p-1.5 bg-slate-50 dark:bg-gym-dark-800 text-slate-500 hover:text-primary-500 dark:text-slate-400 rounded-lg hover:bg-slate-100 dark:hover:bg-gym-dark-750 transition-colors cursor-pointer"
            title="View Profile Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button 
            onClick={() => handleOpenEditModal(item)}
            className="p-1.5 bg-slate-50 dark:bg-gym-dark-800 text-slate-500 hover:text-gym-accent dark:text-slate-400 rounded-lg hover:bg-slate-100 dark:hover:bg-gym-dark-750 transition-colors cursor-pointer"
            title="Edit Details"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button 
            onClick={() => handleDelete(item.id, item.name)}
            className="p-1.5 bg-slate-50 dark:bg-gym-dark-800 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-gym-dark-750 transition-colors cursor-pointer"
            title="Delete Record"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Header controls */}
      <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Administrative roster
          </span>
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-display uppercase tracking-tight">
            Gym Members Directory
          </h3>
        </div>
        
        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl bg-gym-accent text-slate-950 hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Member</span>
        </button>
      </div>

      {/* 2. Main Directory Table */}
      <Table 
        columns={columns}
        data={members}
        loading={loading}
        searchPlaceholder="Search member name, email or phone..."
        searchKeys={['name', 'email', 'phone', 'planName']}
        filterKey="paymentStatus"
        filterOptions={['Paid', 'Expired', 'Pending']}
      />

      {/* 3. CRUD Modal (Add / Edit Member) */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editMode ? 'Edit Member Details' : 'Register New Member'}
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Full Name *</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g. Tony Stark"
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Email Address *</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="e.g. tony@stark.com"
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Phone Number *</label>
              <input 
                type="tel" 
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="e.g. 9876543210"
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Age *</label>
              <input 
                type="number" 
                value={formData.age}
                onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                placeholder="e.g. 28"
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Gender *</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value }))}
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent cursor-pointer"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 dark:border-slate-800/40 pt-4 mt-2">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Membership Plan *</label>
              <select
                value={formData.planId}
                onChange={(e) => setFormData(prev => ({ ...prev, planId: e.target.value }))}
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent cursor-pointer"
                required
              >
                {plans.map(p => (
                  <option key={p.id} value={p.id}>{p.name} (${p.price} / {p.duration} mo)</option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Initial Billing Status</label>
              <select
                value={formData.paymentStatus}
                onChange={(e) => setFormData(prev => ({ ...prev, paymentStatus: e.target.value }))}
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent cursor-pointer"
              >
                <option value="Paid">Paid (Active)</option>
                <option value="Pending">Pending Setup</option>
                <option value="Expired">Expired</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Join / Start Date *</label>
              <input 
                type="date" 
                value={formData.startDate}
                onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent cursor-pointer"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Expiry Date (Auto-calculated)</label>
              <input 
                type="date" 
                value={formData.expiryDate}
                className="w-full px-3.5 py-2 bg-slate-100 dark:bg-gym-dark-950/40 border border-slate-200 dark:border-slate-800 text-slate-500 rounded-xl text-xs focus:outline-none cursor-not-allowed"
                disabled
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Avatar Profile Image URL (Optional)</label>
            <input 
              type="url" 
              value={formData.avatar}
              onChange={(e) => setFormData(prev => ({ ...prev, avatar: e.target.value }))}
              placeholder="https://example.com/avatar.jpg"
              className="w-full px-3.5 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-slate-800 dark:hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer pt-3"
          >
            {editMode ? 'Update Roster Member' : 'Register Member Roster'}
          </button>
        </form>
      </Modal>

      {/* 4. Profile Side-Drawer View Overlay */}
      {profileDrawerOpen && selectedMember && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop overlay */}
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setProfileDrawerOpen(false)}
          />

          {/* Drawer container panel */}
          <div className="relative w-full max-w-md bg-white dark:bg-gym-dark-900 border-l border-slate-200/60 dark:border-slate-800/60 shadow-2xl h-full flex flex-col z-10 animate-in slide-in-from-right duration-200">
            <div className="flex justify-between items-center px-6 py-5 border-b border-slate-100 dark:border-slate-800/40 flex-shrink-0">
              <span className="text-sm font-bold text-slate-800 dark:text-white font-display uppercase tracking-tight">
                Member Profile Profile
              </span>
              <button 
                onClick={() => setProfileDrawerOpen(false)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-gym-accent cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Main Avatar Card header */}
              <div className="flex flex-col items-center text-center space-y-3">
                <img 
                  src={selectedMember.avatar} 
                  alt={selectedMember.name} 
                  className="w-24 h-24 rounded-full object-cover border-4 border-slate-100 dark:border-gym-dark-800 shadow-lg"
                />
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white font-display">
                    {selectedMember.name}
                  </h3>
                  <span className={`inline-block px-2.5 py-0.5 mt-1 rounded-full text-[9px] font-black uppercase tracking-wider ${
                    selectedMember.paymentStatus === 'Paid'
                      ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
                      : 'bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
                  }`}>
                    {selectedMember.paymentStatus}
                  </span>
                </div>
              </div>

              {/* Data checklist cards */}
              <div className="space-y-4 pt-2">
                <div className="p-4 bg-slate-50 dark:bg-gym-dark-950/40 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl space-y-3 text-xs">
                  <div className="flex items-center gap-3 text-slate-500">
                    <User className="w-4 h-4 text-slate-400" />
                    <span>Bio details:</span>
                    <strong className="text-slate-800 dark:text-slate-200 ml-auto">{selectedMember.gender} &bull; Age {selectedMember.age}</strong>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span>Email Address:</span>
                    <strong className="text-slate-800 dark:text-slate-200 ml-auto break-all truncate max-w-[200px]">{selectedMember.email}</strong>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span>Phone number:</span>
                    <strong className="text-slate-800 dark:text-slate-200 ml-auto">{selectedMember.phone}</strong>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-gym-dark-950/40 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl space-y-3 text-xs">
                  <div className="flex items-center gap-3 text-slate-500">
                    <Tag className="w-4 h-4 text-slate-400" />
                    <span>Assigned Plan:</span>
                    <strong className="text-primary-600 dark:text-gym-accent ml-auto">{selectedMember.planName}</strong>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>Start / Join:</span>
                    <strong className="text-slate-800 dark:text-slate-200 ml-auto">{selectedMember.startDate}</strong>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>Expiry date:</span>
                    <strong className="text-slate-800 dark:text-slate-200 ml-auto">{selectedMember.expiryDate}</strong>
                  </div>
                </div>
              </div>

              {/* QR Code mock simulator (Required APK trigger) */}
              <div className="p-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center text-center space-y-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <QrCode className="w-3.5 h-3.5 text-gym-accent" />
                  Electronic Access QR ID
                </span>
                
                {/* Fake visual vector QR Code */}
                <div className="p-3 bg-white border border-slate-200 rounded-xl relative shadow-md">
                  <svg className="w-32 h-32 text-slate-900" viewBox="0 0 100 100" fill="currentColor">
                    <rect x="5" y="5" width="20" height="20" />
                    <rect x="9" y="9" width="12" height="12" fill="white" />
                    <rect x="12" y="12" width="6" height="6" />
                    
                    <rect x="75" y="5" width="20" height="20" />
                    <rect x="79" y="9" width="12" height="12" fill="white" />
                    <rect x="82" y="12" width="6" height="6" />
                    
                    <rect x="5" y="75" width="20" height="20" />
                    <rect x="9" y="79" width="12" height="12" fill="white" />
                    <rect x="12" y="82" width="6" height="6" />
                    
                    {/* Random barcode grids */}
                    <rect x="35" y="10" width="8" height="8" />
                    <rect x="50" y="5" width="10" height="10" />
                    <rect x="65" y="25" width="6" height="15" />
                    <rect x="35" y="30" width="20" height="8" />
                    <rect x="30" y="50" width="10" height="20" />
                    <rect x="50" y="60" width="18" height="6" />
                    <rect x="75" y="45" width="15" height="15" />
                    <rect x="45" y="75" width="20" height="15" />
                  </svg>
                </div>
                <span className="text-[9px] text-slate-400 font-bold tracking-widest block uppercase">
                  {selectedMember.id}
                </span>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Members;
