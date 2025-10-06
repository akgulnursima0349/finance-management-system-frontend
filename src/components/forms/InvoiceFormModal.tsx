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
  Box,
  Typography,
  Divider,
} from '@mui/material';
import { Close, Add, Delete } from '@mui/icons-material';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { mockCustomers } from '../../data/mockData';

interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
  discountRate: number;
}

interface InvoiceFormData {
  customerId: number;
  issueDate: string;
  dueDate: string;
  status: string;
  notes: string;
  items: InvoiceItem[];
}

interface InvoiceFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: InvoiceFormData) => void;
}

const itemSchema = yup.object({
  description: yup.string().required('Açıklama zorunludur'),
  quantity: yup.number().positive('Miktar pozitif olmalıdır').required('Miktar zorunludur'),
  unitPrice: yup.number().positive('Birim fiyat pozitif olmalıdır').required('Birim fiyat zorunludur'),
  taxRate: yup.number().min(0, 'KDV oranı 0 veya daha büyük olmalıdır').required('KDV oranı zorunludur'),
  discountRate: yup.number().min(0, 'İndirim oranı 0 veya daha büyük olmalıdır'),
});

const schema = yup.object({
  customerId: yup.number().required('Müşteri seçimi zorunludur'),
  issueDate: yup.string().required('Düzenlenme tarihi zorunludur'),
  dueDate: yup.string().required('Vade tarihi zorunludur'),
  status: yup.string().required('Durum zorunludur'),
  notes: yup.string(),
  items: yup.array().of(itemSchema).min(1, 'En az bir kalem eklemelisiniz'),
});

const InvoiceFormModal = ({ open, onClose, onSubmit }: InvoiceFormModalProps) => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    watch,
  } = useForm<InvoiceFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'DRAFT',
      items: [{ description: '', quantity: 1, unitPrice: 0, taxRate: 18, discountRate: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  const items = watch('items');

  const calculateItemTotal = (item: InvoiceItem) => {
    const subtotal = item.quantity * item.unitPrice;
    const discountAmount = subtotal * (item.discountRate / 100);
    const afterDiscount = subtotal - discountAmount;
    const taxAmount = afterDiscount * (item.taxRate / 100);
    return afterDiscount + taxAmount;
  };

  const calculateTotal = () => {
    return items?.reduce((sum, item) => sum + calculateItemTotal(item), 0) || 0;
  };

  const handleFormSubmit = async (data: InvoiceFormData) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onSubmit(data);
      toast.success('Fatura başarıyla oluşturuldu!');
      reset();
      onClose();
    } catch (error) {
      toast.error('Fatura oluşturulurken hata oluştu!');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        Yeni Fatura Oluştur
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
                name="customerId"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label="Müşteri"
                    error={!!errors.customerId}
                    helperText={errors.customerId?.message}
                  >
                    {mockCustomers.map((customer) => (
                      <MenuItem key={customer.id} value={customer.id}>
                        {customer.name}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label="Durum"
                    error={!!errors.status}
                    helperText={errors.status?.message}
                  >
                    <MenuItem value="DRAFT">Taslak</MenuItem>
                    <MenuItem value="SENT">Gönderildi</MenuItem>
                    <MenuItem value="PAID">Ödendi</MenuItem>
                  </TextField>
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Düzenlenme Tarihi"
                type="date"
                {...register('issueDate')}
                error={!!errors.issueDate}
                helperText={errors.issueDate?.message}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Vade Tarihi"
                type="date"
                {...register('dueDate')}
                error={!!errors.dueDate}
                helperText={errors.dueDate?.message}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notlar (Opsiyonel)"
                multiline
                rows={2}
                {...register('notes')}
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Fatura Kalemleri</Typography>
            <Button
              startIcon={<Add />}
              onClick={() =>
                append({ description: '', quantity: 1, unitPrice: 0, taxRate: 18, discountRate: 0 })
              }
            >
              Kalem Ekle
            </Button>
          </Box>

          {fields.map((field, index) => (
            <Box key={field.id} sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="subtitle2">Kalem {index + 1}</Typography>
                    {fields.length > 1 && (
                      <IconButton size="small" color="error" onClick={() => remove(index)}>
                        <Delete />
                      </IconButton>
                    )}
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Açıklama"
                    {...register(`items.${index}.description`)}
                    error={!!errors.items?.[index]?.description}
                    helperText={errors.items?.[index]?.description?.message}
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <TextField
                    fullWidth
                    label="Miktar"
                    type="number"
                    {...register(`items.${index}.quantity`)}
                    error={!!errors.items?.[index]?.quantity}
                    helperText={errors.items?.[index]?.quantity?.message}
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <TextField
                    fullWidth
                    label="Birim Fiyat (₺)"
                    type="number"
                    {...register(`items.${index}.unitPrice`)}
                    error={!!errors.items?.[index]?.unitPrice}
                    helperText={errors.items?.[index]?.unitPrice?.message}
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <TextField
                    fullWidth
                    label="KDV (%)"
                    type="number"
                    {...register(`items.${index}.taxRate`)}
                    error={!!errors.items?.[index]?.taxRate}
                    helperText={errors.items?.[index]?.taxRate?.message}
                  />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <TextField
                    fullWidth
                    label="İndirim (%)"
                    type="number"
                    {...register(`items.${index}.discountRate`)}
                    error={!!errors.items?.[index]?.discountRate}
                    helperText={errors.items?.[index]?.discountRate?.message}
                  />
                </Grid>
                {items && items[index] && (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary" align="right">
                      Tutar: {calculateItemTotal(items[index]).toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Box>
          ))}

          {errors.items?.root && (
            <Typography color="error" variant="caption">
              {errors.items.root.message}
            </Typography>
          )}

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Typography variant="h6">
              Toplam: {calculateTotal().toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
            </Typography>
          </Box>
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

export default InvoiceFormModal;

