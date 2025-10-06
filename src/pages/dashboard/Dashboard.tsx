import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Receipt,
  AccountBalance,
} from '@mui/icons-material';
import { mockDashboardStats, mockInvoices, mockTransactions } from '../../data/mockData';

const StatCard = ({
  title,
  value,
  icon,
  color,
  suffix = '',
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  suffix?: string;
}) => (
  <Card elevation={2}>
    <CardContent>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography color="text.secondary" gutterBottom variant="body2">
            {title}
          </Typography>
          <Typography variant="h4" fontWeight="bold">
            {value.toLocaleString('tr-TR')}
            {suffix}
          </Typography>
        </Box>
        <Box
          sx={{
            bgcolor: `${color}.light`,
            p: 1.5,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const stats = mockDashboardStats;

  // Son faturalar
  const recentInvoices = mockInvoices.slice(0, 5);

  // Son işlemler
  const recentTransactions = mockTransactions.slice(0, 5);

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Finans yönetim sisteminize hoş geldiniz
      </Typography>

      {/* İstatistik Kartları */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Toplam Gelir"
            value={stats.totalRevenue}
            icon={<TrendingUp sx={{ color: 'success.main', fontSize: 32 }} />}
            color="success"
            suffix=" ₺"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Toplam Gider"
            value={stats.totalExpenses}
            icon={<TrendingDown sx={{ color: 'error.main', fontSize: 32 }} />}
            color="error"
            suffix=" ₺"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Fatura Sayısı"
            value={stats.totalInvoices}
            icon={<Receipt sx={{ color: 'primary.main', fontSize: 32 }} />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Net Bakiye"
            value={stats.netBalance}
            icon={<AccountBalance sx={{ color: 'info.main', fontSize: 32 }} />}
            color="info"
            suffix=" ₺"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Son Faturalar */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Son Faturalar
            </Typography>
            <Box sx={{ mt: 2 }}>
              {recentInvoices.map((invoice) => (
                <Box
                  key={invoice.id}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    py: 1.5,
                    borderBottom: '1px solid #eee',
                  }}
                >
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      {invoice.invoiceNumber}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {invoice.customerName}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="body2" fontWeight="medium">
                      {invoice.totalAmount.toLocaleString('tr-TR')} ₺
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color:
                          invoice.status === 'PAID'
                            ? 'success.main'
                            : invoice.status === 'OVERDUE'
                            ? 'error.main'
                            : 'warning.main',
                      }}
                    >
                      {invoice.status}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Son İşlemler */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Son İşlemler
            </Typography>
            <Box sx={{ mt: 2 }}>
              {recentTransactions.map((transaction) => (
                <Box
                  key={transaction.id}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    py: 1.5,
                    borderBottom: '1px solid #eee',
                  }}
                >
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      {transaction.description}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {transaction.category} • {transaction.transactionDate}
                    </Typography>
                  </Box>
                  <Typography
                    variant="body2"
                    fontWeight="bold"
                    sx={{
                      color: transaction.type === 'INCOME' ? 'success.main' : 'error.main',
                    }}
                  >
                    {transaction.type === 'INCOME' ? '+' : '-'}
                    {transaction.amount.toLocaleString('tr-TR')} ₺
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;

