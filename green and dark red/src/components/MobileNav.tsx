import { Home, Calendar, Users, TrendingUp, User } from 'lucide-react';
import { Button } from './ui/button';

export function MobileNav() {
  const navItems = [
    { icon: Home, label: 'Feed', active: true },
    { icon: Calendar, label: 'Events', active: false },
    { icon: Users, label: 'Network', active: false },
    { icon: TrendingUp, label: 'Trending', active: false },
    { icon: User, label: 'Profile', active: false },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => (
          <Button
            key={item.label}
            variant="ghost"
            size="sm"
            className={`flex flex-col items-center gap-1 rounded-xl h-auto py-2 px-3 ${
              item.active ? 'text-[#934834]' : 'text-gray-500'
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs">{item.label}</span>
          </Button>
        ))}
      </div>
    </nav>
  );
}
