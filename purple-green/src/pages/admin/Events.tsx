import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Search, Filter, Plus, Calendar, MapPin, Users, DollarSign } from 'lucide-react';

export function AdminEvents() {
  const events = [
    {
      id: 1,
      name: 'Global Tech Exhibition 2025',
      organizer: 'TechExpo International',
      date: 'March 15-17, 2025',
      location: 'Las Vegas, NV',
      attendees: 1243,
      revenue: '$12,430',
      status: 'Active',
      category: 'Technology',
    },
    {
      id: 2,
      name: 'International Trade Show Summit',
      organizer: 'Global Events Ltd',
      date: 'April 2-4, 2025',
      location: 'London, UK',
      attendees: 856,
      revenue: '$8,560',
      status: 'Active',
      category: 'Business',
    },
    {
      id: 3,
      name: 'Event Marketing Expo',
      organizer: 'ExpoWorld Inc',
      date: 'April 20-21, 2025',
      location: 'Dubai, UAE',
      attendees: 2105,
      revenue: '$21,050',
      status: 'Upcoming',
      category: 'Marketing',
    },
    {
      id: 4,
      name: 'Healthcare Innovation Summit',
      organizer: 'MedTech Events',
      date: 'May 5-7, 2025',
      location: 'Singapore',
      attendees: 645,
      revenue: '$6,450',
      status: 'Draft',
      category: 'Healthcare',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="mb-1 text-black">Event Management</h1>
          <p className="text-gray-500">Manage all platform events</p>
        </div>
        <Button className="rounded-xl bg-[#5a416f] text-white hover:bg-[#5a416f]/90">
          <Plus className="mr-2 h-4 w-4" />
          Create Event
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Total Events</div>
          <div className="text-2xl text-black">342</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-green-100 flex items-center justify-center">
              <Users className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Total Attendees</div>
          <div className="text-2xl text-black">45,230</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-purple-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
          <div className="text-2xl text-black">$452,300</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-orange-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Active Venues</div>
          <div className="text-2xl text-black">67</div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 rounded-2xl shadow-md">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input placeholder="Search events..." className="pl-10 rounded-xl" />
          </div>
          <Button variant="outline" className="rounded-xl">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>
      </Card>

      {/* Events Table */}
      <Card className="rounded-2xl shadow-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Event Name</TableHead>
              <TableHead>Organizer</TableHead>
              <TableHead>Date & Location</TableHead>
              <TableHead>Attendees</TableHead>
              <TableHead>Revenue</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {events.map((event) => (
              <TableRow key={event.id}>
                <TableCell>
                  <div className="text-black">{event.name}</div>
                  <Badge variant="secondary" className="mt-1 text-xs rounded-full">
                    {event.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-gray-600">{event.organizer}</TableCell>
                <TableCell>
                  <div className="text-black">{event.date}</div>
                  <div className="text-sm text-gray-500">{event.location}</div>
                </TableCell>
                <TableCell className="text-black">{event.attendees}</TableCell>
                <TableCell className="text-black">{event.revenue}</TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={`rounded-full ${
                      event.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : event.status === 'Upcoming'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {event.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm" className="rounded-xl">
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
