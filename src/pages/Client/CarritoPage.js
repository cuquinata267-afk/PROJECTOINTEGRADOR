import React, { useEffect, useState } from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Button, Grid, Card, CardContent, CircularProgress } from '@mui/material';
import { Delete, ArrowForward, ShoppingBag } from '@mui/icons-material';
import axiosClient from '../../api/axiosClient';
import { useNavigate } from 'react-router-dom';

const CarritoPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => { cargarCarrito(); }, []);

  const cargarCarrito = async () => {
    try {
      const res = await axiosClient.get('/carrito');
      setItems(res.data);
      setLoading(false);
    } catch (error) { console.error(error); setLoading(false); }
  };

  const handleRemove = async (id) => {
    if (window.confirm('¿Quitar del carrito?')) {
      await axiosClient.delete(`/carrito/${id}`);
      cargarCarrito();
    }
  };

  const calcularTotal = () => {
    return items.reduce((total, item) => {
      const precioUnitario = parseFloat(item.modelo.precio_base) + parseFloat(item.material.sobrecosto);
      return total + (precioUnitario * item.cantidad);
    }, 0);
  };

  const handleCheckout = async () => {
    try {
        await axiosClient.post('/checkout');
        alert('¡Pedido realizado con éxito!');
        navigate('/pedidos');
    } catch (error) { alert('Error al procesar.'); }
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  if (items.length === 0) return <Box textAlign="center" mt={10}><ShoppingBag sx={{ fontSize: 80, color: 'grey.300' }} /><Typography variant="h5" color="text.secondary">Carrito vacío</Typography><Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate('/catalogo')}>Ir a comprar</Button></Box>;

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" color="primary.main" mb={4}>Tu Carrito</Typography>
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 8 }}>
            <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                <Table>
                    <TableHead sx={{ bgcolor: 'primary.main' }}>
                        <TableRow><TableCell sx={{ color: 'white' }}>Producto</TableCell><TableCell sx={{ color: 'white' }}>Detalles</TableCell><TableCell sx={{ color: 'white' }}>Cant.</TableCell><TableCell sx={{ color: 'white' }}>Subtotal</TableCell><TableCell /></TableRow>
                    </TableHead>
                    <TableBody>
                        {items.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>
                                    <Box display="flex" alignItems="center" gap={2}>
                                        <Box component="img" src={`http://127.0.0.1:8000/storage/${item.modelo.imagen_url}`} sx={{ width: 60, height: 60, objectFit: 'contain', bgcolor: '#f5f5f5', borderRadius: 1 }} />
                                        <Typography fontWeight="bold">{item.modelo.nombre}</Typography>
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2">Talla: {item.talla.etiqueta}</Typography>
                                    <Typography variant="body2">Mat: {item.material.nombre}</Typography>
                                    <Box display="flex" alignItems="center" gap={1} mt={0.5}>Color: <Box sx={{ width: 16, height: 16, bgcolor: item.color_hex, border: '1px solid #ccc', borderRadius: '50%' }} /></Box>
                                </TableCell>
                                <TableCell>{item.cantidad}</TableCell>
                                <TableCell fontWeight="bold">{((parseFloat(item.modelo.precio_base) + parseFloat(item.material.sobrecosto)) * item.cantidad).toFixed(2)} Bs</TableCell>
                                <TableCell><IconButton color="error" onClick={() => handleRemove(item.id)}><Delete /></IconButton></TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ borderRadius: 2, bgcolor: '#f9f9f9' }}>
                <CardContent>
                    <Typography variant="h6" gutterBottom fontWeight="bold">Resumen</Typography>
                    <Box display="flex" justifyContent="space-between" mb={3} sx={{ pt: 2, borderTop: '1px solid #ddd' }}>
                        <Typography variant="h5" fontWeight="bold">Total</Typography>
                        <Typography variant="h5" fontWeight="bold" color="primary.main">{calcularTotal().toFixed(2)} Bs</Typography>
                    </Box>
                    <Button variant="contained" fullWidth size="large" endIcon={<ArrowForward />} onClick={handleCheckout} sx={{ py: 1.5 }}>Confirmar Compra</Button>
                </CardContent>
            </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CarritoPage;