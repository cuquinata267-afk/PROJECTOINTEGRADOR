import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box, Grid, Typography, Button, Paper, FormControl,
  InputLabel, Select, MenuItem, TextField, Alert, Snackbar, Stack,
  Breadcrumbs, Link, Chip, Divider, CircularProgress
} from '@mui/material';
import { ShoppingCart, NavigateNext } from '@mui/icons-material';
import { ChromePicker } from 'react-color';
import axiosClient from '../../api/axiosClient';
import { useAuth } from '../../context/AuthProvider';
import GarmentColorizer from '../../components/Common/GarmentColorizer';

const DetalleProducto = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [modelo, setModelo] = useState(null);
  const [loading, setLoading] = useState(true);

  // Estados de Personalización
  const [color, setColor] = useState('#ffffff');
  const [talla, setTalla] = useState('');
  const [material, setMaterial] = useState('');
  const [cantidad, setCantidad] = useState(1);

  const [feedback, setFeedback] = useState({ open: false, msg: '', severity: 'success' });

  useEffect(() => {
    axiosClient.get(`/modelos/${id}`)
      .then(res => { setModelo(res.data); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await axiosClient.post('/carrito', {
        modelo_id: modelo.id,
        talla_id: talla,
        material_id: material,
        cantidad: parseInt(cantidad),
        color_hex: color
      });
      setFeedback({ open: true, msg: '¡Añadido al carrito!', severity: 'success' });
    } catch (error) {
      setFeedback({ open: true, msg: 'Error al añadir. Intenta de nuevo.', severity: 'error' });
    }
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  if (!modelo) return <Typography sx={{ mt: 5, textAlign: 'center' }}>Producto no encontrado</Typography>;

  // Calcular precio
  const matObj = modelo.materiales.find(m => m.id === material);
  const precioFinal = (parseFloat(modelo.precio_base) + (matObj ? parseFloat(matObj.sobrecosto) : 0)).toFixed(2);

  return (
    <Box>
      <Box mb={4}>
        <Breadcrumbs separator={<NavigateNext fontSize="small" />}>
          <Link component={RouterLink} to="/" color="inherit" underline="hover">Inicio</Link>
          <Link component={RouterLink} to="/catalogo" color="inherit" underline="hover">Colección</Link>
          <Typography color="text.primary" fontWeight="bold">{modelo.nombre}</Typography>
        </Breadcrumbs>
      </Box>

      <Grid container spacing={6}>
        {/* VISUALIZADOR */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper elevation={0} sx={{ height: 500, display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 4, overflow: 'hidden', bgcolor: '#f0f0f0', position: 'relative' }}>
            {/* Nuevo Componente Inteligente */}
            <GarmentColorizer
              imageUrl={`http://127.0.0.1:8000/storage/${modelo.imagen_url}`}
              color={color}
              width={500}
              height={500}
            />
            <Chip label="Vista Previa" sx={{ position: 'absolute', top: 20, right: 20, bgcolor: 'white', fontWeight: 'bold' }} />
          </Paper>
        </Grid>

        {/* CONTROLES */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant="overline" color="secondary" letterSpacing={1} fontWeight="bold">PERSONALIZABLE</Typography>
          <Typography variant="h3" fontWeight="900" color="primary.main" gutterBottom sx={{ lineHeight: 1 }}>{modelo.nombre}</Typography>
          <Typography variant="h4" color="text.primary" fontWeight="500" sx={{ mb: 3 }}>{precioFinal} Bs</Typography>
          <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>{modelo.descripcion}</Typography>
          <Divider sx={{ mb: 4 }} />

          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>1. Define tu Color</Typography>
          <Box sx={{ mb: 4 }}><ChromePicker color={color} onChange={(c) => setColor(c.hex)} disableAlpha={true} /></Box>

          <Stack spacing={3} mb={4}>
            <Typography variant="subtitle1" fontWeight="bold">2. Especificaciones</Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Talla</InputLabel>
                  <Select value={talla} label="Talla" onChange={(e) => setTalla(e.target.value)}>
                    {modelo.tallas.map(t => <MenuItem key={t.id} value={t.id}>{t.etiqueta}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <TextField fullWidth label="Cantidad" type="number" value={cantidad} onChange={(e) => setCantidad(e.target.value)} InputProps={{ inputProps: { min: 1 } }} />
              </Grid>
            </Grid>
            <FormControl fullWidth>
              <InputLabel>Material</InputLabel>
              <Select value={material} label="Material" onChange={(e) => setMaterial(e.target.value)}>
                {modelo.materiales.map(m => (
                  <MenuItem key={m.id} value={m.id}>{m.nombre} (+{m.sobrecosto} Bs)</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          <Button variant="contained" size="large" fullWidth startIcon={<ShoppingCart />} disabled={!talla || !material} onClick={handleAddToCart} sx={{ py: 2, fontSize: '1.1rem', borderRadius: 50 }}>
            {user ? 'Añadir al Carrito' : 'Inicia Sesión para Comprar'}
          </Button>
        </Grid>
      </Grid>

      <Snackbar open={feedback.open} autoHideDuration={4000} onClose={() => setFeedback({ ...feedback, open: false })}>
        <Alert severity={feedback.severity} variant="filled" sx={{ width: '100%' }}>{feedback.msg}</Alert>
      </Snackbar>
    </Box>
  );
};

export default DetalleProducto;