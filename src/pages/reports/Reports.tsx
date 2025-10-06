import {
  Box,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  Button,
  MenuItem,
  TextField,
} from '@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { Download, PictureAsPdf } from '@mui/icons-material';
import { useState } from 'react';
import { toast } from 'react-toastify';

const Reports = () => {
  const [reportType, setReportType] = useState('monthly');
  const [period, setPeriod] = useState('2025-01');

  // Mock data for charts
  const categoryData = [
    { name: 'Hizmet Geliri', value: 118000, color: '#4caf50' },
    { name: 'Danışmanlık', value: 59000, color: '#2196f3' },
    { name: 'Kira Gideri', value: 15000, color: '#ff9800' },
    { name: 'Yazılım', value: 8000, color: '#f44336' },
    { name: 'Personel', value: 12000, color: '#9c27b0' },
  ];

  const monthlyData = [
    { month: 'Ocak', gelir: 177000, gider: 35000 },
    { month: 'Şubat', gelir: 150000, gider: 42000 },
    { month: 'Mart', gelir: 195000, gider: 38000 },
    { month: 'Nisan', gelir: 220000, gider: 45000 },
  ];

  const trendData = [
    { period: '1.Hafta', kar: 35000 },
    { period: '2.Hafta', kar: 42000 },
    { period: '3.Hafta', kar: 38000 },
    { period: '4.Hafta', kar: 47000 },
  ];

  const handleExport = (type: 'pdf' | 'excel') => {
    toast.info(`${type.toUpperCase()} formatında rapor hazırlanıyor...`);
    // Backend entegrasyonunda buraya export API çağrısı eklenecek
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <div>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Raporlar
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Finans raporları ve analizler
          </Typography>
        </div>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            onClick={() => handleExport('excel')}
          >
            Excel
          </Button>
          <Button
            variant="contained"
            startIcon={<PictureAsPdf />}
            onClick={() => handleExport('pdf')}
          >
            PDF
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              fullWidth
              label="Rapor Türü"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <MenuItem value="daily">Günlük</MenuItem>
              <MenuItem value="weekly">Haftalık</MenuItem>
              <MenuItem value="monthly">Aylık</MenuItem>
              <MenuItem value="yearly">Yıllık</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Dönem"
              type="month"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Toplam Gelir
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="success.main">
                177,000 ₺
              </Typography>
              <Typography variant="caption" color="success.main">
                ↑ 12% geçen aya göre
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Toplam Gider
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="error.main">
                35,000 ₺
              </Typography>
              <Typography variant="caption" color="error.main">
                ↓ 5% geçen aya göre
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Net Kar
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="primary.main">
                142,000 ₺
              </Typography>
              <Typography variant="caption" color="success.main">
                ↑ 18% geçen aya göre
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Kar Marjı
              </Typography>
              <Typography variant="h4" fontWeight="bold" color="info.main">
                80.2%
              </Typography>
              <Typography variant="caption" color="success.main">
                ↑ 3% geçen aya göre
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        {/* Category Breakdown - Pie Chart */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Kategori Dağılımı
            </Typography>
            <ResponsiveContainer width="100%" height="90%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => `${value.toLocaleString('tr-TR')} ₺`} />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Monthly Income/Expense - Bar Chart */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Aylık Gelir/Gider
            </Typography>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: any) => `${value.toLocaleString('tr-TR')} ₺`} />
                <Legend />
                <Bar dataKey="gelir" fill="#4caf50" name="Gelir" />
                <Bar dataKey="gider" fill="#f44336" name="Gider" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Profit Trend - Line Chart */}
        <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 2, height: 400 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Kar Trendi
            </Typography>
            <ResponsiveContainer width="100%" height="90%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip formatter={(value: any) => `${value.toLocaleString('tr-TR')} ₺`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="kar"
                  stroke="#2196f3"
                  strokeWidth={2}
                  name="Net Kar"
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Reports;

