import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { subscribeMembers, subscribePayments, subscribeAttendance } from '../../firebase/db';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { 
  FileSpreadsheet, FileText, Download, TrendingUp, 
  Users, Calendar, CalendarDays, DollarSign, Award, ArrowUpRight 
} from 'lucide-react';

const Reports = () => {
  const [members, setMembers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  // Subscribe to Members, Payments & Attendance database collections
  useEffect(() => {
    const unsubMembers = subscribeMembers((list) => setMembers(list));
    const unsubPayments = subscribePayments((list) => setPayments(list));
    const unsubAttendance = subscribeAttendance((list) => {
      setAttendance(list);
      setLoading(false);
    });

    return () => {
      unsubMembers();
      unsubPayments();
      unsubAttendance();
    };
  }, []);

  // 1. Math Metrics Summary
  const totalRevenue = payments.reduce((acc, curr) => acc + Number(curr.amount || 0), 0);
  const activeMembers = members.filter(m => m.paymentStatus === 'Paid').length;
  const expiredMembers = members.filter(m => m.paymentStatus === 'Expired').length;
  const attendanceCount = attendance.length;

  // 2. EXCEL SHEETS EXPORTER (SheetJS)
  const handleExportExcel = () => {
    try {
      if (members.length === 0) {
        toast.error('Roster is empty. Nothing to export.');
        return;
      }

      // Compile clean Excel rows for Members
      const memberSheetData = members.map(m => ({
        'Member ID': m.id,
        'Full Name': m.name,
        'Email Address': m.email,
        'Phone Number': m.phone,
        'Gender': m.gender || 'Male',
        'Age': m.age || 'N/A',
        'Assigned Plan': m.planName || 'N/A',
        'Start Date': m.startDate || 'N/A',
        'Expiry Date': m.expiryDate || 'N/A',
        'Billing Status': m.paymentStatus
      }));

      // Compile clean rows for Payments
      const paymentSheetData = payments.map(p => ({
        'Invoice No': p.invoiceNo || 'INV-2026-XXXX',
        'Member ID': p.memberId,
        'Member Name': p.memberName,
        'Plan Name': p.planName,
        'Amount ($)': p.amount,
        'Gateway Method': p.method,
        'Billing Date': p.date
      }));

      // Create new Excel workbook
      const wb = XLSX.utils.book_new();

      // Create worksheets
      const wsMembers = XLSX.utils.json_to_sheet(memberSheetData);
      const wsPayments = XLSX.utils.json_to_sheet(paymentSheetData);

      // Append worksheets to workbook
      XLSX.utils.book_append_sheet(wb, wsMembers, 'Gym Members Directory');
      XLSX.utils.book_append_sheet(wb, wsPayments, 'Transaction History');

      // Export workbook to download
      XLSX.writeFile(wb, `FitFlow_Gym_Roster_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
      toast.success('Excel spreadsheet generated and downloaded successfully!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to compile Excel sheets.');
    }
  };

  // 3. VECTOR PDF EXPORTER (jsPDF + jsPDF-AutoTable)
  const handleExportPDF = () => {
    try {
      if (members.length === 0) {
        toast.error('Roster is empty. Nothing to export.');
        return;
      }

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // PDF Title Header
      doc.setFillColor(15, 19, 34); // Slate-900
      doc.rect(0, 0, 210, 30, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(18);
      doc.text('FITFLOW SPORTS STUDIO', 15, 18);
      
      doc.setFontSize(9);
      doc.setFont('Helvetica', 'normal');
      doc.text('OFFICIAL ADMINISTRATIVE SYSTEM DIRECTORY REPORT', 15, 24);

      // Metas
      doc.setTextColor(50, 50, 50);
      doc.setFontSize(10);
      doc.text(`Report Compiled: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, 15, 40);
      doc.text(`Total Registered: ${members.length} members  |  Active: ${activeMembers}  |  Expired: ${expiredMembers}`, 15, 45);

      // Format table headers & row contents
      const tableHeaders = [['Member ID', 'Name', 'Email Address', 'Plan Assigned', 'Expiry Date', 'Status']];
      const tableRows = members.map(m => [
        m.id,
        m.name,
        m.email,
        m.planName || 'N/A',
        m.expiryDate || 'N/A',
        m.paymentStatus
      ]);

      // AutoTable drawer
      doc.autoTable({
        startY: 52,
        head: tableHeaders,
        body: tableRows,
        theme: 'striped',
        headStyles: { fillColor: [79, 70, 229] }, // Indigo-600
        styles: { fontSize: 8 },
        columnStyles: {
          2: { cellWidth: 40 }, // Email column
          3: { cellWidth: 35 }  // Plan column
        }
      });

      // Save PDF to download
      doc.save(`FitFlow_Gym_Roster_Report_${new Date().toISOString().split('T')[0]}.pdf`);
      toast.success('Vector PDF report generated and downloaded successfully!');
    } catch (err) {
      console.error(err);
      toast.error('Failed to compile PDF document.');
    }
  };

  const statCards = [
    { label: 'Cumulative Revenue', value: `$${totalRevenue}`, trend: 'Gross income collected', icon: DollarSign, color: 'text-emerald-500 bg-emerald-500/10' },
    { label: 'Active Beasts', value: activeMembers, trend: 'Paid active accounts', icon: Users, color: 'text-gym-accent bg-gym-accent/10 dark:text-gym-accent' },
    { label: 'Expired Slips', value: expiredMembers, trend: 'Renewals required', icon: Award, color: 'text-rose-500 bg-rose-500/10' },
    { label: 'Attendance logs', value: attendanceCount, trend: 'All-time marked slots', icon: CalendarDays, color: 'text-indigo-500 bg-indigo-500/10' },
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Header controls */}
      <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/40 pb-4">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Analytical desk
          </span>
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-display uppercase tracking-tight">
            Administrative Reports Exporters
          </h3>
        </div>
      </div>

      {/* 2. Stats Grid cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="glass-card p-5 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {s.label}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display leading-tight">
                  {s.value}
                </h3>
                <p className="text-[10px] font-semibold text-slate-400">
                  {s.trend}
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl ${s.color}`}>
                <Icon className="w-5.5 h-5.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Export Actions Desk */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 max-w-4xl mx-auto">
        
        {/* Excel Exporter Card */}
        <div className="glass-card p-6 sm:p-8 space-y-6 text-center flex flex-col items-center justify-between hover:scale-101 hover:shadow-2xl transition-all duration-300">
          <div className="space-y-4">
            <div className="p-4 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full w-fit mx-auto">
              <FileSpreadsheet className="w-10 h-10 animate-pulse" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-900 dark:text-white font-display uppercase tracking-tight">
                EXPORT EXCEL SPREADSHEETS
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2 max-w-xs mx-auto">
                Compiles multi-sheet spreadsheets containing full rosters, dates, metrics, and billing logs. Perfect for bookkeeping audits!
              </p>
            </div>
          </div>

          <button
            onClick={handleExportExcel}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-500/10 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Generate Excel Report</span>
          </button>
        </div>

        {/* PDF Exporter Card */}
        <div className="glass-card p-6 sm:p-8 space-y-6 text-center flex flex-col items-center justify-between hover:scale-101 hover:shadow-2xl transition-all duration-300">
          <div className="space-y-4">
            <div className="p-4 bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 rounded-full w-fit mx-auto">
              <FileText className="w-10 h-10 animate-pulse" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-900 dark:text-white font-display uppercase tracking-tight">
                EXPORT VECTOR PDF DOCUMENTS
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2 max-w-xs mx-auto">
                Compiles beautifully styled multi-column print-ready PDF rosters featuring customized headers, margins, and active status tags.
              </p>
            </div>
          </div>

          <button
            onClick={handleExportPDF}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider bg-rose-600 text-white hover:bg-rose-700 shadow-md shadow-rose-500/10 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Generate PDF Directory</span>
          </button>
        </div>

      </div>

    </div>
  );
};

export default Reports;
