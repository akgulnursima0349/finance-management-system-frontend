# Finance Management System - Frontend

Modern, responsive ve kullanıcı dostu finans yönetim sistemi frontend uygulaması.

## 🚀 Teknolojiler

- **React 18** - Modern UI framework
- **TypeScript** - Type safety
- **Vite** - Hızlı build tool
- **Material-UI (MUI)** - UI component library
- **React Router** - Navigation
- **React Query (TanStack Query)** - Data fetching & caching
- **React Hook Form** - Form management
- **Yup** - Validation
- **Axios** - HTTP client
- **Recharts** - Charts & graphs
- **date-fns** - Date utilities
- **React Toastify** - Notifications

## 📦 Kurulum

### 1. Bağımlılıkları Yükleyin

```bash
npm install
```

### 2. Uygulamayı Çalıştırın

```bash
npm run dev
```

Uygulama http://localhost:5173 adresinde açılacaktır.

## 🎨 Özellikler

### ✅ Şu An Çalışan:
- ✅ Login/Logout (Mock authentication)
- ✅ Responsive dashboard layout
- ✅ Sidebar navigation
- ✅ Dashboard with statistics
- ✅ Customer list with search & filtering
- ✅ Customer creation form (Modal)
- ✅ Invoice list with status chips
- ✅ Invoice creation form with items (Modal)
- ✅ Transaction list with type indicators
- ✅ Transaction creation form (Modal)
- ✅ Reports page with charts & analytics
- ✅ Mock data integration

### 🔜 Backend Entegrasyonu Sonrası:
- Real-time API integration
- JWT authentication
- PDF export
- Excel export
- User management
- Role-based access control

## 🎯 Proje Yapısı

```
finance-management-frontend/
├── public/                # Static files
├── src/
│   ├── components/        # Reusable components
│   │   └── layout/        # Layout components (Header, Sidebar, Layout)
│   ├── context/           # Context API (Auth)
│   ├── data/              # Mock data
│   ├── pages/             # Page components
│   │   ├── auth/          # Login page
│   │   ├── dashboard/     # Dashboard
│   │   ├── customers/     # Customer pages
│   │   ├── invoices/      # Invoice pages
│   │   └── transactions/  # Transaction pages
│   ├── routes/            # Route configuration
│   ├── types/             # TypeScript types
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🔐 Giriş Bilgileri (Mock)

**Kullanıcı Adı:** admin  
**Şifre:** admin123

_Not: Şu an herhangi bir kullanıcı adı/şifre ile giriş yapabilirsiniz. Backend entegrasyonu sonrası gerçek authentication kullanılacak._

## 🎨 Sayfalar

### 1. Login (`/login`)
- Kullanıcı girişi
- Form validation
- Mock authentication

### 2. Dashboard (`/dashboard`)
- İstatistik kartları (Gelir, Gider, Fatura Sayısı, Net Bakiye)
- Son faturalar listesi
- Son işlemler listesi

### 3. Müşteriler (`/customers`)
- Müşteri listesi (DataGrid)
- Arama & filtreleme
- Pagination

### 4. Faturalar (`/invoices`)
- Fatura listesi
- Durum göstergeleri (PAID, SENT, OVERDUE, etc.)
- Arama & filtreleme

### 5. İşlemler (`/transactions`)
- Gelir/Gider listesi
- Kategori gösterimi
- Arama & filtreleme

## 🛠️ Geliştirme

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## 🔗 Backend Entegrasyonu

### Backend Repository
Backend projesi: [https://github.com/akgulnursima0349/finance-management-system](https://github.com/akgulnursima0349/finance-management-system)

### Adım Adım Backend Bağlantısı

#### 1. Backend'i Çalıştırın

```bash
# Backend klasörüne gidin
cd ../FinanceManagementApplication/FinanceManagementApplication

# Backend'i başlatın (dev profilinde)
mvn spring-boot:run -Dspring-boot.run.profiles=dev

# Backend http://localhost:8080 adresinde çalışacak
# Swagger UI: http://localhost:8080/swagger-ui.html
```

#### 2. Environment Dosyası Oluşturun

Frontend proje kökünde `.env` dosyası oluşturun:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

#### 3. API Service Layer Oluşturun

`src/api/axiosConfig.ts` dosyası oluşturun:

```typescript
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - JWT token ekle
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - 401 handle et
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

#### 4. API Service Dosyaları Oluşturun

**Auth Service** (`src/api/authApi.ts`):
```typescript
import api from './axiosConfig';

export const authApi = {
  login: (username: string, password: string) =>
    api.post('/auth/login', { username, password }),
  
  register: (data: any) =>
    api.post('/auth/register', data),
  
  getCurrentUser: () =>
    api.get('/auth/me'),
};
```

**Customer Service** (`src/api/customerApi.ts`):
```typescript
import api from './axiosConfig';

export const customerApi = {
  getAll: (params?: any) =>
    api.get('/customers', { params }),
  
  getById: (id: number) =>
    api.get(`/customers/${id}`),
  
  create: (data: any) =>
    api.post('/customers', data),
  
  update: (id: number, data: any) =>
    api.put(`/customers/${id}`, data),
  
  delete: (id: number) =>
    api.delete(`/customers/${id}`),
};
```

**Invoice Service** (`src/api/invoiceApi.ts`):
```typescript
import api from './axiosConfig';

export const invoiceApi = {
  getAll: (params?: any) =>
    api.get('/invoices', { params }),
  
  getById: (id: number) =>
    api.get(`/invoices/${id}`),
  
  create: (data: any) =>
    api.post('/invoices', data),
  
  update: (id: number, data: any) =>
    api.put(`/invoices/${id}`, data),
  
  delete: (id: number) =>
    api.delete(`/invoices/${id}`),
  
  downloadPdf: (id: number) =>
    api.get(`/invoices/${id}/pdf`, { responseType: 'blob' }),
};
```

**Transaction Service** (`src/api/transactionApi.ts`):
```typescript
import api from './axiosConfig';

export const transactionApi = {
  getAll: (params?: any) =>
    api.get('/transactions', { params }),
  
  getById: (id: number) =>
    api.get(`/transactions/${id}`),
  
  create: (data: any) =>
    api.post('/transactions', data),
  
  update: (id: number, data: any) =>
    api.put(`/transactions/${id}`, data),
  
  delete: (id: number) =>
    api.delete(`/transactions/${id}`),
};
```

#### 5. React Query ile Entegrasyon

**Login örneği** (`src/pages/auth/Login.tsx`):
```typescript
import { useMutation } from '@tanstack/react-query';
import { authApi } from '../../api/authApi';

const loginMutation = useMutation({
  mutationFn: ({ username, password }: any) => 
    authApi.login(username, password),
  onSuccess: (response) => {
    const { token, ...user } = response.data;
    login(token, user);
    navigate('/dashboard');
    toast.success('Giriş başarılı!');
  },
  onError: () => {
    toast.error('Kullanıcı adı veya şifre hatalı!');
  },
});

// Form submit
const handleSubmit = (data: any) => {
  loginMutation.mutate(data);
};
```

**Customer List örneği** (`src/pages/customers/CustomerList.tsx`):
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { customerApi } from '../../api/customerApi';

const queryClient = useQueryClient();

// Fetch customers
const { data, isLoading, error } = useQuery({
  queryKey: ['customers'],
  queryFn: () => customerApi.getAll(),
});

// Create customer
const createMutation = useMutation({
  mutationFn: customerApi.create,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['customers'] });
    toast.success('Müşteri oluşturuldu!');
  },
});

const handleAddCustomer = (data: any) => {
  createMutation.mutate(data);
};
```

#### 6. Mock Data'yı Kaldırın

Mock data kullanan yerleri API çağrıları ile değiştirin:

**Önce (Mock):**
```typescript
import { mockCustomers } from '../../data/mockData';
const customers = mockCustomers;
```

**Sonra (API):**
```typescript
const { data: customers } = useQuery({
  queryKey: ['customers'],
  queryFn: () => customerApi.getAll(),
});
```

### Backend API Endpoints

| Endpoint | Method | Açıklama |
|----------|--------|----------|
| `/api/auth/login` | POST | Giriş yap |
| `/api/auth/register` | POST | Kayıt ol |
| `/api/auth/me` | GET | Mevcut kullanıcı bilgisi |
| `/api/customers` | GET | Tüm müşteriler |
| `/api/customers` | POST | Yeni müşteri |
| `/api/customers/{id}` | GET | Müşteri detayı |
| `/api/customers/{id}` | PUT | Müşteri güncelle |
| `/api/customers/{id}` | DELETE | Müşteri sil |
| `/api/invoices` | GET | Tüm faturalar |
| `/api/invoices` | POST | Yeni fatura |
| `/api/invoices/{id}/pdf` | GET | Fatura PDF indir |
| `/api/transactions` | GET | Tüm işlemler |
| `/api/transactions` | POST | Yeni işlem |
| `/api/reports/dashboard` | GET | Dashboard istatistikleri |

### Test Etme

1. **Backend'in çalıştığını kontrol edin:**
```bash
curl http://localhost:8080/actuator/health
```

2. **Swagger UI'dan test edin:**
```
http://localhost:8080/swagger-ui.html
```

3. **Frontend'den test edin:**
```bash
npm run dev
# http://localhost:5173
```

### CORS Ayarları

Backend'de CORS ayarları zaten yapılandırılmış:
- Frontend URL: `http://localhost:5173`
- Tüm HTTP metodları izinli (GET, POST, PUT, DELETE)
- JWT token header'ı destekleniyor

### Troubleshooting

**Problem:** CORS hatası alıyorum
**Çözüm:** Backend'de CORS ayarlarını kontrol edin (`SecurityConfig.java`)

**Problem:** 401 Unauthorized
**Çözüm:** JWT token'ın doğru gönderildiğini kontrol edin

**Problem:** Backend'e bağlanamıyorum
**Çözüm:** Backend'in `http://localhost:8080` adresinde çalıştığından emin olun

## 📱 Responsive Design

- ✅ Desktop (>1200px) - Full layout
- ✅ Tablet (768-1200px) - Collapsible sidebar
- ✅ Mobile (<768px) - Mobile-friendly navigation

## 🎨 Tema

Projenin renk paleti:
- **Primary:** Blue (#1976d2)
- **Secondary:** Pink (#dc004e)
- **Success:** Green (#4caf50) - Gelir, Ödendi
- **Error:** Red (#f44336) - Gider, Vadesi geçmiş
- **Warning:** Orange (#ff9800) - İptal edildi
- **Info:** Blue (#2196f3) - Gönderildi

## 📄 Lisans

Bu proje özel bir projedir.

## 👨‍💻 Geliştirici

Finance Management System Frontend

---

**Not:** Bu proje şu an mock data ile çalışmaktadır. Backend hazır olduğunda API entegrasyonu yapılacaktır.

