import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { UserPlus } from 'lucide-react';

interface SuggestedConnectionProps {
  name: string;
  title: string;
  company: string;
  avatar: string;
  mutualConnections: number;
}

export function SuggestedConnection({ name, title, company, avatar, mutualConnections }: SuggestedConnectionProps) {
  return (
    <Card className="p-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-3">
        <Avatar className="h-12 w-12 border-2 border-gray-100">
          <AvatarImage src={avatar} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm text-black truncate">{name}</h4>
          <p className="text-xs text-gray-500 mb-1 truncate">{title}</p>
          <p className="text-xs text-gray-400 truncate">{company}</p>
          <p className="text-xs text-[#934834] mt-1">{mutualConnections} mutual connections</p>
        </div>
      </div>
      <Button className="w-full mt-3 rounded-xl bg-[#660001] text-white hover:bg-[#faf6f1]" size="sm">
        <UserPlus className="mr-2 h-4 w-4" />
        Connect
      </Button>
    </Card>
  );
}
