import {
  Box,
  Typography,
  Paper,
  Button,
  Chip,
  TextField,
  InputAdornment,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, Search } from '@mui/icons-material';
import { mockInvoices } from '../../data/mockData';
import { useState } from 'react';
import InvoiceFormModal from '../../components/forms/InvoiceFormModal';

const InvoiceList = () => {
  const [searchText, setSearchText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PAID':
        return 'success';
      case 'SENT':
        return 'info';
      case 'DRAFT':
        return 'default';
      case 'OVERDUE':
        return 'error';
      case 'CANCELLED':
        return 'warning';
      default:
        return 'default';
    }
  };

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'invoiceNumber', headerName: 'Fatura No', width: 150 },
    { field: 'customerName', headerName: 'Müşteri', width: 200 },
    { field: 'issueDate', headerName: 'Düzenlenme Tarihi', width: 150 },
    { field: 'dueDate', headerName: 'Vade Tarihi', width: 150 },
    {
      field: 'totalAmount',
      headerName: 'Tutar',
      width: 120,
      valueFormatter: (value) => `${value?.toLocaleString('tr-TR')} ₺`,
    },
    {
      field: 'status',
      headerName: 'Durum',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getStatusColor(params.value as string)}
          size="small"
        />
      ),
    },
  ];

  const filteredInvoices = mockInvoices.filter((invoice) =>
    invoice.invoiceNumber.toLowerCase().includes(searchText.toLowerCase()) ||
    invoice.customerName.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleAddInvoice = (data: any) => {
    console.log('Yeni fatura:', data);
    // Backend entegrasyonunda buraya API çağrısı eklenecek
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <div>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Faturalar
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Toplam {mockInvoices.length} fatura
          </Typography>
        </div>
        <Button variant="contained" startIcon={<Add />} onClick={() => setModalOpen(true)}>
          Yeni Fatura
        </Button>
      </Box>

      <Paper elevation={2} sx={{ p: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Fatura ara..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          sx={{ mb: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />

        <DataGrid
          rows={filteredInvoices}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 25]}
          disableRowSelectionOnClick
          autoHeight
        />
      </Paper>

      <InvoiceFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddInvoice}
      />
    </Box>
  );
};

export default InvoiceList;

