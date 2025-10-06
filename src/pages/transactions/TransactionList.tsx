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
import { mockTransactions } from '../../data/mockData';
import { useState } from 'react';
import TransactionFormModal from '../../components/forms/TransactionFormModal';

const TransactionList = () => {
  const [searchText, setSearchText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'referenceNumber', headerName: 'Referans No', width: 150 },
    {
      field: 'type',
      headerName: 'Tür',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value === 'INCOME' ? 'Gelir' : 'Gider'}
          color={params.value === 'INCOME' ? 'success' : 'error'}
          size="small"
        />
      ),
    },
    { field: 'description', headerName: 'Açıklama', width: 250 },
    { field: 'category', headerName: 'Kategori', width: 150 },
    {
      field: 'amount',
      headerName: 'Tutar',
      width: 120,
      valueFormatter: (value) => `${value?.toLocaleString('tr-TR')} ₺`,
    },
    { field: 'transactionDate', headerName: 'Tarih', width: 120 },
  ];

  const filteredTransactions = mockTransactions.filter((transaction) =>
    transaction.description.toLowerCase().includes(searchText.toLowerCase()) ||
    transaction.category.toLowerCase().includes(searchText.toLowerCase()) ||
    transaction.referenceNumber.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleAddTransaction = (data: any) => {
    console.log('Yeni işlem:', data);
    // Backend entegrasyonunda buraya API çağrısı eklenecek
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <div>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            İşlemler
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Toplam {mockTransactions.length} işlem
          </Typography>
        </div>
        <Button variant="contained" startIcon={<Add />} onClick={() => setModalOpen(true)}>
          Yeni İşlem
        </Button>
      </Box>

      <Paper elevation={2} sx={{ p: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="İşlem ara..."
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
          rows={filteredTransactions}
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

      <TransactionFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddTransaction}
      />
    </Box>
  );
};

export default TransactionList;

