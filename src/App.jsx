import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Database Seed Trigger
import { seedDatabase } from './firebase/db';

// Shared Components & Guards
import ProtectedRoute from './components/admin/ProtectedRoute';
import Header from './components/public/Header';
import Footer from './components/public/Footer';
import Sidebar from './components/admin/Sidebar';
import Navbar from './components/admin/Navbar';

// Public Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Services from './pages/public/Services';
import PublicPlans from './pages/public/PublicPlans';
import Contact from './pages/public/Contact';

// Private/Auth Pages
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Members from './pages/admin/Members';
import Attendance from './pages/admin/Attendance';
import MembershipPlans from './pages/admin/MembershipPlans';
import Payments from './pages/admin/Payments';
import Inquiries from './pages/admin/Inquiries';
import Reports from './pages/admin/Reports';
import Settings from './pages/admin/Settings';
import Profile from './pages/admin/Profile';
import NotFound from './pages/admin/NotFound';

// ==========================================
// 1. PUBLIC WEBSITE LAYOUT
// ==========================================
const PublicLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-gym-dark-950 transition-colors duration-300">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

// ==========================================
// 2. ADMIN BACKEND DUAL LAYOUT
// ==========================================
const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gym-dark-950 text-slate-800 dark:text-slate-100 flex transition-colors duration-300">
      {/* Sidebar Navigation Drawer */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Administrative content pane */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <Navbar toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

// ==========================================
// 3. MASTER ROUTING ROUTER
// ==========================================
function App() {
  
  // Safe Seed database locally on initial application load
  useEffect(() => {
    seedDatabase();
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          {/* Toast Notification Container */}
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#0f1322',
                color: '#fff',
                borderRadius: '12px',
                fontSize: '13px',
                border: '1px solid rgba(255,255,255,0.05)'
              },
            }}
          />

          <Routes>
            {/* PUBLIC WEBSITE ROUTES */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/pricing" element={<PublicPlans />} />
              <Route path="/contact" element={<Contact />} />
            </Route>

            {/* SECURE ADMIN AUTH LOGIN */}
            <Route path="/login" element={<Login />} />

            {/* ADMIN BACKEND MODULES (Guarded & Protected) */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              {/* Default redirects */}
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="members" element={<Members />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="plans" element={<MembershipPlans />} />
              <Route path="payments" element={<Payments />} />
              <Route path="inquiries" element={<Inquiries />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<Settings />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* CATCH ALL 404 NOT FOUND */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
