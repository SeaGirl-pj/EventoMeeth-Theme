import { Search, Bell, MessageSquare, Users, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#660001]">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl text-black">EventoMeet</span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search events, people, companies..."
              className="w-full pl-10 rounded-full border-gray-200 bg-gray-50"
            />
          </div>

          {/* Navigation Icons */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-full relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#88a37b]"></span>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <MessageSquare className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Users className="h-5 w-5" />
            </Button>
            <Avatar className="h-9 w-9 cursor-pointer border-2 border-[#047857]">
              <AvatarImage src="https://images.unsplash.com/photo-1762341116674-784c5dbedeb1?w=100&h=100&fit=crop" />
              <AvatarFallback>ME</AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-3 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            placeholder="Search..."
            className="w-full pl-10 rounded-full border-gray-200 bg-gray-50"
          />
        </div>
      </div>
    </header>
  );
}
