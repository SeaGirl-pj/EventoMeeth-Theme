import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Download, FileText, BarChart3, PieChart, TrendingUp } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function AdminReports() {
  const monthlyData = [
    { month: 'Jan', users: 980, events: 45, revenue: 32000 },
    { month: 'Feb', users: 1050, events: 52, revenue: 35000 },
    { month: 'Mar', users: 1180, events: 58, revenue: 38000 },
    { month: 'Apr', users: 1340, events: 64, revenue: 42000 },
    { month: 'May', users: 1280, events: 61, revenue: 39000 },
    { month: 'Jun', users: 1458, events: 68, revenue: 45230 },
  ];

  const reports = [
    {
      title: 'Monthly Revenue Report',
      description: 'Comprehensive revenue breakdown by month',
      date: 'Generated: Nov 8, 2025',
      type: 'Financial',
      status: 'Ready',
    },
    {
      title: 'User Growth Analysis',
      description: 'User acquisition and retention metrics',
      date: 'Generated: Nov 7, 2025',
      type: 'Analytics',
      status: 'Ready',
    },
    {
      title: 'Event Performance Report',
      description: 'Event attendance and engagement statistics',
      date: 'Generated: Nov 6, 2025',
      type: 'Events',
      status: 'Ready',
    },
    {
      title: 'Payment Processing Report',
      description: 'Transaction success rates and payment methods',
      date: 'Generating...',
      type: 'Financial',
      status: 'Processing',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="mb-1 text-black">Reports & Analytics</h1>
          <p className="text-gray-500">View detailed reports and insights</p>
        </div>
        <Button className="rounded-xl bg-[#ffca2c] text-white hover:bg-[#ffca2c]/90">
          <FileText className="mr-2 h-4 w-4" />
          Generate Report
        </Button>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6 rounded-2xl shadow-md">
          <h3 className="mb-6 text-black">User Growth Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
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
              <Line type="monotone" dataKey="users" stroke="#ffca2c" strokeWidth={3} name="New Users" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 rounded-2xl shadow-md">
          <h3 className="mb-6 text-black">Events & Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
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
              <Bar dataKey="events" fill="#4F46E5" name="Events" radius={[8, 8, 0, 0]} />
              <Bar dataKey="revenue" fill="#ffca2c" name="Revenue ($)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Growth Rate</div>
          <div className="text-2xl text-black">+12.5%</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-green-100 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Avg Event Size</div>
          <div className="text-2xl text-black">856</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <PieChart className="h-5 w-5 text-purple-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Conversion Rate</div>
          <div className="text-2xl text-black">68.4%</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <FileText className="h-5 w-5 text-orange-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Reports Generated</div>
          <div className="text-2xl text-black">234</div>
        </Card>
      </div>

      {/* Reports List */}
      <Card className="p-6 rounded-2xl shadow-md">
        <h3 className="mb-6 text-black">Recent Reports</h3>
        <div className="space-y-4">
          {reports.map((report, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-[#ffca2c]/10 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-[#934834]" />
                </div>
                <div>
                  <h4 className="text-black mb-1">{report.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">{report.description}</p>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="rounded-full text-xs">
                      {report.type}
                    </Badge>
                    <span className="text-xs text-gray-500">{report.date}</span>
                  </div>
                </div>
              </div>
              <Button
                variant={report.status === 'Ready' ? 'outline' : 'ghost'}
                className="rounded-xl"
                disabled={report.status !== 'Ready'}
              >
                {report.status === 'Ready' ? (
                  <>
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </>
                ) : (
                  'Processing...'
                )}
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
