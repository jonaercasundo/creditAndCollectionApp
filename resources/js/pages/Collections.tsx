import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wallet, Search, Plus, MoreHorizontal, Mail, Phone, 
  Building2, CreditCard, Edit, Trash2, Eye, Filter, 
  Calendar, DollarSign, CheckCircle, Clock, AlertCircle,
  User, TrendingUp, Banknote, PiggyBank, X
} from 'lucide-react';

// UI Components
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  DropdownMenuSeparator 
} from '@/components/ui/dropdown-menu';
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { BreadcrumbItem } from '@/types/navigation';

// --- Types & Interfaces ---
export type Collection = {
  id: number;
  collection_number: string;
  customer_name: string;
  customer_email: string;
  property_unit?: string;
  invoice_number: string;
  collection_date: string;
  amount_collected: number;
  amount_expected: number;
  payment_method: 'cash' | 'check' | 'bank_transfer' | 'gcash' | 'credit_card';
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  collected_by: string;
  created_at: string;
};

export type CollectionsProps = {
  collections: Collection[];
  breadcrumbs?: BreadcrumbItem[];
};

// Default breadcrumbs
const defaultBreadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Collections', href: '/collections' },
];

// --- Mock Data ---
const mockCollections: Collection[] = [
  {
    id: 1,
    collection_number: 'COL-2024-001',
    customer_name: 'Maria Santos',
    customer_email: 'maria.santos@email.com',
    property_unit: 'Unit 501, Tower A',
    invoice_number: 'INV-2024-001',
    collection_date: '2024-01-20',
    amount_collected: 45000,
    amount_expected: 45000,
    payment_method: 'bank_transfer',
    status: 'completed',
    collected_by: 'John Smith',
    created_at: '2024-01-20',
  },
  {
    id: 2,
    collection_number: 'COL-2024-002',
    customer_name: 'Juan dela Cruz',
    customer_email: 'juan.delacruz@email.com',
    property_unit: 'Unit 1202, Tower B',
    invoice_number: 'INV-2024-002',
    collection_date: '2024-02-15',
    amount_collected: 35000,
    amount_expected: 35000,
    payment_method: 'gcash',
    status: 'completed',
    collected_by: 'Jane Doe',
    created_at: '2024-02-15',
  },
  {
    id: 3,
    collection_number: 'COL-2024-003',
    customer_name: 'Ana Garcia',
    customer_email: 'ana.garcia@email.com',
    property_unit: 'Unit 805, Tower C',
    invoice_number: 'INV-2024-003',
    collection_date: '2024-02-18',
    amount_collected: 50000,
    amount_expected: 125000,
    payment_method: 'check',
    status: 'completed',
    collected_by: 'John Smith',
    created_at: '2024-02-18',
  },
  {
    id: 4,
    collection_number: 'COL-2024-004',
    customer_name: 'Roberto Mendoza',
    customer_email: 'roberto.mendoza@email.com',
    property_unit: 'Unit 2101, Tower D',
    invoice_number: 'INV-2024-004',
    collection_date: '2024-02-25',
    amount_collected: 0,
    amount_expected: 78000,
    payment_method: 'cash',
    status: 'pending',
    collected_by: 'Jane Doe',
    created_at: '2024-02-25',
  },
  {
    id: 5,
    collection_number: 'COL-2024-005',
    customer_name: 'Carmen Reyes',
    customer_email: 'carmen.reyes@email.com',
    property_unit: 'Unit 1505, Tower E',
    invoice_number: 'INV-2024-005',
    collection_date: '2024-03-01',
    amount_collected: 52000,
    amount_expected: 52000,
    payment_method: 'credit_card',
    status: 'completed',
    collected_by: 'John Smith',
    created_at: '2024-03-01',
  },
  {
    id: 6,
    collection_number: 'COL-2024-006',
    customer_name: 'Pedro Sanchez',
    customer_email: 'pedro.sanchez@email.com',
    property_unit: 'Unit 301, Tower A',
    invoice_number: 'INV-2024-006',
    collection_date: '2024-03-05',
    amount_collected: 0,
    amount_expected: 25000,
    payment_method: 'cash',
    status: 'failed',
    collected_by: 'Jane Doe',
    created_at: '2024-03-05',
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

const getStatusColors = (status: Collection['status']) => {
  switch (status) {
    case 'completed':
      return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case 'pending':
      return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'failed':
      return 'bg-rose-100 text-rose-700 border-rose-200';
    case 'refunded':
      return 'bg-purple-100 text-purple-700 border-purple-200';
    default:
      return 'bg-slate-100 text-slate-600';
  }
};

const getStatusIcon = (status: Collection['status']) => {
  switch (status) {
    case 'completed':
      return <CheckCircle className="w-4 h-4" />;
    case 'pending':
      return <Clock className="w-4 h-4" />;
    case 'failed':
      return <AlertCircle className="w-4 h-4" />;
    case 'refunded':
      return <PiggyBank className="w-4 h-4" />;
    default:
      return <Wallet className="w-4 h-4" />;
  }
};

const getPaymentMethodIcon = (method: Collection['payment_method']) => {
  switch (method) {
    case 'cash':
      return <Banknote className="w-4 h-4" />;
    case 'check':
      return <CreditCard className="w-4 h-4" />;
    case 'bank_transfer':
      return <Building2 className="w-4 h-4" />;
    case 'gcash':
      return <DollarSign className="w-4 h-4" />;
    case 'credit_card':
      return <CreditCard className="w-4 h-4" />;
    default:
      return <Wallet className="w-4 h-4" />;
  }
};

const getPaymentMethodLabel = (method: Collection['payment_method']) => {
  switch (method) {
    case 'cash':
      return 'Cash';
    case 'check':
      return 'Check';
    case 'bank_transfer':
      return 'Bank Transfer';
    case 'gcash':
      return 'GCash';
    case 'credit_card':
      return 'Credit Card';
    default:
      return method;
  }
};

// --- CollectionRow Component ---
interface CollectionRowProps {
  collection: Collection;
}

const CollectionRow = ({ collection }: CollectionRowProps) => {
  const remainingAmount = collection.amount_expected - collection.amount_collected;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between py-4 px-4 hover:bg-slate-50 rounded-lg transition-colors border-b border-slate-100 last:border-0"
    >
      <div className="flex items-center gap-4 flex-1">
        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-500 text-white">
          <Wallet className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-slate-900">{collection.collection_number}</p>
            <Badge variant="outline" className={`text-xs ${getStatusColors(collection.status)}`}>
              {getStatusIcon(collection.status)}
              <span className="ml-1">{collection.status.charAt(0).toUpperCase() + collection.status.slice(1)}</span>
            </Badge>
          </div>
          <div className="flex items-center gap-4 mt-1 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" /> {collection.customer_name}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" /> {formatDate(collection.collection_date)}
            </span>
            <span className="flex items-center gap-1">
              {getPaymentMethodIcon(collection.payment_method)} {getPaymentMethodLabel(collection.payment_method)}
            </span>
          </div>
          {collection.property_unit && (
            <p className="text-xs text-slate-500 mt-1">
              {collection.invoice_number} • {collection.property_unit}
            </p>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-900">
            {formatCurrency(collection.amount_collected)}
          </p>
          {collection.status === 'completed' ? (
            <p className="text-xs text-emerald-600">
              of {formatCurrency(collection.amount_expected)}
            </p>
          ) : collection.status === 'pending' ? (
            <p className="text-xs text-amber-600">
              Expected: {formatCurrency(remainingAmount)}
            </p>
          ) : (
            <p className="text-xs text-slate-500">
              Expected: {formatCurrency(collection.amount_expected)}
            </p>
          )}
        </div>

        <div className="text-right min-w-[100px]">
          <p className="text-xs text-slate-500">Collected by</p>
          <p className="text-sm text-slate-700">{collection.collected_by}</p>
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
              <Edit className="w-4 h-4 mr-2" /> Edit Collection
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Mail className="w-4 h-4 mr-2" /> Send Receipt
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
    <Wallet className="w-16 h-16 mb-4 opacity-20" />
    <p className="text-lg font-medium text-slate-500">No collections found</p>
    <p className="text-sm text-slate-400 mt-1">Get started by recording your first collection</p>
    <Button className="mt-4 bg-amber-500 hover:bg-amber-600">
      <Plus className="w-4 h-4 mr-2" /> Record Collection
    </Button>
  </motion.div>
);

export default function Collections({ collections = mockCollections, breadcrumbs = defaultBreadcrumbs }: CollectionsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const filteredCollections = collections.filter(collection => {
    const matchesSearch = 
      collection.collection_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      collection.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      collection.invoice_number.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || collection.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalCollections = collections.length;
  const completedCollections = collections.filter(c => c.status === 'completed').length;
  const pendingCollections = collections.filter(c => c.status === 'pending').length;
  const failedCollections = collections.filter(c => c.status === 'failed').length;
  const totalCollected = collections.reduce((sum, c) => sum + c.amount_collected, 0);
  const totalExpected = collections.reduce((sum, c) => sum + c.amount_expected, 0);

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Collections" />
      
      <div className="p-4 md:p-6 space-y-6 max-w-[1600px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Collections</h1>
            <p className="text-sm text-slate-500 mt-1">Track and manage payment collections</p>
          </div>
          <Button onClick={() => setIsRecordModalOpen(true)} className="bg-amber-500 hover:bg-amber-600 shadow-amber-200 shadow-lg">
            <Plus className="w-4 h-4 mr-2" /> Record Collection
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="border-slate-200/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Total Collections</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{totalCollections}</p>
                </div>
                <div className="p-3 rounded-full bg-emerald-100">
                  <Wallet className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-slate-200/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Completed</p>
                  <p className="text-2xl font-bold text-emerald-600 mt-1">{completedCollections}</p>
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
                  <p className="text-2xl font-bold text-amber-600 mt-1">{pendingCollections}</p>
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
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Failed</p>
                  <p className="text-2xl font-bold text-rose-600 mt-1">{failedCollections}</p>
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
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Total Collected</p>
                  <p className="text-2xl font-bold text-emerald-600 mt-1">{formatCurrency(totalCollected)}</p>
                </div>
                <div className="p-3 rounded-full bg-emerald-100">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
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
                  placeholder="Search by collection number, customer, or invoice..."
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
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Collections List */}
        <Card className="border-slate-200/60 shadow-sm">
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base font-semibold">Collection List</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <AnimatePresence mode="wait">
              {filteredCollections.length === 0 ? (
                <EmptyState />
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="divide-y divide-slate-100"
                >
                  {filteredCollections.map((collection) => (
                    <CollectionRow key={collection.id} collection={collection} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
      <Dialog open={isRecordModalOpen} onOpenChange={setIsRecordModalOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Record Collection</DialogTitle>
            <DialogDescription>
              Enter collection details below.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">

            <div>
              <Label>Customer Name</Label>
              <Input placeholder="Enter customer name" />
            </div>

            <div>
              <Label>Customer Email</Label>
              <Input type="email" placeholder="Enter email" />
            </div>

            <div>
              <Label>Property Unit</Label>
              <Input placeholder="Unit / Property" />
            </div>

            <div>
              <Label>Invoice Number</Label>
              <Input placeholder="Invoice #" />
            </div>

            <div>
              <Label>Collection Date</Label>
              <Input type="date" />
            </div>

            <div>
              <Label>Amount Collected</Label>
              <Input type="number" />
            </div>

            <div>
              <Label>Amount Expected</Label>
              <Input type="number" />
            </div>

            <div>
              <Label>Collected By</Label>
              <Input placeholder="Staff name" />
            </div>

          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsRecordModalOpen(false)}>
              Cancel
            </Button>
            <Button>
              Save Collection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
    
  );
}
