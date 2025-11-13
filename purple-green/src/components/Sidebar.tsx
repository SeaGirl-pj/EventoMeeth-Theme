import { Home, Calendar, Briefcase, Users, TrendingUp, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export function Sidebar() {
  const menuItems = [
    { icon: Home, label: 'Feed', active: true },
    { icon: Calendar, label: 'Events', active: false },
    { icon: Briefcase, label: 'Companies', active: false },
    { icon: Users, label: 'My Network', active: false },
    { icon: TrendingUp, label: 'Trending', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <aside className="hidden lg:block w-64 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
      <Card className="p-4 rounded-2xl shadow-md bg-[#f7f0e9]">
        {/* Profile Summary */}
        <div className="flex flex-col items-center text-center mb-6 pb-6 border-b border-gray-100">
          <Avatar className="h-20 w-20 mb-3 border-4 border-[#5a416f]">
            <AvatarImage src="https://images.unsplash.com/photo-1762341116674-784c5dbedeb1?w=200&h=200&fit=crop" />
            <AvatarFallback>ME</AvatarFallback>
          </Avatar>
          <h3 className="mb-1 text-black">Alex Johnson</h3>
          <p className="text-gray-500 text-sm">Event Manager @ ExpoTech</p>
          <div className="flex gap-4 mt-3 text-sm">
            <div>
              <div className="text-[#63794c]">342</div>
              <div className="text-gray-500">Connections</div>
            </div>
            <div>
              <div className="text-[#63794c]">28</div>
              <div className="text-gray-500">Events</div>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <Button
              key={item.label}
              variant={item.active ? 'default' : 'ghost'}
              className={`w-full justify-start rounded-xl ${
                item.active
                  ? 'bg-[#5a416f] text-white hover:bg-[#ffd256]'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.label}
            </Button>
          ))}
        </nav>
      </Card>
    </aside>
  );
}
