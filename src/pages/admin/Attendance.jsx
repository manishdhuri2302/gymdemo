import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { subscribeMembers, subscribeAttendance, markAttendance } from '../../firebase/db';
import Table from '../../components/ui/Table';
import { 
  Calendar, Check, X, Search, QrCode, Sparkles, CheckCircle2, 
  XCircle, Clock, CalendarRange, UserCheck 
} from 'lucide-react';

const Attendance = () => {
  const [members, setMembers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [qrScanMemberId, setQrScanMemberId] = useState('');
  const [activeTab, setActiveTab] = useState('register'); // 'register' | 'history' | 'qr-simulator'

  // Subscribe to Members & Attendance database collections
  useEffect(() => {
    const unsubMembers = subscribeMembers((list) => setMembers(list));
    const unsubAttendance = subscribeAttendance((list) => {
      setAttendance(list);
      setLoading(false);
    });

    return () => {
      unsubMembers();
      unsubAttendance();
    };
  }, []);

  // Filter attendance for the chosen register date
  const dateAttendanceMap = {};
  attendance
    .filter(a => a.dateStr === selectedDate)
    .forEach(a => {
      dateAttendanceMap[a.memberId] = a.status;
    });

  const handleMarkStatus = async (member, status) => {
    try {
      await markAttendance({
        memberId: member.id,
        memberName: member.name,
        dateStr: selectedDate,
        status: status
      });
      toast.success(`${member.name} marked ${status}.`);
    } catch (err) {
      toast.error('Failed to log attendance.');
    }
  };

  // Simulated QR Code Scanner check-in
  const handleQRCheckInSubmit = async (e) => {
    e.preventDefault();
    if (!qrScanMemberId) {
      toast.error('Choose a member to simulate a barcode scan.');
      return;
    }

    const mem = members.find(m => m.id === qrScanMemberId);
    if (!mem) return;

    try {
      const todayStr = new Date().toISOString().split('T')[0];
      await markAttendance({
        memberId: mem.id,
        memberName: mem.name,
        dateStr: todayStr,
        status: 'Present'
      });
      
      // Dynamic beep audio check-in simulator
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, audioCtx.currentTime); // Beep high frequency
        osc.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15); // Beep duration
      } catch (audioErr) {
        // Fallback silently if audio context is blocked
      }

      toast.success(`⚡ BEEP! QR Card Read Success: ${mem.name} marked PRESENT.`);
      setQrScanMemberId('');
    } catch (err) {
      toast.error('Check-in scanner failed.');
    }
  };

  // Compile history table columns
  const historyColumns = [
    { header: 'Check-In Timestamp', accessor: 'timestamp', cell: (item) => (
      <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5 text-slate-400" />
        {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + " - " + item.dateStr}
      </span>
    )},
    { header: 'Athlete ID', accessor: 'memberId', cell: (item) => <span className="font-semibold text-xs text-slate-400">{item.memberId}</span> },
    { header: 'Member Name', accessor: 'memberName', cell: (item) => <strong className="font-bold text-xs text-slate-900 dark:text-white font-display">{item.memberName}</strong> },
    {
      header: 'Status',
      accessor: 'status',
      cell: (item) => item.status === 'Present' ? (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full text-[9px] font-black uppercase tracking-wider">
          <CheckCircle2 className="w-3 h-3" /> Present
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 rounded-full text-[9px] font-black uppercase tracking-wider">
          <XCircle className="w-3 h-3" /> Absent
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Header controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-4 gap-4">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Attendance management
          </span>
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-display uppercase tracking-tight">
            Daily Registers & Check-Ins
          </h3>
        </div>

        {/* Mode filter tabs */}
        <div className="flex gap-1.5 p-1 bg-slate-100 dark:bg-gym-dark-900 border border-slate-200/30 dark:border-slate-800/50 rounded-xl">
          <button
            onClick={() => setActiveTab('register')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'register' ? 'bg-white dark:bg-gym-dark-800 text-slate-800 dark:text-white shadow-xs' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Daily Register
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'history' ? 'bg-white dark:bg-gym-dark-800 text-slate-800 dark:text-white shadow-xs' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            History Log
          </button>
          <button
            onClick={() => setActiveTab('qr-simulator')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'qr-simulator' ? 'bg-white dark:bg-gym-dark-800 text-slate-800 dark:text-white shadow-xs' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            QR Simulator
          </button>
        </div>
      </div>

      {/* 2. Sub-views rendering */}

      {/* VIEW A: Daily Register */}
      {activeTab === 'register' && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-white dark:bg-gym-dark-900 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl shadow-md w-fit">
            <Calendar className="w-5 h-5 text-gym-accent" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Register Date:</span>
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-2.5 py-1 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none cursor-pointer"
            />
          </div>

          <div className="glass-card overflow-hidden">
            {loading ? (
              <div className="p-8 text-center text-slate-400 italic animate-pulse">Loading members registry...</div>
            ) : members.filter(m => m.paymentStatus === 'Paid').length === 0 ? (
              <div className="p-16 text-center text-slate-400 text-xs italic">No active paid members available to mark on this date.</div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800/30">
                {members.filter(m => m.paymentStatus === 'Paid').map((mem) => {
                  const markedStatus = dateAttendanceMap[mem.id];
                  return (
                    <div key={mem.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 gap-4 hover:bg-slate-50/50 dark:hover:bg-gym-dark-800/10 transition-all">
                      <div className="flex items-center gap-3">
                        <img src={mem.avatar} alt={mem.name} className="w-10 h-10 rounded-full object-cover border" />
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-900 dark:text-white font-display">
                            {mem.name}
                          </h4>
                          <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
                            ID: {mem.id} &bull; Plan: {mem.planName}
                          </span>
                        </div>
                      </div>

                      {/* Present / Absent Action Buttons */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleMarkStatus(mem, 'Present')}
                          className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            markedStatus === 'Present'
                              ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/10'
                              : 'bg-slate-50 dark:bg-gym-dark-950 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100'
                          }`}
                        >
                          <Check className="w-4 h-4" />
                          <span>Present</span>
                        </button>
                        <button
                          onClick={() => handleMarkStatus(mem, 'Absent')}
                          className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            markedStatus === 'Absent'
                              ? 'bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-500/10'
                              : 'bg-slate-50 dark:bg-gym-dark-950 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100'
                          }`}
                        >
                          <X className="w-4 h-4" />
                          <span>Absent</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW B: History Ledger */}
      {activeTab === 'history' && (
        <Table 
          columns={historyColumns}
          data={attendance}
          loading={loading}
          searchPlaceholder="Search logged athlete name or ID..."
          searchKeys={['memberName', 'memberId', 'status']}
        />
      )}

      {/* VIEW C: Simulated QR Check-In scanner console */}
      {activeTab === 'qr-simulator' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-4xl mx-auto py-4">
          
          {/* Visual Scanner Widget card */}
          <div className="md:col-span-6 p-6 sm:p-8 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col items-center justify-center text-center space-y-6 aspect-square relative overflow-hidden">
            {/* Visual radar scanning sweep line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gym-accent/75 animate-bounce shadow-[0_0_15px_#ccff00]" />
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-slate-950/80 pointer-events-none" />

            <div className="p-4 bg-gym-accent/10 border border-gym-accent/20 text-gym-accent rounded-full animate-pulse-slow">
              <QrCode className="w-12 h-12" />
            </div>

            <div>
              <h4 className="text-base font-extrabold text-white font-display uppercase tracking-tight">
                ELECTRONIC SCANNING HUB
              </h4>
              <p className="text-[10px] text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
                Simulates reading a member's mobile card. Check-in logs automatically register dates and triggers a success beep sound.
              </p>
            </div>

            {/* Glowing radar visual */}
            <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-950/30 px-3 py-1 rounded-full border border-emerald-900/30 animate-pulse">
              <UserCheck className="w-3.5 h-3.5" />
              Live Scanner Active
            </div>
          </div>

          {/* Scanner Simulation Dropdown and Trigger */}
          <div className="md:col-span-6 p-6 bg-white dark:bg-gym-dark-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl shadow-xl space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight border-b border-slate-100 dark:border-slate-800/40 pb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gym-accent" /> Check-in Simulator
              </h3>
              <p className="text-[10px] text-slate-400 mt-1">
                Choose any active member to simulate scanning their access pass.
              </p>
            </div>

            <form onSubmit={handleQRCheckInSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Choose Active Athlete</label>
                <select
                  value={qrScanMemberId}
                  onChange={(e) => setQrScanMemberId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-gym-dark-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-gym-accent cursor-pointer"
                  required
                >
                  <option value="">-- Choose Member --</option>
                  {members.filter(m => m.paymentStatus === 'Paid').map(m => (
                    <option key={m.id} value={m.id}>{m.name} ({m.id})</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-900 text-white dark:bg-gym-accent dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-gym-accent-hover shadow-md transition-all cursor-pointer"
              >
                <span>Read Card Pass & BEEP</span>
              </button>
            </form>
          </div>

        </div>
      )}

    </div>
  );
};

export default Attendance;
