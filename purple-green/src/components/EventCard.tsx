import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface EventCardProps {
  title: string;
  company: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  image: string;
  category: string;
  featured?: boolean;
}

export function EventCard({ title, company, date, time, location, attendees, image, category, featured }: EventCardProps) {
  return (
    <Card className="overflow-hidden rounded-2xl  shadow-md hover:shadow-xl transition-all hover:-translate-y-1 bg-[#f7f0e9] ">
      {/* Event Image */}
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        {featured && (
          <Badge className="absolute top-3 left-3 bg-[#047857] text-white rounded-full">
            Featured
          </Badge>
        )}
        <Badge className="absolute top-3 right-3 bg-black/70 text-white rounded-full">
          {category}
        </Badge>
      </div>

      {/* Event Details */}
      <div className="p-5">
        <h3 className="mb-2 text-black line-clamp-2">{title}</h3>
        <p className="text-gray-500 text-sm mb-4">{company}</p>

        <div className="space-y-2 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#047857]" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#047857]" />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#047857]" />
            <span className="line-clamp-1">{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#047857]" />
            <span>{attendees} attending</span>
          </div>
        </div>

        <Button className="w-full rounded-xl bg-[#047857] text-white hover:bg-[#faf6f1]">
          Register Now
        </Button>
      </div>
    </Card>
  );
}
