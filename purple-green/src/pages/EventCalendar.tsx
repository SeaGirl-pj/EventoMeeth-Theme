import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, MapPin, Clock, Users, Filter, Plus } from 'lucide-react';
import { Calendar } from '../components/ui/calendar';
import { EventCard } from '../components/EventCard';

export function EventCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [view, setView] = useState<'calendar' | 'list'>('calendar');

  const events = [
    {
      id: 1,
      title: 'Global Tech Exhibition 2025',
      company: 'TechExpo International',
      date: 'March 15-17, 2025',
      time: '9:00 AM - 6:00 PM',
      location: 'Las Vegas Convention Center, NV',
      attendees: 1243,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
      category: 'Technology',
      featured: true,
      status: 'registered',
      color: 'blue',
    },
    {
      id: 2,
      title: 'International Trade Show Summit',
      company: 'Global Events Ltd',
      date: 'April 2-4, 2025',
      time: '10:00 AM - 7:00 PM',
      location: 'ExCeL London, UK',
      attendees: 856,
      image: 'https://images.unsplash.com/photo-1560439514-4e9645039924?w=600&h=400&fit=crop',
      category: 'Business',
      featured: false,
      status: 'interested',
      color: '[#5a416f]',
    },
    {
      id: 3,
      title: 'Event Marketing & Networking Expo',
      company: 'ExpoWorld Inc',
      date: 'April 20-21, 2025',
      time: '8:00 AM - 5:00 PM',
      location: 'Dubai World Trade Centre, UAE',
      attendees: 2105,
      image: 'https://images.unsplash.com/photo-1762028892701-692dc360db08?w=600&h=400&fit=crop',
      category: 'Marketing',
      featured: true,
      status: 'registered',
      color: 'purple',
    },
  ];

  const upcomingEvents = [
    {
      date: 'Today, 2:00 PM',
      title: 'Webinar: Future of Event Tech',
      type: 'Virtual',
      color: 'bg-blue-500',
    },
    {
      date: 'Tomorrow, 10:00 AM',
      title: 'Networking Breakfast',
      type: 'In-person',
      color: 'bg-green-500',
    },
    {
      date: 'Mar 15, 9:00 AM',
      title: 'Global Tech Exhibition',
      type: 'In-person',
      color: 'bg-purple-500',
    },
  ];

  const calendarEvents = [
    { day: 15, title: 'Tech Expo', color: 'bg-blue-500' },
    { day: 20, title: 'Networking', color: 'bg-green-500' },
    { day: 25, title: 'Workshop', color: 'bg-purple-500' },
  ];

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="mb-1 text-black">Event Calendar</h1>
          <p className="text-gray-500">Manage your events and schedule</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button className="rounded-xl bg-[#5a416f] text-white hover:bg-[#5a416f]/90">
            <Plus className="mr-2 h-4 w-4" />
            Create Event
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left Sidebar - Calendar */}
        <div className="lg:col-span-4 space-y-6 ">
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <div className="flex items-center justify-between mb-4 ">
              <h3 className="text-black">November 2025</h3>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg bg-white">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg bg-white">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border-0 "
            />
          </Card>

          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <h3 className="mb-4 text-black">Upcoming</h3>
            <div className="space-y-3">
              {upcomingEvents.map((event, i) => (
                <div key={i} className="flex gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className={`h-10 w-1 rounded-full ${event.color}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-black truncate ">{event.title}</p>
                    <p className="text-xs text-gray-500">{event.date}</p>
                    <Badge variant="secondary" className="mt-1 text-xs rounded-full bg-white text-[#63794c]">
                      {event.type}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 rounded-2xl shadow-md bg-gradient-to-br from-[#5a416f] to-[#63794c] text-white">
            <CalendarIcon className="h-8 w-8 mb-3 opacity-90" />
            <h3 className="mb-2">Never Miss an Event</h3>
            <p className="text-sm text-white/90 mb-4">
              Enable calendar sync to get all your events in one place
            </p>
            <Button className="w-full rounded-xl bg-white text-[#63794c] hover:bg-gray-100">
              Sync Calendar
            </Button>
          </Card>
        </div>

        {/* Main Content - Events */}
        <div className="lg:col-span-8 ">
          <div className="flex items-center gap-2 mb-6 ">
            <Button
              variant={view === 'calendar' ? 'default' : 'outline'}
              className={`rounded-xl ${view === 'calendar' ? 'bg-[#5a416f] text-white' : ''}`}
              onClick={() => setView('calendar')}
            >
              Calendar View
            </Button>
            <Button
              variant={view === 'list' ? 'default' : 'outline'}
              className={`rounded-xl ${view === 'list' ? 'bg-[#5a416f] text-white' : ''}`}
              onClick={() => setView('list')}
            >
              List View
            </Button>
          </div>

          {view === 'list' ? (
            <div className="grid md:grid-cols-2 gap-6 ">
              {events.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          ) : (
            <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9] ">
              <h3 className="mb-6 text-black">March 2025</h3>
              
              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2 mb-4 ">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-sm text-gray-500 p-2 ">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2 border-[#63794c]">
                {Array.from({ length: 35 }, (_, i) => {
                  const dayNum = i - 2;
                  const hasEvent = calendarEvents.find((e) => e.day === dayNum);
                  const isToday = dayNum === 8;

                  return (
                    <div
                      key={i}
                      className={`aspect-square p-2 rounded-xl border-2 border transition-all cursor-pointer ${
                        dayNum > 0 && dayNum <= 31
                          ? isToday
                            ? 'bg-[#7ab38a]/10  border-[#5a416f]/20'
                            : 'border-[#7ab38a] hover:border-[#7ab38a] hover:bg-gray-50'
                          : 'border-transparent'
                      }`}
                    >
                      {dayNum > 0 && dayNum <= 31 && (
                        <div className="h-full flex flex-col">
                          <span className={`text-sm ${isToday ? 'text-[#63794c]' : 'text-gray-900'}`}>
                            {dayNum}
                          </span>
                          {hasEvent && (
                            <div className="flex-1 flex items-center justify-center">
                              <div className={`h-2 w-2 rounded-full ${hasEvent.color}`} />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="mb-4 text-black">Events This Month</h4>
                <div className="space-y-3">
                  {events.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                      <div className="h-16 w-16 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={event.image} alt={event.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="text-sm text-black mb-1 truncate">{event.title}</h4>
                            <div className="flex flex-wrap gap-3 text-xs text-gray-600">
                              <div className="flex items-center gap-1">
                                <CalendarIcon className="h-3 w-3" />
                                {event.date}
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {event.location}
                              </div>
                            </div>
                          </div>
                          <Badge
                            variant="secondary"
                            className={`rounded-full ${
                              event.status === 'registered'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {event.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
