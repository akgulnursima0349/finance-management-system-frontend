// Auth Types
export interface User {
  id: number;
  username: string;
  email: string;
  fullName: string;
  roles: string[];
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  username: string;
  email: string;
  roles: string[];
}

// Customer Types
export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  taxNumber: string;
  companyName: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  createdAt: string;
}

// Invoice Types
export interface Invoice {
  id: number;
  invoiceNumber: string;
  customerId: number;
  customerName: string;
  issueDate: string;
  dueDate: string;
  totalAmount: number;
  taxAmount: number;
  discountAmount: number;
  status: 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE' | 'CANCELLED';
  notes: string;
  items: InvoiceItem[];
}

export interface InvoiceItem {
  id: number;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  discountRate: number;
  total: number;
}

// Transaction Types
export interface Transaction {
  id: number;
  type: 'INCOME' | 'EXPENSE';
  amount: number;
  description: string;
  category: string;
  transactionDate: string;
  referenceNumber: string;
  notes: string;
}

// Dashboard Types
export interface DashboardStats {
  totalRevenue: number;
  totalExpenses: number;
  totalInvoices: number;
  netBalance: number;
}

