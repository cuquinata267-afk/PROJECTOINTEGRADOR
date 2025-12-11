import React, { useEffect, useState } from 'react';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField 
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import axiosClient from '../../api/axiosClient';

const AdminTallas = () => {
  const [tallas, setTallas] = useState([]);
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [etiqueta, setEtiqueta] = useState('');

  useEffect(() => {
    cargarTallas();
  }, []);

  const cargarTallas = async () => {
    const res = await axiosClient.get('/tallas');
    setTallas(res.data);
  };

  const handleOpen = (item = null) => {
    setEditItem(item);
    setEtiqueta(item ? item.etiqueta : '');
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditItem(null);
    setEtiqueta('');
  };

  const handleSave = async () => {
    try {
      if (editItem) {
        // Editar
        await axiosClient.put(`/tallas/${editItem.id}`, { etiqueta });
      } else {
        // Crear
        await axiosClient.post('/tallas', { etiqueta });
      }
      cargarTallas();
      handleClose();
    } catch (error) {
      alert('Error al guardar. Revisa que no esté duplicada.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Borrar talla?')) {
      await axiosClient.delete(`/tallas/${id}`);
      cargarTallas();
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" color="primary.main" fontWeight="bold">Gestión de Tallas</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>Nueva Talla</Button>
      </Box>

      <TableContainer component={Paper} sx={{ maxWidth: 600 }}>
        <Table>
          <TableHead sx={{ bgcolor: 'primary.main' }}>
            <TableRow>
              <TableCell sx={{ color: 'white' }}>ID</TableCell>
              <TableCell sx={{ color: 'white' }}>Etiqueta</TableCell>
              <TableCell sx={{ color: 'white', align: 'right' }}>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tallas.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>{row.etiqueta}</TableCell>
                <TableCell align="right">
                  <IconButton color="primary" onClick={() => handleOpen(row)}><Edit /></IconButton>
                  <IconButton color="error" onClick={() => handleDelete(row.id)}><Delete /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Modal de Formulario */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editItem ? 'Editar Talla' : 'Nueva Talla'}</DialogTitle>
        <DialogContent sx={{ minWidth: 300 }}>
          <TextField
            autoFocus margin="dense" label="Etiqueta (Ej: XL)" fullWidth
            value={etiqueta} onChange={(e) => setEtiqueta(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained">Guardar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminTallas;