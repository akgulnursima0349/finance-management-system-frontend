import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  IconButton,
  MenuItem,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';

interface TransactionFormData {
  type: 'INCOME' | 'EXPENSE';
  amount: number;
  description: string;
  category: string;
  transactionDate: string;
  referenceNumber: string;
  notes: string;
}

interface TransactionFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: TransactionFormData) => void;
}

const schema = yup.object({
  type: yup.string().required('İşlem türü zorunludur'),
  amount: yup.number().positive('Tutar pozitif olmalıdır').required('Tutar zorunludur'),
  description: yup.string().required('Açıklama zorunludur'),
  category: yup.string().required('Kategori zorunludur'),
  transactionDate: yup.string().required('Tarih zorunludur'),
  referenceNumber: yup.string().required('Referans numarası zorunludur'),
  notes: yup.string(),
});

const categories = [
  'Hizmet Geliri',
  'Danışmanlık Geliri',
  'Ürün Satışı',
  'Kira',
  'Yazılım',
  'Personel',
  'Ofis Giderleri',
  'Diğer',
];

const TransactionFormModal = ({ open, onClose, onSubmit }: TransactionFormModalProps) => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    watch,
  } = useForm<TransactionFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      type: 'INCOME',
      transactionDate: new Date().toISOString().split('T')[0],
    },
  });

  const transactionType = watch('type');

  const handleFormSubmit = async (data: TransactionFormData) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onSubmit(data);
      toast.success('İşlem başarıyla oluşturuldu!');
      reset();
      onClose();
    } catch (error) {
      toast.error('İşlem oluşturulurken hata oluştu!');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        Yeni İşlem Ekle
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
          }}
        >
          <Close />
        </IconButton>
      </DialogTitle>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label="İşlem Türü"
                    error={!!errors.type}
                    helperText={errors.type?.message}
                  >
                    <MenuItem value="INCOME">Gelir</MenuItem>
                    <MenuItem value="EXPENSE">Gider</MenuItem>
                  </TextField>
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Tutar (₺)"
                type="number"
                {...register('amount')}
                error={!!errors.amount}
                helperText={errors.amount?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label="Kategori"
                    error={!!errors.category}
                    helperText={errors.category?.message}
                  >
                    {categories.map((cat) => (
                      <MenuItem key={cat} value={cat}>
                        {cat}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Tarih"
                type="date"
                {...register('transactionDate')}
                error={!!errors.transactionDate}
                helperText={errors.transactionDate?.message}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Açıklama"
                {...register('description')}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Referans Numarası"
                {...register('referenceNumber')}
                error={!!errors.referenceNumber}
                helperText={errors.referenceNumber?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notlar (Opsiyonel)"
                multiline
                rows={3}
                {...register('notes')}
                error={!!errors.notes}
                helperText={errors.notes?.message}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose} disabled={loading}>
            İptal
          </Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Kaydediliyor...' : 'Kaydet'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default TransactionFormModal;

