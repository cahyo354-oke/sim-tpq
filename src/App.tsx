import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { MasterBidangTpqView } from './components/MasterBidangTpqView';
import { MasterMateriView } from './components/MasterMateriView';
import { TpqManagementView } from './components/TpqManagementView';
import { GuruGradingView } from './components/GuruGradingView';
import { GuruSantriBinaanView } from './components/GuruSantriBinaanView';
import { SuperAdminUsersView } from './components/SuperAdminUsersView';
import { PrintModal } from './components/PrintModal';
import { LoginScreen } from './components/LoginScreen';
import { UserRole } from './types';

const ALLOWED_TABS_BY_ROLE: Record<UserRole, string[]> = {
  admin_ppg: ['dashboard', 'kelola_akun', 'bidang', 'tpq', 'materi', 'santri', 'santri_all', 'rapor_tpq'],
  admin_bidang: ['dashboard', 'tpq', 'santri', 'santri_all'],
  admin_tpq: ['dashboard', 'profil_tpq', 'guru', 'santri', 'rapor_tpq'],
  guru: ['dashboard', 'input_nilai', 'catatan_moral', 'rapor_tpq'],
};

function MainApp() {
  const { currentUser } = useApp();
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const allowed = ALLOWED_TABS_BY_ROLE[currentUser.role] || ['dashboard'];
    if (!allowed.includes(activeTab)) {
      setActiveTab('dashboard');
    }
  }, [currentUser.role, activeTab]);

  if (!isLoggedIn) {
    return (
      <LoginScreen
        onLoginSuccess={() => {
          setActiveTab('dashboard');
          setIsSidebarOpen(false);
          setIsLoggedIn(true);
        }}
      />
    );
  }

  const renderContent = () => {
    const allowed = ALLOWED_TABS_BY_ROLE[currentUser.role] || ['dashboard'];
    if (!allowed.includes(activeTab)) {
      return <DashboardView setActiveTab={setActiveTab} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <DashboardView setActiveTab={setActiveTab} />;
      case 'kelola_akun':
        return currentUser.role === 'admin_ppg' ? (
          <SuperAdminUsersView />
        ) : (
          <DashboardView setActiveTab={setActiveTab} />
        );
      case 'bidang':
        return <MasterBidangTpqView type="bidang" />;
      case 'tpq':
        return <MasterBidangTpqView type="tpq" />;
      case 'materi':
        return <MasterMateriView />;
      case 'guru':
        return <TpqManagementView activeSubTab="guru" />;
      case 'santri':
      case 'santri_all':
        return <TpqManagementView activeSubTab="santri" />;
      case 'santri_binaan':
        return <GuruSantriBinaanView setActiveTab={setActiveTab} />;
      case 'profil_tpq':
        return <TpqManagementView activeSubTab="profil_tpq" />;
      case 'input_nilai':
        return <GuruGradingView mode="grading" />;
      case 'catatan_moral':
        return <GuruGradingView mode="moral" />;
      case 'rapor_tpq':
        return <PrintModal />;
      default:
        return <DashboardView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans antialiased text-slate-900">
      <Navbar
        onLogout={() => {
          setActiveTab('dashboard');
          setIsSidebarOpen(false);
          setIsLoggedIn(false);
        }}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Hidden Slide-over Sidebar Drawer */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Full Width Main Content */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        <main className="w-full">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
