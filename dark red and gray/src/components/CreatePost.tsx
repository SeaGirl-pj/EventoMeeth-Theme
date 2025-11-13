import { Image, Video, Calendar, Smile } from 'lucide-react';
import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';

export function CreatePost() {
  return (
    <Card className="p-6 rounded-2xl shadow-md mb-6">
      <div className="flex gap-3 mb-4">
        <Avatar className="h-12 w-12 border-2 border-gray-100">
          <AvatarImage src="https://images.unsplash.com/photo-1762341116674-784c5dbedeb1?w=200&h=200&fit=crop" />
          <AvatarFallback>ME</AvatarFallback>
        </Avatar>
        <Textarea
          placeholder="Share your event insights, network updates, or industry news..."
          className="min-h-[80px] rounded-2xl border-gray-200 resize-none"
        />
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" className="rounded-xl text-gray-600 hover:bg-gray-100">
            <Image className="mr-2 h-5 w-5 text-[#4e4e4e]" />
            Photo
          </Button>
          <Button variant="ghost" size="sm" className="rounded-xl text-gray-600 hover:bg-gray-100">
            <Video className="mr-2 h-5 w-5 text-[#4e4e4e]" />
            Video
          </Button>
          <Button variant="ghost" size="sm" className="rounded-xl text-gray-600 hover:bg-gray-100">
            <Calendar className="mr-2 h-5 w-5 text-[#4e4e4e]" />
            Event
          </Button>
          <Button variant="ghost" size="sm" className="rounded-xl text-gray-600 hover:bg-gray-100 hidden sm:flex">
            <Smile className="mr-2 h-5 w-5 text-[#4e4e4e]" />
            Feeling
          </Button>
        </div>
        <Button className="rounded-xl bg-[#660001] text-white hover:bg-[#faf6f1]">
          Post
        </Button>
      </div>
    </Card>
  );
}
