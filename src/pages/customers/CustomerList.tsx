import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
  InputAdornment,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Add, Search } from '@mui/icons-material';
import { mockCustomers } from '../../data/mockData';
import { useState } from 'react';
import CustomerFormModal from '../../components/forms/CustomerFormModal';

const CustomerList = () => {
  const [searchText, setSearchText] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Müşteri Adı', width: 200 },
    { field: 'email', headerName: 'E-posta', width: 200 },
    { field: 'phone', headerName: 'Telefon', width: 150 },
    { field: 'taxNumber', headerName: 'Vergi No', width: 130 },
    { field: 'city', headerName: 'Şehir', width: 120 },
    { field: 'createdAt', headerName: 'Oluşturma Tarihi', width: 150 },
  ];

  const filteredCustomers = mockCustomers.filter((customer) =>
    customer.name.toLowerCase().includes(searchText.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchText.toLowerCase()) ||
    customer.taxNumber.includes(searchText)
  );

  const handleAddCustomer = (data: any) => {
    console.log('Yeni müşteri:', data);
    // Backend entegrasyonunda buraya API çağrısı eklenecek
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <div>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Müşteriler
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Toplam {mockCustomers.length} müşteri
          </Typography>
        </div>
        <Button variant="contained" startIcon={<Add />} onClick={() => setModalOpen(true)}>
          Yeni Müşteri
        </Button>
      </Box>

      <Paper elevation={2} sx={{ p: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Müşteri ara..."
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
          rows={filteredCustomers}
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

      <CustomerFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddCustomer}
      />
    </Box>
  );
};

export default CustomerList;

