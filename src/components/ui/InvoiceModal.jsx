import React, { useRef } from 'react';
import jsPDF from 'jspdf';
import { X, Printer, Download, Dumbbell, Calendar, CreditCard, Tag } from 'lucide-react';

const InvoiceModal = ({ isOpen, onClose, payment }) => {
  const invoiceRef = useRef(null);

  if (!isOpen || !payment) return null;

  // Print invoice card selectively using CSS
  const handlePrint = () => {
    window.print();
  };

  // Generate vector PDF dynamically using jsPDF
  const handleDownloadPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a5' // A5 is perfect for clean, compact receipts!
    });

    // Color palette
    const primaryColor = '#0f1322';
    const accentColor = '#6366f1';
    
    // Header
    doc.setFillColor(15, 19, 34); // Slate-900
    doc.rect(0, 0, 148, 25, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('FITFLOW FITNESS STUDIO', 10, 15);
    
    doc.setFontSize(8);
    doc.setFont('Helvetica', 'normal');
    doc.text('OFFICIAL INVOICE RECEIPT', 10, 20);

    // Invoice Meta
    doc.setTextColor(primaryColor);
    doc.setFontSize(9);
    doc.setFont('Helvetica', 'bold');
    doc.text(`Invoice No: ${payment.invoiceNo || 'INV-2026-XXXX'}`, 10, 35);
    doc.text(`Date: ${payment.date}`, 10, 40);

    // Bill To
    doc.setFont('Helvetica', 'bold');
    doc.text('BILL TO:', 10, 52);
    doc.setFont('Helvetica', 'normal');
    doc.text(`Member Name: ${payment.memberName}`, 10, 58);
    doc.text(`Member ID: ${payment.memberId}`, 10, 64);
    
    // Horizontal divider
    doc.setDrawColor(200, 200, 200);
    doc.line(10, 72, 138, 72);

    // Plan Items Header
    doc.setFillColor(240, 240, 240);
    doc.rect(10, 76, 128, 8, 'F');
    doc.setFont('Helvetica', 'bold');
    doc.text('MEMBERSHIP PLAN DETAILS', 12, 81.5);
    doc.text('TOTALRATE', 115, 81.5);

    // Plan details
    doc.setFont('Helvetica', 'normal');
    doc.text(`${payment.planName}`, 12, 92);
    
    doc.setFont('Helvetica', 'bold');
    doc.text(`$${payment.amount}.00`, 115, 92);

    // Sub details
    doc.setFont('Helvetica', 'oblique');
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text(`Billing duration: Active from ${payment.startDate || 'N/A'} to ${payment.expiryDate || 'N/A'}`, 12, 97);

    // Divider
    doc.line(10, 105, 138, 105);

    // Payment Meta
    doc.setTextColor(primaryColor);
    doc.setFontSize(9);
    doc.setFont('Helvetica', 'normal');
    doc.text('Payment Gateway:', 10, 112);
    doc.setFont('Helvetica', 'bold');
    doc.text(`${payment.method || 'Cash'}`, 45, 112);

    doc.setFont('Helvetica', 'normal');
    doc.text('Transaction Status:', 10, 118);
    doc.setTextColor(16, 185, 129); // Green
    doc.text('SUCCESS / PAID', 45, 118);

    // Footer note
    doc.setTextColor(120, 120, 120);
    doc.setFont('Helvetica', 'oblique');
    doc.setFontSize(8);
    doc.text('Thank you for being part of the FitFlow family!', 38, 135);
    doc.text('For queries, contact support@fitflow.com', 41, 140);

    // Save
    doc.save(`Invoice_${payment.invoiceNo || 'Receipt'}.pdf`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Invoice Card Container */}
      <div className="relative w-full max-w-lg bg-white dark:bg-gym-dark-900 rounded-2xl shadow-2xl overflow-hidden z-10 border border-slate-200/60 dark:border-slate-800/60 animate-in zoom-in-95 duration-200">
        
        {/* Controls Header (Hidden during Print) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800/50 bg-slate-50 dark:bg-gym-dark-950 print:hidden flex-shrink-0">
          <span className="text-sm font-bold text-slate-800 dark:text-white font-display">
            Invoice Receipt
          </span>
          <div className="flex items-center gap-2">
            <button 
              onClick={handlePrint}
              className="p-1.5 bg-white dark:bg-gym-dark-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-gym-dark-800 rounded-lg transition-colors cursor-pointer"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button 
              onClick={handleDownloadPDF}
              className="p-1.5 bg-white dark:bg-gym-dark-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-gym-dark-800 rounded-lg transition-colors cursor-pointer"
              title="Download PDF"
            >
              <Download className="w-4 h-4" />
            </button>
            <button 
              onClick={onClose}
              className="p-1.5 bg-white dark:bg-gym-dark-900 text-slate-400 hover:text-slate-600 dark:hover:text-gym-accent border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-gym-dark-800 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Invoice Receipt Body (This gets printed directly) */}
        <div 
          ref={invoiceRef}
          className="p-8 space-y-6 text-slate-800 dark:text-slate-100 bg-white dark:bg-gym-dark-900 print:p-10 print:text-black print:bg-white"
        >
          {/* Gym Header Branding */}
          <div className="flex justify-between items-start border-b border-dashed border-slate-200 dark:border-slate-800/80 pb-5">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1.5 bg-slate-900 text-gym-accent rounded-lg flex items-center justify-center">
                  <Dumbbell className="w-4 h-4" />
                </div>
                <h2 className="text-base font-black text-slate-950 dark:text-white print:text-black font-display tracking-tight">
                  FITFLOW STUDIO
                </h2>
              </div>
              <p className="text-[10px] text-slate-400 leading-tight">
                123 Powerlifting Arena, Gym Road<br />
                support@fitflow.com | +1 888 555 GYMS
              </p>
            </div>
            <div className="text-right">
              <span className="inline-block px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full text-[9px] font-black tracking-wider uppercase mb-1.5">
                Paid
              </span>
              <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                Invoice No: {payment.invoiceNo}
              </p>
            </div>
          </div>

          {/* Member Details */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block mb-1">
                Billed To
              </span>
              <h4 className="font-extrabold text-slate-950 dark:text-white print:text-black">
                {payment.memberName}
              </h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                ID: {payment.memberId}
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block mb-1">
                Transaction Date
              </span>
              <p className="font-bold text-slate-900 dark:text-slate-100 print:text-black flex items-center justify-end gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {payment.date}
              </p>
            </div>
          </div>

          {/* Pricing breakdown table */}
          <div className="border border-slate-200/50 dark:border-slate-800/60 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-gym-dark-950/20">
            <div className="flex justify-between px-4 py-2.5 bg-slate-100/60 dark:bg-gym-dark-950 border-b border-slate-200/50 dark:border-slate-800/60 text-[10px] font-black text-slate-400 uppercase tracking-wider">
              <span>Item Description</span>
              <span>Amount</span>
            </div>
            <div className="p-4 space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white print:text-black flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-primary-500" />
                    {payment.planName}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Access tier validity:<br />
                    Active from <strong className="text-slate-600 dark:text-slate-300 print:text-black">{payment.startDate}</strong> to <strong className="text-slate-600 dark:text-slate-300 print:text-black">{payment.expiryDate}</strong>
                  </p>
                </div>
                <span className="text-sm font-black text-slate-950 dark:text-white print:text-black">
                  ${payment.amount}.00
                </span>
              </div>
            </div>
            <div className="flex justify-between items-center px-4 py-3 bg-slate-100/60 dark:bg-gym-dark-950 border-t border-slate-200/50 dark:border-slate-800/60 font-display">
              <span className="text-xs font-black text-slate-500 uppercase tracking-wider">Total Received</span>
              <span className="text-base font-black text-slate-950 dark:text-white print:text-black">
                ${payment.amount}.00
              </span>
            </div>
          </div>

          {/* Payment Method Details */}
          <div className="flex justify-between items-center bg-slate-50 dark:bg-gym-dark-950/40 border border-slate-200/30 dark:border-slate-800/40 rounded-xl px-4 py-3 text-xs">
            <span className="font-semibold text-slate-400">Payment Gateway</span>
            <span className="font-black text-slate-900 dark:text-slate-100 print:text-black flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-slate-400" />
              {payment.method || 'Cash / Hand'}
            </span>
          </div>

          {/* Print specific instructions */}
          <div className="text-center text-[10px] text-slate-400 italic pt-2 border-t border-dashed border-slate-200 dark:border-slate-800">
            This is an electronically generated official receipt. Thank you for training with us!
          </div>
        </div>
      </div>

      {/* CSS overrides for print media */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .fixed, .fixed * {
            visibility: hidden;
          }
          /* Target our printable container explicitly */
          div.print\\:p-10 {
            visibility: visible;
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none;
            box-shadow: none;
            padding: 0px !important;
            margin: 0px !important;
          }
          div.print\\:p-10 * {
            visibility: visible;
            color: black !important;
          }
        }
      `}</style>
    </div>
  );
};

export default InvoiceModal;
