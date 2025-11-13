import { useState } from 'react';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { Profile } from './pages/Profile';
import { Messages } from './pages/Messages';
import { Notifications } from './pages/Notifications';
import { EventCalendar } from './pages/EventCalendar';
import { Matchmaking } from './pages/Matchmaking';
import { CompanyPage } from './pages/CompanyPage';
import { AdminLayout } from './components/AdminLayout';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminUsers } from './pages/admin/Users';
import { AdminEvents } from './pages/admin/Events';
import { AdminPayments } from './pages/admin/Payments';
import { AdminReports } from './pages/admin/Reports';

type Page = 'login' | 'signup' | 'onboarding' | 'home' | 'profile' | 'messages' | 'notifications' | 'calendar' | 'matchmaking' | 'company' | 'admin';
type AdminPage = 'dashboard' | 'users' | 'events' | 'payments' | 'reports' | 'settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [adminPage, setAdminPage] = useState<AdminPage>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const handleSignup = () => {
    setCurrentPage('onboarding');
  };

  const handleOnboardingComplete = () => {
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const navigateToPage = (page: Page) => {
    setCurrentPage(page);
  };

  const navigateToAdminPage = (page: string) => {
    setAdminPage(page as AdminPage);
  };

  // Login/Signup flow
  if (!isAuthenticated) {
    if (currentPage === 'login') {
      return <Login onLogin={handleLogin} onSwitchToSignup={() => setCurrentPage('signup')} />;
    }
    if (currentPage === 'signup') {
      return <Signup onSignup={handleSignup} onSwitchToLogin={() => setCurrentPage('login')} />;
    }
    if (currentPage === 'onboarding') {
      return <Onboarding onComplete={handleOnboardingComplete} />;
    }
  }

  // Admin panel
  if (currentPage === 'admin') {
    const renderAdminContent = () => {
      switch (adminPage) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'users':
          return <AdminUsers />;
        case 'events':
          return <AdminEvents />;
        case 'payments':
          return <AdminPayments />;
        case 'reports':
          return <AdminReports />;
        default:
          return <AdminDashboard />;
      }
    };

    return (
      <AdminLayout activePage={adminPage} onNavigate={navigateToAdminPage}>
        {renderAdminContent()}
      </AdminLayout>
    );
  }

  // Main application
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'profile':
        return <Profile />;
      case 'messages':
        return <Messages />;
      case 'notifications':
        return <Notifications />;
      case 'calendar':
        return <EventCalendar />;
      case 'matchmaking':
        return <Matchmaking />;
      case 'company':
        return <CompanyPage />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Page Navigation Buttons (Demo purposes) */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-200 overflow-x-auto">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 py-3">
            <button
              onClick={() => navigateToPage('home')}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                currentPage === 'home' ? 'bg-[#d6e1d4] border-2 border-[#88a37b] text-black' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => navigateToPage('profile')}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                currentPage === 'profile' ? 'bg-[#d6e1d4] text-black border-2 border-[#88a37b]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => navigateToPage('messages')}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                currentPage === 'messages' ? 'bg-[#d6e1d4] text-black border-2 border-[#88a37b]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Messages
            </button>
            <button
              onClick={() => navigateToPage('notifications')}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                currentPage === 'notifications' ? 'bg-[#d6e1d4] text-black border-2 border-[#88a37b]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Notifications
            </button>
            <button
              onClick={() => navigateToPage('calendar')}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                currentPage === 'calendar' ? 'bg-[#d6e1d4] text-black border-2 border-[#88a37b]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Calendar
            </button>
            <button
              onClick={() => navigateToPage('matchmaking')}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                currentPage === 'matchmaking' ? 'bg-[#d6e1d4] text-black border-2 border-[#88a37b]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Matchmaking
            </button>
            <button
              onClick={() => navigateToPage('company')}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                currentPage === 'company' ? 'bg-[#d6e1d4] text-black border-2 border-[#88a37b]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Company
            </button>
            <button
              onClick={() => navigateToPage('admin')}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap ${
                currentPage === 'admin' ? 'bg-[#660001] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Admin
            </button>
          </div>
        </div>
      </div>

      {renderPage()}

      {/* Mobile Navigation */}
      {currentPage !== 'admin' && <MobileNav />}

      {/* Mobile Bottom Spacing */}
      {currentPage !== 'admin' && <div className="h-20 lg:hidden" />}
    </div>
  );
}
