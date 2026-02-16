import React from 'react';
import { Head } from '@inertiajs/react';
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, CreditCard, TrendingUp, MoreHorizontal, 
  Building2, Target, AlertCircle, Plus, Receipt, Bell, 
  ArrowUpRight, ArrowDownRight, Clock, User
} from "lucide-react";

// UI Components
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from "@/components/ui/select";
import { LightShimmerPremiumCard } from '@/components/credit-summary';
import type { BreadcrumbItem } from '@/types/navigation';

// --- Types & Interfaces ---
export type Transaction = {
  id: number;
  invoice_number: string;
  client_name: string;
  amount: number;
  status: 'pending' | 'paid' | 'overdue' | 'partial';
  due_date: string;
  created_at: string;
};

export type Payment = {
  id: number;
  invoice_number: string;
  client_name: string;
  amount: number;
  payment_method: string;
  payment_date: string;
  reference_number?: string;
};

export type CollectionDataPoint = {
  month: string;
  amount: number;
  target: number;
};

export type DashboardProps = {
  transactions: Transaction[];
  payments: Payment[];
  collectionData: CollectionDataPoint[];
  breadcrumbs?: BreadcrumbItem[];
};

// Default breadcrumbs for the dashboard
const defaultBreadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: '/dashboard' },
];

// --- TransactionRow Component ---
interface TransactionRowProps {
  transaction: Transaction;
}

const TransactionRow = ({ transaction }: TransactionRowProps) => {
  const statusColors = {
    pending: 'bg-amber-100 text-amber-700',
    paid: 'bg-emerald-100 text-emerald-700',
    overdue: 'bg-rose-100 text-rose-700',
    partial: 'bg-blue-100 text-blue-700',
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
    }).format(amount);
  };

  return (
    <div className="flex items-center justify-between py-3 px-2 hover:bg-slate-50 rounded-lg transition-colors">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 text-amber-600">
          <FileText className="w-4 h-4" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-900">{transaction.invoice_number}</p>
          <p className="text-xs text-slate-500">{transaction.client_name}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-slate-900">{formatCurrency(transaction.amount)}</p>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[transaction.status]}`}>
          {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
        </span>
      </div>
    </div>
  );
};

// --- PaymentRow Component ---
interface PaymentRowProps {
  payment: Payment;
}

const PaymentRow = ({ payment }: PaymentRowProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
    }).format(amount);
  };

  return (
    <div className="flex items-center justify-between py-3 px-2 hover:bg-slate-50 rounded-lg transition-colors">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-600">
          <CreditCard className="w-4 h-4" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-900">{payment.invoice_number}</p>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <User className="w-3 h-3" /> {payment.client_name}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-emerald-600">{formatCurrency(payment.amount)}</p>
        <p className="text-xs text-slate-500">{payment.payment_method}</p>
      </div>
    </div>
  );
};

// --- CollectionChart Component (Placeholder) ---
interface CollectionChartProps {
  data: CollectionDataPoint[];
}

const CollectionChart = ({ data }: CollectionChartProps) => {
  const maxAmount = Math.max(...data.map((d) => d.amount), 0);

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400">
        <p className="text-sm">No data available</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-end justify-between gap-2 h-48 px-2">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(item.amount / maxAmount) * 100}%` }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-full bg-gradient-to-t from-amber-400 to-amber-500 rounded-t-md min-h-[4px]"
            />
            <span className="text-[10px] text-slate-400 mt-2">{item.month}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-slate-100">
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Target Achievement</span>
          <span className="font-medium text-slate-900">
            {data.length > 0 
              ? Math.round((data.reduce((sum, d) => sum + d.amount, 0) / data.reduce((sum, d) => sum + d.target, 0)) * 100)
              : 0}%
          </span>
        </div>
      </div>
    </div>
  );
};

// --- Optimized DashboardSection Component ---
interface SectionProps {
  title: string;
  icon: React.ElementType;
  colorClass: string;
  isEmpty: boolean;
  emptyText: string;
  actions: { label: string; onClick?: () => void }[];
  children: React.ReactNode;
}

const DashboardSection = ({ title, icon: Icon, colorClass, isEmpty, emptyText, actions, children }: SectionProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="h-full"
  >
    <Card className="flex flex-col h-full border-slate-200/60 shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-base font-bold flex items-center gap-2">
          <div className={`p-1.5 rounded-md ${colorClass.replace('text-', 'bg-')}/10`}>
            <Icon className={`w-4 h-4 ${colorClass}`} />
          </div>
          {title}
        </CardTitle>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4 text-slate-400" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {actions.map((action, i) => (
              <DropdownMenuItem key={i} onClick={action.onClick}>
                {action.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col pt-0">
        <AnimatePresence mode="wait">
          {isEmpty ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center min-h-[240px] text-slate-400"
            >
              <Icon className="w-12 h-12 mb-3 opacity-10" />
              <p className="text-sm font-medium">{emptyText}</p>
            </motion.div>
          ) : (
            <motion.div 
              key="content"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex-1"
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  </motion.div>
);

export default function Dashboard({ 
  transactions = [], 
  payments = [], 
  collectionData = [],
  breadcrumbs = defaultBreadcrumbs
}: DashboardProps) {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Real Estate Dashboard" />
      
      <div className="p-4 md:p-4 space-y-4 max-w-[1600px] mx-auto">
        
        {/* Header Section: Quick Actions & Select */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <Button className="bg-amber-500 hover:bg-amber-600 shadow-amber-200 shadow-lg">
              <Plus className="w-4 h-4 mr-2" /> Add Invoice
            </Button>
            <Button variant="outline" className="bg-white border-slate-200">
              <Receipt className="w-4 h-4 mr-2 text-slate-500" /> Record Payment
            </Button>
            <Button variant="outline" className="bg-white border-slate-200">
              <Bell className="w-4 h-4 mr-2 text-slate-500" /> Reminders
            </Button>
          </div>
          <Select defaultValue="this-month">
            <SelectTrigger className="w-[180px] bg-white border-slate-200">
              <SelectValue placeholder="Timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="last-month">Last Month</SelectItem>
              <SelectItem value="this-year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* KPI Cards: Using your LightShimmerPremiumCard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <LightShimmerPremiumCard
            index={0}
            title="Total Receivables"
            value="₱45.2M"
            description="Active accounts only"
            trend={{ value: 4.2, isPositive: true }}
            icon={<Building2 className="text-amber-600" />}
          />
          <LightShimmerPremiumCard
            index={1}
            title="Collection Rate"
            value="94.2%"
            description="Target: 98%"
            trend={{ value: 1.5, isPositive: true }}
            icon={<Target className="text-emerald-600" />}
          />
          <LightShimmerPremiumCard
            index={2}
            title="Overdue Count"
            value="124"
            description="Critical attention needed"
            trend={{ value: 8.1, isPositive: false }}
            icon={<AlertCircle className="text-rose-600" />}
          />
        </div>

        {/* Main Dashboard Grid */}
        <div className="flex flex-col gap-6">
          
          <DashboardSection
            title="Recent Transactions"
            icon={FileText}
            colorClass="text-amber-500"
            isEmpty={transactions.length === 0}
            emptyText="No recent transactions found"
            actions={[{ label: 'View All' }, { label: 'Export' }]}
          >
            <div className="divide-y divide-slate-50">
              {transactions.slice(0, 5).map((t) => (
                <TransactionRow key={t.id} transaction={t} />
              ))}
            </div>
          </DashboardSection>

          <DashboardSection
            title="Recent Payments"
            icon={CreditCard}
            colorClass="text-emerald-500"
            isEmpty={payments.length === 0}
            emptyText="No payments recorded"
            actions={[{ label: 'Payment History' }, { label: 'Reports' }]}
          >
            <div className="divide-y divide-slate-50">
              {payments.slice(0, 5).map((p) => (
                <PaymentRow key={p.id} payment={p} />
              ))}
            </div>
          </DashboardSection>

          <DashboardSection
            title="Collections Trend"
            icon={TrendingUp}
            colorClass="text-blue-500"
            isEmpty={collectionData.length === 0}
            emptyText="Insufficient data for chart"
            actions={[{ label: 'Full Analysis' }]}
          >
            <div className="h-full min-h-[250px] pt-4">
              <CollectionChart data={collectionData} />
            </div>
          </DashboardSection>

        </div>
      </div>
    </AppLayout>
  );
}