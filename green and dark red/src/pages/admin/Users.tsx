import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Search, Filter, UserPlus, MoreHorizontal, Mail, Ban, CheckCircle } from 'lucide-react';

export function AdminUsers() {
  const users = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      email: 'sarah.mitchell@example.com',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      role: 'Event Manager',
      company: 'Global Events Ltd',
      status: 'Active',
      joined: 'Jan 15, 2024',
      events: 12,
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@example.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
      role: 'Trade Show Manager',
      company: 'ExpoWorld Inc',
      status: 'Active',
      joined: 'Feb 3, 2024',
      events: 8,
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@example.com',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      role: 'Events Coordinator',
      company: 'MeetHub Solutions',
      status: 'Inactive',
      joined: 'Mar 22, 2024',
      events: 5,
    },
    {
      id: 4,
      name: 'David Park',
      email: 'david.park@example.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      role: 'Marketing Director',
      company: 'EventPro Ltd',
      status: 'Active',
      joined: 'Apr 8, 2024',
      events: 15,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="mb-1 text-black">User Management</h1>
          <p className="text-gray-500">Manage platform users and permissions</p>
        </div>
        <Button className="rounded-xl bg-[#660001] text-white hover:bg-[#660001]/90">
          <UserPlus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="text-sm text-gray-600 mb-1">Total Users</div>
          <div className="text-2xl text-black">12,458</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="text-sm text-gray-600 mb-1">Active Users</div>
          <div className="text-2xl text-green-600">11,234</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="text-sm text-gray-600 mb-1">New This Month</div>
          <div className="text-2xl text-blue-600">1,458</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="text-sm text-gray-600 mb-1">Inactive</div>
          <div className="text-2xl text-orange-600">1,224</div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 rounded-2xl shadow-md">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input placeholder="Search users..." className="pl-10 rounded-xl" />
          </div>
          <Button variant="outline" className="rounded-xl">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>
      </Card>

      {/* Users Table */}
      <Card className="rounded-2xl shadow-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role & Company</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Events</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-black">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-black">{user.role}</div>
                  <div className="text-sm text-gray-500">{user.company}</div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={`rounded-full ${
                      user.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {user.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-black">{user.events}</TableCell>
                <TableCell className="text-gray-600">{user.joined}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="icon" className="rounded-xl">
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-xl">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
