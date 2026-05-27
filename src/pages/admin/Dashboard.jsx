import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  subscribeMembers, 
  subscribePayments, 
  subscribeAttendance, 
  subscribePlans, 
  markAttendance,
  addPayment
} from '../../firebase/db';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import toast from 'react-hot-toast';
import { 
  Users, UserCheck, UserX, DollarSign, Calendar, Activity, 
  ArrowRight, Plus, Check, Play, ChevronRight, Dumbbell 
} from 'lucide-react';

const Dashboard = () => {
  const [members, setMembers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [plans, setPlans] = useState([]);
  
  const [quickMemId, setQuickMemId] = useState('');
  const [quickStatus, setQuickStatus] = useState('Present');
  const [loading, setLoading] = useState(true);

  // Subscribe to all database collections in real-time
  useEffect(() => {
    const unsubMembers = subscribeMembers((list) => setMembers(list));
    const unsubPayments = subscribePayments((list) => setPayments(list));
    const unsubAttendance = subscribeAttendance((list) => setAttendance(list));
    const unsubPlans = subscribePlans((list) => {
      setPlans(list);
      setLoading(false);
    });

    return () => {
      unsubMembers();
      unsubPayments();
      unsubAttendance();
      unsubPlans();
    };
  }, []);

  // 1. KPI Calculations
  const totalMembers = members.length;
  const activeMembers = members.filter(m => m.paymentStatus === 'Paid').length;
  const expiredMembers = members.filter(m => m.paymentStatus === 'Expired').length;
  const pendingMembers = members.filter(m => m.paymentStatus === 'Pending').length;

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.filter(a => a.dateStr === todayStr && a.status === 'Present').length;

  const totalRevenue = payments.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
  const monthlyRevenue = payments
    .filter(p => {
      const pDate = new Date(p.date);
      const now = new Date();
      return pDate.getMonth() === now.getMonth() && pDate.getFullYear() === now.getFullYear();
    })
    .reduce((acc, curr) => acc + Number(curr.amount || 0), 0);

  // 2. Charts Data Compilers
  // - Revenue Area Chart data (Grouped by Date)
  const getRevenueChartData = () => {
    // Group past 7 transactions or group by date
    const dateMap = {};
    payments.slice(0, 10).reverse().forEach(p => {
      dateMap[p.date] = (dateMap[p.date] || 0) + Number(p.amount);
    });
    return Object.keys(dateMap).map(k => ({ date: k, Revenue: dateMap[k] }));
  };

  // - Plans Pie Chart data
  const getPlansPieData = () => {
    const counts = {};
    members.forEach(m => {
      if (m.planName) {
        counts[m.planName] = (counts[m.planName] || 0) + 1;
      }
    });
    return Object.keys(counts).map(k => ({ name: k, value: counts[k] }));
  };

  const PIE_COLORS = ['#6366f1', '#ccff00', '#f43f5e', '#a855f7'];

  // 3. Quick Check-In Marker
  const handleQuickCheckIn = async (e) => {
    e.preventDefault();
    if (!quickMemId) {
      toast.error('Select a member first.');
      return;
    }
    const mem = members.find(m => m.id === quickMemId);
    if (!mem) return;

    try {
      await markAttendance({
        memberId: mem.id,
        memberName: mem.name,
        dateStr: todayStr,
        status: quickStatus
      });
      toast.success(`${mem.name} marked ${quickStatus} successfully.`);
      setQuickMemId('');
    } catch (err) {
      toast.error('Check-in error.');
      console.error(err);
    }
  };

  const kpis = [
    { label: 'Total Roster', value: totalMembers, trend: 'Registered members', icon: Users, color: 'text-primary-500 bg-primary-500/10' },
    { label: 'Active Beasts', value: activeMembers, trend: `${Math.round((activeMembers / (totalMembers || 1)) * 100)}% active ratio`, icon: UserCheck, color: 'text-gym-accent bg-gym-accent/10 dark:text-gym-accent' },
    { label: 'Expired Slips', value: expiredMembers + pendingMembers, trend: 'Renewal alerts active', icon: UserX, color: 'text-rose-500 bg-rose-500/10' },
    { label: 'Today Checked-In', value: todayAttendance, trend: 'Live attendance logs', icon: Calendar, color: 'text-emerald-500 bg-emerald-500/10' },
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. KPIs Grid cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className="glass-card p-5 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {kpi.label}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display leading-tight">
                  {kpi.value}
                </h3>
                <p className="text-[10px] font-semibold text-slate-400">
                  {kpi.trend}
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl ${kpi.color}`}>
                <Icon className="w-5.5 h-5.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Visual Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Area Chart */}
        <div className="lg:col-span-8 glass-card p-5 sm:p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/40 pb-3">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight">
                REVENUE OVERVIEW
              </h3>
              <p className="text-[10px] text-slate-400">Financial deposits trend over recent transactions</p>
            </div>
            <div className="text-right">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Month Revenue</span>
              <strong className="text-base sm:text-lg font-black text-emerald-500 font-display">${monthlyRevenue}</strong>
            </div>
          </div>

          <div className="h-64 sm:h-72 w-full text-xs">
            {payments.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-400 italic">No payments logged yet.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={getRevenueChartData()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:hidden" />
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" className="hidden dark:block" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={9} />
                  <YAxis stroke="#94a3b8" fontSize={9} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f1322', borderRadius: '12px', border: 'none', color: '#fff' }} />
                  <Area type="monotone" dataKey="Revenue" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Plan Distribution Chart */}
        <div className="lg:col-span-4 glass-card p-5 sm:p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight border-b border-slate-100 dark:border-slate-800/40 pb-3">
              MEMBERSHIP SPLITS
            </h3>
            <p className="text-[10px] text-slate-400 mt-1">Ratio of athletes across billing packages</p>
          </div>

          <div className="h-44 sm:h-48 w-full relative flex items-center justify-center">
            {members.length === 0 ? (
              <div className="text-slate-400 italic">No plan distributions active.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={getPlansPieData()}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={68}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {getPlansPieData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Custom Legends list */}
          <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800/40">
            {getPlansPieData().map((entry, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }} />
                <span className="truncate max-w-[80px]">{entry.name}</span>
                <strong className="text-slate-700 dark:text-white ml-auto">({entry.value})</strong>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 3. Bottom Grid: Rapid Actions Desk & Recent Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Quick Check-in marker Widget */}
        <div className="lg:col-span-5 glass-card p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight border-b border-slate-100 dark:border-slate-800/40 pb-3">
              QUICK CHECK-IN
            </h3>
            <p className="text-[10px] text-slate-400 mt-1">Rapid mark attendance for active members</p>
          </div>

          <form onSubmit={handleQuickCheckIn} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Choose Member</label>
              <select
                value={quickMemId}
                onChange={(e) => setQuickMemId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-gym-accent cursor-pointer"
              >
                <option value="">-- Choose Athlete --</option>
                {members.filter(m => m.paymentStatus === 'Paid').map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Status</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setQuickStatus('Present')}
                  className={`py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                    quickStatus === 'Present'
                      ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30'
                      : 'bg-slate-50 dark:bg-gym-dark-950 border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  Mark Present
                </button>
                <button
                  type="button"
                  onClick={() => setQuickStatus('Absent')}
                  className={`py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                    quickStatus === 'Absent'
                      ? 'bg-rose-500/10 text-rose-600 border-rose-500/30'
                      : 'bg-slate-50 dark:bg-gym-dark-950 border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  Mark Absent
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-1.5 py-3 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Record Check-in</span>
            </button>
          </form>
        </div>

        {/* Recent Payments Logs ledger */}
        <div className="lg:col-span-7 glass-card p-5 sm:p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/40 pb-3">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight">
                RECENT PAYMENTS
              </h3>
              <p className="text-[10px] text-slate-400">Ledger of recent income collections</p>
            </div>
            <Link 
              to="/admin/payments" 
              className="text-xs font-bold text-primary-500 hover:text-primary-600 dark:text-gym-accent flex items-center gap-0.5"
            >
              <span>View Ledger</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/30 max-h-56 overflow-y-auto">
            {payments.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs italic">No income logged yet.</div>
            ) : (
              payments.slice(0, 5).map((pay) => (
                <div key={pay.id} className="flex justify-between items-center py-3.5 hover:bg-slate-50/40 dark:hover:bg-gym-dark-800/10 px-2 rounded-xl transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl">
                      <DollarSign className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 font-display">
                        {pay.memberName}
                      </h4>
                      <span className="text-[9px] text-slate-400 font-semibold block mt-0.5">
                        Plan: {pay.planName} &bull; {pay.method}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <strong className="text-xs font-black text-slate-900 dark:text-white">
                      +${pay.amount}
                    </strong>
                    <span className="text-[9px] text-slate-400 font-medium block mt-0.5">
                      {pay.date}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
