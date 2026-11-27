import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Grid,
  IconButton,
  CircularProgress
} from '@mui/material';
import { X, UserPlus, Building2, User, Mail, Phone, MapPin, FileText } from 'lucide-react';

export default function CreateCustomerModal({ open, onClose, onCreateSuccess }) {
  const [formData, setFormData] = useState({
    company: '',
    fullName: '',
    email: '',
    phone: '',
    mobile: '',
    country: '',
    city: '',
    state: '',
    address1: '',
    zip: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email.trim()) {
      setError('Customer Email is required');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await onCreateSuccess(formData);
      setFormData({
        company: '',
        fullName: '',
        email: '',
        phone: '',
        mobile: '',
        country: '',
        city: '',
        state: '',
        address1: '',
        zip: '',
        notes: ''
      });
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to create customer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={loading ? null : onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ m: 0, p: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '10px',
                backgroundColor: '#eff6ff',
                color: '#2563eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <UserPlus size={20} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem', color: '#0f172a' }}>
                Add New Customer
              </Typography>
              <Typography variant="caption" sx={{ color: '#64748b' }}>
                Create a new customer profile in QLM license repository
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose} disabled={loading} size="small">
            <X size={18} />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 3, pt: '24px !important' }}>
          {error && (
            <Box sx={{ mb: 2.5, p: 1.5, backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '6px' }}>
              <Typography variant="body2" sx={{ color: '#dc2626', fontSize: '0.825rem' }}>
                {error}
              </Typography>
            </Box>
          )}

          <Grid container spacing={2}>
            {/* Email (Required) */}
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                size="small"
                label="Email Address"
                name="email"
                type="email"
                placeholder="e.g. contact@client.com"
                value={formData.email}
                onChange={handleChange}
                required
                autoFocus
              />
            </Grid>

            {/* Company Name */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Company / Organization"
                name="company"
                placeholder="e.g. Acme Engineering Corp"
                value={formData.company}
                onChange={handleChange}
              />
            </Grid>

            {/* Contact Full Name */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Contact Full Name"
                name="fullName"
                placeholder="e.g. John Doe"
                value={formData.fullName}
                onChange={handleChange}
              />
            </Grid>

            {/* Phone & Mobile */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Phone"
                name="phone"
                placeholder="e.g. +1 555-0199"
                value={formData.phone}
                onChange={handleChange}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Mobile"
                name="mobile"
                placeholder="e.g. +1 555-0188"
                value={formData.mobile}
                onChange={handleChange}
              />
            </Grid>

            {/* Country & City */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Country"
                name="country"
                placeholder="e.g. United States, Germany, India"
                value={formData.country}
                onChange={handleChange}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="City"
                name="city"
                placeholder="e.g. New York, Berlin, Mumbai"
                value={formData.city}
                onChange={handleChange}
              />
            </Grid>

            {/* State & Address */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="State / Province"
                name="state"
                placeholder="e.g. California, Bavaria"
                value={formData.state}
                onChange={handleChange}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Zip / Postal Code"
                name="zip"
                placeholder="e.g. 90210"
                value={formData.zip}
                onChange={handleChange}
              />
            </Grid>

            {/* Street Address */}
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                size="small"
                label="Street Address"
                name="address1"
                placeholder="e.g. 100 Innovation Way, Suite 400"
                value={formData.address1}
                onChange={handleChange}
              />
            </Grid>

            {/* Notes */}
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                size="small"
                label="Notes / Comments"
                name="notes"
                placeholder="Additional notes about customer account, billing, or department..."
                multiline
                rows={2}
                value={formData.notes}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 2.5, px: 3, borderTop: '1px solid #f1f5f9', gap: 1 }}>
          <Button onClick={onClose} disabled={loading} variant="outlined" color="inherit">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <UserPlus size={16} />}
            sx={{
              fontWeight: 600,
              px: 2.5,
              background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)'
            }}
          >
            {loading ? 'Creating Customer...' : 'Add Customer'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
