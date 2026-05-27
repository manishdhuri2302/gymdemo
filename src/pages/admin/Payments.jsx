import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { 
  subscribePayments, 
  subscribeMembers, 
  subscribePlans, 
  addPayment 
} from '../../firebase/db';
import Table from '../../components/ui/Table';
import Modal from '../../components/ui/Modal';
import InvoiceModal from '../../components/ui/InvoiceModal';
import { 
  DollarSign, Plus, Printer, RefreshCw, FileText, 
  CheckCircle2, CreditCard, Calendar, User, Tag 
} from 'lucide-react';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  // Billing Modal & Invoice Modal states
  const [billingOpen, setBillingOpen] = useState(false);
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [selectedInvoicePay, setSelectedInvoicePay] = useState(null);

  // Billing Form State
  const [formData, setFormData] = useState({
    memberId: '',
    planId: '',
    method: 'Credit Card',
    amount: ''
  });

  // Subscribe to Payments, Members & Plans in real-time
  useEffect(() => {
    const unsubPayments = subscribePayments((list) => setPayments(list));
    const unsubMembers = subscribeMembers((list) => setMembers(list));
    const unsubPlans = subscribePlans((list) => {
      setPlans(list);
      setLoading(false);
    });

    return () => {
      unsubPayments();
      unsubMembers();
      unsubPlans();
    };
  }, []);

  // Pre-fill amount when plan is selected in billing modal
  useEffect(() => {
    if (formData.planId) {
      const plan = plans.find(p => p.id === formData.planId);
      if (plan) {
        setFormData(prev => ({ ...prev, amount: plan.price.toString() }));
      }
    }
  }, [formData.planId, plans]);

  const handleOpenBilling = (member = null) => {
    setFormData({
      memberId: member ? member.id : (members.length > 0 ? members[0].id : ''),
      planId: member?.planId || (plans.length > 0 ? plans[0].id : ''),
      method: 'Credit Card',
      amount: ''
    });
    setBillingOpen(true);
  };

  const handleBillingSubmit = async (e) => {
    e.preventDefault();
    const { memberId, planId, method, amount } = formData;

    if (!memberId || !planId || !method || !amount) {
      toast.error('Please complete all billing fields.');
      return;
    }

    const member = members.find(m => m.id === memberId);
    const plan = plans.find(p => p.id === planId);

    if (!member || !plan) return;

    // Calculate dates
    const start = new Date();
    const end = new Date(start);
    end.setMonth(start.getMonth() + Number(plan.duration));

    const startDateStr = start.toISOString().split('T')[0];
    const expiryDateStr = end.toISOString().split('T')[0];

    const paymentPayload = {
      memberId: member.id,
      memberName: member.name,
      planId: plan.id,
      planName: plan.name,
      amount: Number(amount),
      method: method,
      date: startDateStr,
      startDate: startDateStr,
      expiryDate: expiryDateStr,
      invoiceNo: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`
    };

    try {
      const payId = await addPayment(paymentPayload);
      toast.success(`Payment registered successfully for ${member.name}.`);
      setBillingOpen(false);

      // Instantly pop open invoice overlay receipt! Excellent professional UX
      setSelectedInvoicePay({ id: payId, ...paymentPayload });
      setInvoiceOpen(true);
    } catch (err) {
      toast.error('An error occurred during payment processing.');
    }
  };

  const handleTriggerInvoice = (pay) => {
    setSelectedInvoicePay(pay);
    setInvoiceOpen(true);
  };

  // Compile Ledger table columns
  const ledgerColumns = [
    { header: 'Invoice Number', accessor: 'invoiceNo', cell: (item) => <strong className="font-bold text-xs text-slate-500 font-display">{item.invoiceNo || 'INV-2026-XXXX'}</strong> },
    { header: 'Member Name', accessor: 'memberName', cell: (item) => <span className="font-semibold text-xs text-slate-800 dark:text-slate-200">{item.memberName}</span> },
    { header: 'Package', accessor: 'planName', cell: (item) => <span className="font-medium text-xs text-slate-500">{item.planName}</span> },
    { header: 'Date Billed', accessor: 'date', cell: (item) => <span className="text-xs text-slate-400 font-medium">{item.date}</span> },
    { header: 'Gateway', accessor: 'method', cell: (item) => (
      <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
        <CreditCard className="w-3.5 h-3.5 text-slate-400" />
        {item.method}
      </span>
    )},
    { header: 'Total Collected', accessor: 'amount', cell: (item) => <strong className="font-bold text-xs text-emerald-500 font-display">+${item.amount}.00</strong> },
    {
      header: 'Receipt',
      cell: (item) => (
        <button
          onClick={() => handleTriggerInvoice(item)}
          className="p-1.5 bg-slate-50 dark:bg-gym-dark-800 text-slate-500 hover:text-gym-accent rounded-lg hover:bg-slate-100 dark:hover:bg-gym-dark-750 transition-colors cursor-pointer"
          title="Print / View Receipt"
        >
          <FileText className="w-4 h-4" />
        </button>
      )
    }
  ];

  // Compile expired/pending renewals list
  const pendingRenewals = members.filter(m => m.paymentStatus === 'Expired' || m.paymentStatus === 'Pending');

  return (
    <div className="space-y-6">
      
      {/* 1. Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-4 gap-4">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Financial desk
          </span>
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-display uppercase tracking-tight">
            Payments Ledger & Renewals
          </h3>
        </div>

        <button
          onClick={() => handleOpenBilling()}
          className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl bg-gym-accent text-slate-950 hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer"
        >
          <DollarSign className="w-4 h-4" />
          <span>Record Payment</span>
        </button>
      </div>

      {/* 2. Expired / Pending Renewals Desk */}
      {pendingRenewals.length > 0 && (
        <div className="p-5 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-2xl space-y-4">
          <div>
            <h4 className="text-xs font-black text-rose-600 dark:text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
              ⚠️ RENEWAL ALERTS ACTIVE ({pendingRenewals.length})
            </h4>
            <p className="text-[10px] text-slate-400 mt-1">
              The following members have expired packages or pending registrations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pendingRenewals.map((mem) => (
              <div 
                key={mem.id} 
                className="p-4 bg-white dark:bg-gym-dark-900 border border-slate-200/50 dark:border-slate-800/40 rounded-xl flex items-center justify-between shadow-xs hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3">
                  <img src={mem.avatar} alt={mem.name} className="w-9 h-9 rounded-full object-cover border" />
                  <div>
                    <h5 className="text-xs font-extrabold text-slate-900 dark:text-white font-display truncate max-w-[100px] sm:max-w-[130px]">{mem.name}</h5>
                    <span className="text-[9px] text-rose-500 font-bold uppercase tracking-wider block mt-0.5">{mem.paymentStatus}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => handleOpenBilling(mem)}
                  className="px-3 py-1.5 bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 hover:bg-slate-800 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                >
                  Renew
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Main Payments Table */}
      <Table 
        columns={ledgerColumns}
        data={payments}
        loading={loading}
        searchPlaceholder="Search invoice no or member name..."
        searchKeys={['invoiceNo', 'memberName', 'method']}
        filterKey="method"
        filterOptions={['Credit Card', 'Debit Card', 'UPI / GPay', 'Cash']}
      />

      {/* 4. Record Payment Modal */}
      <Modal
        isOpen={billingOpen}
        onClose={() => setBillingOpen(false)}
        title="Record Member Payment"
      >
        <form onSubmit={handleBillingSubmit} className="space-y-4">
          
          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Select Gym Member *</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                value={formData.memberId}
                onChange={(e) => setFormData(prev => ({ ...prev, memberId: e.target.value }))}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent cursor-pointer"
                required
              >
                <option value="">-- Choose Member --</option>
                {members.map(m => (
                  <option key={m.id} value={m.id}>{m.name} ({m.paymentStatus})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Membership Plan *</label>
              <div className="relative">
                <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  value={formData.planId}
                  onChange={(e) => setFormData(prev => ({ ...prev, planId: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent cursor-pointer"
                  required
                >
                  <option value="">-- Choose Plan --</option>
                  {plans.map(p => (
                    <option key={p.id} value={p.id}>{p.name} (${p.price})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Payment Gateway *</label>
              <div className="relative">
                <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  value={formData.method}
                  onChange={(e) => setFormData(prev => ({ ...prev, method: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent cursor-pointer"
                  required
                >
                  <option value="Credit Card">Credit Card</option>
                  <option value="Debit Card">Debit Card</option>
                  <option value="UPI / GPay">UPI / GPay</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Amount Received ($ USD) *</label>
            <div className="relative">
              <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="number" 
                value={formData.amount}
                onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                placeholder="e.g. 79"
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gym-accent"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-slate-800 dark:hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer pt-3"
          >
            Record Transaction & Open Invoice
          </button>
        </form>
      </Modal>

      {/* 5. Printable Invoice Modal overlay */}
      <InvoiceModal 
        isOpen={invoiceOpen}
        onClose={() => setInvoiceOpen(false)}
        payment={selectedInvoicePay}
      />

    </div>
  );
};

export default Payments;
