import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Search, Filter, Download, DollarSign, CreditCard, TrendingUp, CheckCircle, Clock, XCircle } from 'lucide-react';

export function AdminPayments() {
  const transactions = [
    {
      id: 'TXN001234',
      user: 'Sarah Mitchell',
      event: 'Global Tech Exhibition',
      amount: '$299',
      method: 'Credit Card',
      status: 'Completed',
      date: 'Nov 8, 2025',
    },
    {
      id: 'TXN001235',
      user: 'Michael Chen',
      event: 'Trade Show Summit',
      amount: '$199',
      method: 'PayPal',
      status: 'Completed',
      date: 'Nov 7, 2025',
    },
    {
      id: 'TXN001236',
      user: 'Emily Rodriguez',
      event: 'Marketing Expo',
      amount: '$349',
      method: 'Credit Card',
      status: 'Pending',
      date: 'Nov 7, 2025',
    },
    {
      id: 'TXN001237',
      user: 'David Park',
      event: 'Healthcare Summit',
      amount: '$249',
      method: 'Bank Transfer',
      status: 'Failed',
      date: 'Nov 6, 2025',
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return CheckCircle;
      case 'Pending':
        return Clock;
      case 'Failed':
        return XCircle;
      default:
        return Clock;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="mb-1 text-black">Payment Management</h1>
          <p className="text-gray-500">Track and manage all transactions</p>
        </div>
        <Button variant="outline" className="rounded-xl">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-green-100 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
          <div className="text-2xl text-black">$452,300</div>
          <div className="text-sm text-green-600 mt-1">+12.5% from last month</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <CreditCard className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Transactions</div>
          <div className="text-2xl text-black">1,234</div>
          <div className="text-sm text-blue-600 mt-1">+8.2% from last month</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-purple-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Avg. Transaction</div>
          <div className="text-2xl text-black">$366</div>
          <div className="text-sm text-purple-600 mt-1">+5.1% from last month</div>
        </Card>
        <Card className="p-4 rounded-2xl shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 mb-1">Pending</div>
          <div className="text-2xl text-black">$12,450</div>
          <div className="text-sm text-gray-600 mt-1">24 transactions</div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 rounded-2xl shadow-md">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input placeholder="Search transactions..." className="pl-10 rounded-xl" />
          </div>
          <Button variant="outline" className="rounded-xl">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>
      </Card>

      {/* Transactions Table */}
      <Card className="rounded-2xl shadow-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Event</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Payment Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((txn) => {
              const StatusIcon = getStatusIcon(txn.status);
              return (
                <TableRow key={txn.id}>
                  <TableCell className="text-black font-mono text-sm">{txn.id}</TableCell>
                  <TableCell className="text-black">{txn.user}</TableCell>
                  <TableCell className="text-gray-600">{txn.event}</TableCell>
                  <TableCell className="text-black">{txn.amount}</TableCell>
                  <TableCell className="text-gray-600">{txn.method}</TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={`rounded-full ${
                        txn.status === 'Completed'
                          ? 'bg-green-100 text-green-700'
                          : txn.status === 'Pending'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {txn.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-600">{txn.date}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" className="rounded-xl">
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
