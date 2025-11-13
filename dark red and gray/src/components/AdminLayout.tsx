import { ReactNode } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { LayoutDashboard, Users, Calendar, DollarSign, BarChart3, Settings, LogOut, Menu } from 'lucide-react';

interface AdminLayoutProps {
  children: ReactNode;
  activePage: string;
  onNavigate: (page: string) => void;
}

export function AdminLayout({ children, activePage, onNavigate }: AdminLayoutProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'payments', label: 'Payments', icon: DollarSign },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#660001]">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl text-black">EventoMeet</span>
              <span className="ml-2 text-sm text-gray-500">Admin</span>
            </div>
          </div>
          <Button variant="outline" className="rounded-xl">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 min-h-[calc(100vh-73px)] border-r border-gray-200 bg-white p-4">
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <Button
                key={item.id}
                variant={activePage === item.id ? 'default' : 'ghost'}
                className={`w-full justify-start rounded-xl ${
                  activePage === item.id
                    ? 'bg-[#660001] text-white hover:bg-[#ffd256]'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => onNavigate(item.id)}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.label}
              </Button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
