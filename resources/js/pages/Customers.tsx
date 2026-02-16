import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Search, Plus, MoreHorizontal, Mail, Phone, MapPin, 
  Building2, CreditCard, Edit, Trash2, Eye, Filter
} from 'lucide-react';

// UI Components
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  DropdownMenuSeparator 
} from '@/components/ui/dropdown-menu';
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import type { BreadcrumbItem } from '@/types/navigation';

// --- Types & Interfaces ---
export type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  property_unit?: string;
  outstanding_balance: number;
  status: 'active' | 'inactive' | 'pending';
  created_at: string;
};

export type CustomersProps = {
  customers: Customer[];
  breadcrumbs?: BreadcrumbItem[];
};

// Default breadcrumbs
const defaultBreadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Customers', href: '/customers' },
];

// --- Mock Data ---
const mockCustomers: Customer[] = [
  {
    id: 1,
    name: 'Maria Santos',
    email: 'maria.santos@email.com',
    phone: '+63 912 345 6789',
    address: '123 Ayala Avenue, Makati City',
    property_unit: 'Unit 501, Tower A',
    outstanding_balance: 45000,
    status: 'active',
    created_at: '2024-01-15',
  },
  {
    id: 2,
    name: 'Juan dela Cruz',
    email: 'juan.delacruz@email.com',
    phone: '+63 917 890 1234',
    address: '456 Bonifacio Global City, Taguig',
    property_unit: 'Unit 1202, Tower B',
    outstanding_balance: 0,
    status: 'active',
    created_at: '2024-02-20',
  },
  {
    id: 3,
    name: 'Ana Garcia',
    email: 'ana.garcia@email.com',
    phone: '+63 918 567 8901',
    address: '789 Eastwood City, Quezon City',
    property_unit: 'Unit 805, Tower C',
    outstanding_balance: 125000,
    status: 'pending',
    created_at: '2024-03-10',
  },
  {
    id: 4,
    name: 'Roberto Mendoza',
    email: 'roberto.mendoza@email.com',
    phone: '+63 919 234 5678',
    address: '321 Megaworld Blvd, Pasay City',
    property_unit: 'Unit 2101, Tower D',
    outstanding_balance: 78000,
    status: 'active',
    created_at: '2024-04-05',
  },
  {
    id: 5,
    name: 'Carmen Reyes',
    email: 'carmen.reyes@email.com',
    phone: '+63 920 345 6789',
    address: '654 Ortigas Center, Pasig City',
    property_unit: 'Unit 1505, Tower E',
    outstanding_balance: 0,
    status: 'inactive',
    created_at: '2024-05-12',
  },
];

// --- Helper Functions ---
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const getStatusColors = (status: Customer['status']) => {
  switch (status) {
    case 'active':
      return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case 'inactive':
      return 'bg-slate-100 text-slate-600 border-slate-200';
    case 'pending':
      return 'bg-amber-100 text-amber-700 border-amber-200';
    default:
      return 'bg-slate-100 text-slate-600';
  }
};

// --- CustomerRow Component ---
interface CustomerRowProps {
  customer: Customer;
}

const CustomerRow = ({ customer }: CustomerRowProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between py-4 px-4 hover:bg-slate-50 rounded-lg transition-colors border-b border-slate-100 last:border-0"
    >
      <div className="flex items-center gap-4 flex-1">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 text-white font-semibold text-lg">
          {customer.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-slate-900 truncate">{customer.name}</p>
            <Badge variant="outline" className={`text-xs ${getStatusColors(customer.status)}`}>
              {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
            </Badge>
          </div>
          <div className="flex items-center gap-4 mt-1 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3" /> {customer.email}
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" /> {customer.phone}
            </span>
          </div>
          {customer.property_unit && (
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              <Building2 className="w-3 h-3" /> {customer.property_unit}
            </p>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-900">
            {formatCurrency(customer.outstanding_balance)}
          </p>
          <p className="text-xs text-slate-500">Outstanding</p>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4 text-slate-400" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="w-4 h-4 mr-2" /> View Details
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Edit className="w-4 h-4 mr-2" /> Edit Customer
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCard className="w-4 h-4 mr-2" /> View Invoices
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-rose-600 focus:text-rose-600">
              <Trash2 className="w-4 h-4 mr-2" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </motion.div>
  );
};

// --- Empty State Component ---
const EmptyState = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex flex-col items-center justify-center py-16 text-slate-400"
  >
    <Users className="w-16 h-16 mb-4 opacity-20" />
    <p className="text-lg font-medium text-slate-500">No customers found</p>
    <p className="text-sm text-slate-400 mt-1">Get started by adding your first customer</p>
    <Button className="mt-4 bg-amber-500 hover:bg-amber-600">
      <Plus className="w-4 h-4 mr-2" /> Add Customer
    </Button>
  </motion.div>
);

export default function Customers({ customers = mockCustomers, breadcrumbs = defaultBreadcrumbs }: CustomersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalCustomers = customers.length;
  const activeCustomers = customers.filter(c => c.status === 'active').length;
  const totalOutstanding = customers.reduce((sum, c) => sum + c.outstanding_balance, 0);

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Customers" />
      
      <div className="p-4 md:p-6 space-y-6 max-w-[1600px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
            <p className="text-sm text-slate-500 mt-1">Manage your customer database</p>
          </div>
          <Button className="bg-amber-500 hover:bg-amber-600 shadow-amber-200 shadow-lg">
            <Plus className="w-4 h-4 mr-2" /> Add Customer
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-slate-200/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Total Customers</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{totalCustomers}</p>
                </div>
                <div className="p-3 rounded-full bg-amber-100">
                  <Users className="w-5 h-5 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-slate-200/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Active Customers</p>
                  <p className="text-2xl font-bold text-emerald-600 mt-1">{activeCustomers}</p>
                </div>
                <div className="p-3 rounded-full bg-emerald-100">
                  <Building2 className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-slate-200/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Total Outstanding</p>
                  <p className="text-2xl font-bold text-rose-600 mt-1">{formatCurrency(totalOutstanding)}</p>
                </div>
                <div className="p-3 rounded-full bg-rose-100">
                  <CreditCard className="w-5 h-5 text-rose-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter Section */}
        <Card className="border-slate-200/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search by name, email, or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-slate-200"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px] border-slate-200">
                  <Filter className="w-4 h-4 mr-2 text-slate-400" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Customers List */}
        <Card className="border-slate-200/60 shadow-sm">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base font-semibold">Customer List</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <AnimatePresence mode="wait">
              {filteredCustomers.length === 0 ? (
                <EmptyState />
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="divide-y divide-slate-100"
                >
                  {filteredCustomers.map((customer) => (
                    <CustomerRow key={customer.id} customer={customer} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
