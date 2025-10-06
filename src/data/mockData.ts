import { Customer, Invoice, Transaction, DashboardStats } from '../types';

// Mock Customers
export const mockCustomers: Customer[] = [
  {
    id: 1,
    name: 'ABC Teknoloji A.Ş.',
    email: 'info@abctek.com',
    phone: '+90 212 555 1234',
    taxNumber: '1234567890',
    companyName: 'ABC Teknoloji A.Ş.',
    address: 'Maslak Mahallesi, Teknoloji Cad. No:1',
    city: 'İstanbul',
    country: 'Türkiye',
    postalCode: '34398',
    createdAt: '2024-01-15',
  },
  {
    id: 2,
    name: 'XYZ Yazılım Ltd. Şti.',
    email: 'iletisim@xyzyazilim.com',
    phone: '+90 216 444 5678',
    taxNumber: '9876543210',
    companyName: 'XYZ Yazılım Ltd. Şti.',
    address: 'Kadıköy, İş Merkezi Sok. No:5',
    city: 'İstanbul',
    country: 'Türkiye',
    postalCode: '34710',
    createdAt: '2024-02-20',
  },
  {
    id: 3,
    name: 'DEF Danışmanlık',
    email: 'info@defdanismanlik.com',
    phone: '+90 312 333 9876',
    taxNumber: '5555555555',
    companyName: 'DEF Danışmanlık Hizmetleri',
    address: 'Çankaya, İş Kuleleri A Blok',
    city: 'Ankara',
    country: 'Türkiye',
    postalCode: '06550',
    createdAt: '2024-03-10',
  },
];

// Mock Invoices
export const mockInvoices: Invoice[] = [
  {
    id: 1,
    invoiceNumber: 'INV-2025-00001',
    customerId: 1,
    customerName: 'ABC Teknoloji A.Ş.',
    issueDate: '2025-01-05',
    dueDate: '2025-02-05',
    totalAmount: 118000,
    taxAmount: 18000,
    discountAmount: 0,
    status: 'PAID',
    notes: 'Web geliştirme projesi tamamlandı',
    items: [
      {
        id: 1,
        description: 'Web Geliştirme Hizmeti',
        quantity: 100,
        unitPrice: 1000,
        taxRate: 18,
        discountRate: 0,
        total: 118000,
      },
    ],
  },
  {
    id: 2,
    invoiceNumber: 'INV-2025-00002',
    customerId: 2,
    customerName: 'XYZ Yazılım Ltd. Şti.',
    issueDate: '2025-01-15',
    dueDate: '2025-02-15',
    totalAmount: 59000,
    taxAmount: 9000,
    discountAmount: 5000,
    status: 'SENT',
    notes: 'Danışmanlık hizmeti',
    items: [
      {
        id: 2,
        description: 'Yazılım Danışmanlığı',
        quantity: 50,
        unitPrice: 1000,
        taxRate: 18,
        discountRate: 10,
        total: 59000,
      },
    ],
  },
  {
    id: 3,
    invoiceNumber: 'INV-2025-00003',
    customerId: 3,
    customerName: 'DEF Danışmanlık',
    issueDate: '2024-12-20',
    dueDate: '2025-01-20',
    totalAmount: 35400,
    taxAmount: 5400,
    discountAmount: 0,
    status: 'OVERDUE',
    notes: 'Sistem bakım hizmeti',
    items: [
      {
        id: 3,
        description: 'Sistem Bakımı',
        quantity: 30,
        unitPrice: 1000,
        taxRate: 18,
        discountRate: 0,
        total: 35400,
      },
    ],
  },
];

// Mock Transactions
export const mockTransactions: Transaction[] = [
  {
    id: 1,
    type: 'INCOME',
    amount: 118000,
    description: 'Web geliştirme projesi ödemesi',
    category: 'Hizmet Geliri',
    transactionDate: '2025-01-06',
    referenceNumber: 'TRX-2025-001',
    notes: 'ABC Teknoloji A.Ş. - INV-2025-00001',
  },
  {
    id: 2,
    type: 'EXPENSE',
    amount: 15000,
    description: 'Ofis kirası',
    category: 'Kira',
    transactionDate: '2025-01-01',
    referenceNumber: 'TRX-2025-002',
    notes: 'Ocak ayı ofis kirası',
  },
  {
    id: 3,
    type: 'EXPENSE',
    amount: 8000,
    description: 'Yazılım lisansları',
    category: 'Yazılım',
    transactionDate: '2025-01-10',
    referenceNumber: 'TRX-2025-003',
    notes: 'Yıllık lisans yenilemeleri',
  },
  {
    id: 4,
    type: 'INCOME',
    amount: 59000,
    description: 'Danışmanlık hizmeti ödemesi',
    category: 'Danışmanlık Geliri',
    transactionDate: '2025-01-16',
    referenceNumber: 'TRX-2025-004',
    notes: 'XYZ Yazılım Ltd. Şti. - Peşin ödeme',
  },
  {
    id: 5,
    type: 'EXPENSE',
    amount: 12000,
    description: 'Çalışan maaşları',
    category: 'Personel',
    transactionDate: '2025-01-25',
    referenceNumber: 'TRX-2025-005',
    notes: 'Ocak ayı maaş ödemeleri',
  },
];

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalRevenue: 177000,
  totalExpenses: 35000,
  totalInvoices: 3,
  netBalance: 142000,
};

// Mock User
export const mockUser = {
  id: 1,
  username: 'admin',
  email: 'admin@finance.com',
  fullName: 'Sistem Yöneticisi',
  roles: ['ROLE_ADMIN'],
};

