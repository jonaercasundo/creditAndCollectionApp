import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Search, Plus, MoreHorizontal, Mail, Phone, 
  Building2, CreditCard, Edit, Trash2, Eye, Filter, 
  Calendar, DollarSign, CheckCircle, Clock, AlertCircle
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
export type Invoice = {
  id: number;
  invoice_number: string;
  customer_name: string;
  customer_email: string;
  property_unit?: string;
  issue_date: string;
  due_date: string;
  amount: number;
  paid_amount: number;
  status: 'paid' | 'pending' | 'overdue' | 'partial';
  created_at: string;
};

export type InvoicesProps = {
  invoices: Invoice[];
  breadcrumbs?: BreadcrumbItem[];
};

// Default breadcrumbs
const defaultBreadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Invoices', href: '/invoices' },
];

// --- Mock Data ---
const mockInvoices: Invoice[] = [
  {
    id: 1,
    invoice_number: 'INV-2024-001',
    customer_name: 'Maria Santos',
    customer_email: 'maria.santos@email.com',
    property_unit: 'Unit 501, Tower A',
    issue_date: '2024-01-15',
    due_date: '2024-02-15',
    amount: 45000,
    paid_amount: 45000,
    status: 'paid',
    created_at: '2024-01-15',
  },
  {
    id: 2,
    invoice_number: 'INV-2024-002',
    customer_name: 'Juan dela Cruz',
    customer_email: 'juan.delacruz@email.com',
    property_unit: 'Unit 1202, Tower B',
    issue_date: '2024-02-01',
    due_date: '2024-03-01',
    amount: 35000,
    paid_amount: 0,
    status: 'pending',
    created_at: '2024-02-01',
  },
  {
    id: 3,
    invoice_number: 'INV-2024-003',
    customer_name: 'Ana Garcia',
    customer_email: 'ana.garcia@email.com',
    property_unit: 'Unit 805, Tower C',
    issue_date: '2024-02-10',
    due_date: '2024-03-10',
    amount: 125000,
    paid_amount: 50000,
    status: 'partial',
    created_at: '2024-02-10',
  },
  {
    id: 4,
    invoice_number: 'INV-2024-004',
    customer_name: 'Roberto Mendoza',
    customer_email: 'roberto.mendoza@email.com',
    property_unit: 'Unit 2101, Tower D',
    issue_date: '2024-01-20',
    due_date: '2024-02-20',
    amount: 78000,
    paid_amount: 0,
    status: 'overdue',
    created_at: '2024-01-20',
  },
  {
    id: 5,
    invoice_number: 'INV-2024-005',
    customer_name: 'Carmen Reyes',
    customer_email: 'carmen.reyes@email.com',
    property_unit: 'Unit 1505, Tower E',
    issue_date: '2024-03-01',
    due_date: '2024-04-01',
    amount: 52000,
    paid_amount: 0,
    status: 'pending',
    created_at: '2024-03-01',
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

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const getStatusColors = (status: Invoice['status']) => {
  switch (status) {
    case 'paid':
      return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case 'pending':
      return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'overdue':
      return 'bg-rose-100 text-rose-700 border-rose-200';
    case 'partial':
      return 'bg-blue-100 text-blue-700 border-blue-200';
    default:
      return 'bg-slate-100 text-slate-600';
  }
};

const getStatusIcon = (status: Invoice['status']) => {
  switch (status) {
    case 'paid':
      return <CheckCircle className="w-4 h-4" />;
    case 'pending':
      return <Clock className="w-4 h-4" />;
    case 'overdue':
      return <AlertCircle className="w-4 h-4" />;
    case 'partial':
      return <CreditCard className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
};

// --- InvoiceRow Component ---
interface InvoiceRowProps {
  invoice: Invoice;
}

const InvoiceRow = ({ invoice }: InvoiceRowProps) => {
  const remainingAmount = invoice.amount - invoice.paid_amount;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between py-4 px-4 hover:bg-slate-50 rounded-lg transition-colors border-b border-slate-100 last:border-0"
    >
      <div className="flex items-center gap-4 flex-1">
        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-blue-500 text-white">
          <FileText className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-slate-900">{invoice.invoice_number}</p>
            <Badge variant="outline" className={`text-xs ${getStatusColors(invoice.status)}`}>
              {getStatusIcon(invoice.status)}
              <span className="ml-1">{invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}</span>
            </Badge>
          </div>
          <div className="flex items-center gap-4 mt-1 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Building2 className="w-3 h-3" /> {invoice.customer_name}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" /> {formatDate(invoice.due_date)}
            </span>
          </div>
          {invoice.property_unit && (
            <p className="text-xs text-slate-500 mt-1">{invoice.property_unit}</p>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-900">
            {formatCurrency(invoice.amount)}
          </p>
          {invoice.status === 'partial' ? (
            <p className="text-xs text-blue-600">
              {formatCurrency(invoice.paid_amount)} paid of {formatCurrency(invoice.amount)}
            </p>
          ) : (
            <p className="text-xs text-slate-500">
              Due: {formatCurrency(remainingAmount)}
            </p>
          )}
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
              <Edit className="w-4 h-4 mr-2" /> Edit Invoice
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Mail className="w-4 h-4 mr-2" /> Send Reminder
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
    <FileText className="w-16 h-16 mb-4 opacity-20" />
    <p className="text-lg font-medium text-slate-500">No invoices found</p>
    <p className="text-sm text-slate-400 mt-1">Get started by creating your first invoice</p>
    <Button className="mt-4 bg-amber-500 hover:bg-amber-600">
      <Plus className="w-4 h-4 mr-2" /> Create Invoice
    </Button>
  </motion.div>
);

export default function Invoices({ invoices = mockInvoices, breadcrumbs = defaultBreadcrumbs }: InvoicesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoice_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.customer_email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalInvoices = invoices.length;
  const paidInvoices = invoices.filter(i => i.status === 'paid').length;
  const pendingInvoices = invoices.filter(i => i.status === 'pending').length;
  const overdueInvoices = invoices.filter(i => i.status === 'overdue').length;
  const totalAmount = invoices.reduce((sum, i) => sum + i.amount, 0);
  const totalPaid = invoices.reduce((sum, i) => sum + i.paid_amount, 0);
  const totalOutstanding = totalAmount - totalPaid;

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Invoices" />
      
      <div className="p-4 md:p-6 space-y-6 max-w-[1600px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Invoices</h1>
            <p className="text-sm text-slate-500 mt-1">Manage and track your invoices</p>
          </div>
          <Button className="bg-amber-500 hover:bg-amber-600 shadow-amber-200 shadow-lg">
            <Plus className="w-4 h-4 mr-2" /> Create Invoice
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="border-slate-200/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Total Invoices</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{totalInvoices}</p>
                </div>
                <div className="p-3 rounded-full bg-blue-100">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-slate-200/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Paid</p>
                  <p className="text-2xl font-bold text-emerald-600 mt-1">{paidInvoices}</p>
                </div>
                <div className="p-3 rounded-full bg-emerald-100">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Pending</p>
                  <p className="text-2xl font-bold text-amber-600 mt-1">{pendingInvoices}</p>
                </div>
                <div className="p-3 rounded-full bg-amber-100">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Overdue</p>
                  <p className="text-2xl font-bold text-rose-600 mt-1">{overdueInvoices}</p>
                </div>
                <div className="p-3 rounded-full bg-rose-100">
                  <AlertCircle className="w-5 h-5 text-rose-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-slate-200/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Outstanding</p>
                  <p className="text-2xl font-bold text-blue-600 mt-1">{formatCurrency(totalOutstanding)}</p>
                </div>
                <div className="p-3 rounded-full bg-blue-100">
                  <DollarSign className="w-5 h-5 text-blue-600" />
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
                  placeholder="Search by invoice number or customer..."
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
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="partial">Partial</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Invoices List */}
        <Card className="border-slate-200/60 shadow-sm">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base font-semibold">Invoice List</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <AnimatePresence mode="wait">
              {filteredInvoices.length === 0 ? (
                <EmptyState />
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="divide-y divide-slate-100"
                >
                  {filteredInvoices.map((invoice) => (
                    <InvoiceRow key={invoice.id} invoice={invoice} />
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
