import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Users, Calendar, DollarSign, TrendingUp, ArrowUp, ArrowDown, Activity, Eye } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function AdminDashboard() {
  const stats = [
    {
      title: 'Total Users',
      value: '12,458',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'bg-[#ff0000]',
    },
    {
      title: 'Active Events',
      value: '342',
      change: '+8.2%',
      trend: 'up',
      icon: Calendar,
      color: 'bg-green-500',
    },
    {
      title: 'Revenue (MTD)',
      value: '$45,230',
      change: '+23.1%',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-purple-500',
    },
    {
      title: 'Engagement Rate',
      value: '68.4%',
      change: '-2.4%',
      trend: 'down',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  const revenueData = [
    { month: 'Jan', revenue: 32000, users: 980 },
    { month: 'Feb', revenue: 35000, users: 1050 },
    { month: 'Mar', revenue: 38000, users: 1180 },
    { month: 'Apr', revenue: 42000, users: 1340 },
    { month: 'May', revenue: 39000, users: 1280 },
    { month: 'Jun', revenue: 45230, users: 1458 },
  ];

  const categoryData = [
    { name: 'Technology', value: 35, color: '#00a63e' },
    { name: 'Business', value: 25, color: '#155dfc' },
    { name: 'Healthcare', value: 20, color: '#ff0004ff' },
    { name: 'Education', value: 12, color: '#9810fa' },
    { name: 'Other', value: 8, color: '#ff6900' },
  ];

  const recentActivity = [
    { user: 'Sarah Mitchell', action: 'Created new event', event: 'Tech Summit 2025', time: '5 min ago' },
    { user: 'Michael Chen', action: 'Registered for', event: 'Digital Marketing Expo', time: '12 min ago' },
    { user: 'Emily Rodriguez', action: 'Updated profile', event: null, time: '23 min ago' },
    { user: 'David Park', action: 'Posted update', event: null, time: '1 hour ago' },
    { user: 'Jennifer Williams', action: 'Made connection', event: null, time: '2 hours ago' },
  ];

  const topEvents = [
    { name: 'Global Tech Exhibition', attendees: 1243, revenue: '$12,430', status: 'Active' },
    { name: 'International Trade Show', attendees: 856, revenue: '$8,560', status: 'Active' },
    { name: 'Marketing Expo 2025', attendees: 2105, revenue: '$21,050', status: 'Upcoming' },
    { name: 'Healthcare Summit', attendees: 645, revenue: '$6,450', status: 'Active' },
  ];

  return (
    <div className="space-y-6 ">
      <div className="flex items-center justify-between ">
        <div>
          <h1 className="mb-1 text-black">Admin Dashboard</h1>
          <p className="text-gray-500">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl">
            <Activity className="mr-2 h-4 w-4" />
            View Reports
          </Button>
          <Button className="rounded-xl bg-[#5a416f] text-white hover:bg-[#667b4e]/90">
            <Eye className="mr-2 h-4 w-4" />
            Live Analytics
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
        {stats.map((stat, i) => (
          <Card key={i} className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <div className="flex items-start justify-between mb-4">
              <div className={`h-12 w-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <Badge
                variant="secondary"
                className={`rounded-full ${
                  stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}
              >
                {stat.trend === 'up' ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                {stat.change}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
              <p className="text-3xl text-black">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2">
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <h3 className="mb-6 text-black">Revenue & User Growth</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #E5E7EB',
                    borderRadius: '12px',
                    padding: '12px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#5a416f" strokeWidth={3} name="Revenue ($)" />
                <Line type="monotone" dataKey="users" stroke="#667b4e" strokeWidth={3} name="New Users" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Event Categories */}
        <div>
          <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
            <h3 className="mb-6 text-black">Event Categories</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {categoryData.map((cat, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span className="text-gray-700">{cat.name}</span>
                  </div>
                  <span className="text-gray-900">{cat.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-black">Recent Activity</h3>
            <Button variant="ghost" size="sm" className="text-[#63794c] rounded-xl">
              View all
            </Button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="h-2 w-2 rounded-full bg-[#5a416f] mt-2" />
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="text-black">{activity.user}</span> {activity.action}
                    {activity.event && <span className="text-[#63794c]"> {activity.event}</span>}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Events */}
        <Card className="p-6 rounded-2xl shadow-md bg-[#f7f0e9]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-black">Top Events</h3>
            <Button variant="ghost" size="sm" className="text-[#63794c] rounded-xl">
              View all
            </Button>
          </div>
          <div className="space-y-4">
            {topEvents.map((event, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-gray-50">
                <div className="flex-1">
                  <h4 className="text-sm text-black mb-1">{event.name}</h4>
                  <div className="flex items-center gap-3 text-xs text-gray-600">
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {event.attendees}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3" />
                      {event.revenue}
                    </span>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className={`rounded-full ${
                    event.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {event.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
