import React, { useEffect, useState } from 'react';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, 
  Grid, TablePagination, InputAdornment, Skeleton, Chip 
} from '@mui/material';
import { Add, Edit, Delete, Search } from '@mui/icons-material';
import axiosClient from '../../api/axiosClient';

const AdminMateriales = () => {
  const [materiales, setMateriales] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // --- PAGINACIÓN Y FILTRO ---
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // --- FORMULARIO ---
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ nombre: '', stock_actual: '', sobrecosto: '' });

  useEffect(() => { cargarMateriales(); }, []);

  const cargarMateriales = async () => {
    setLoading(true);
    try {
        const res = await axiosClient.get('/materials');
        setMateriales(res.data);
    } catch (error) { console.error(error); }
    finally { setLoading(false); }
  };

  // --- LÓGICA DE TABLA ---
  const handleSearchChange = (e) => {
      setFilter(e.target.value);
      setPage(0);
  };
  
  const filteredMateriales = materiales.filter(m => 
      m.nombre.toLowerCase().includes(filter.toLowerCase())
  );

  const paginatedMateriales = filteredMateriales.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
  );

  // --- LÓGICA CRUD ---
  const handleOpen = (item = null) => {
    setEditItem(item);
    setForm(item ? { 
        nombre: item.nombre, 
        stock_actual: item.stock_actual, 
        sobrecosto: item.sobrecosto 
    } : { nombre: '', stock_actual: '', sobrecosto: '' });
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSave = async () => {
    try {
      const payload = {
          nombre: form.nombre,
          stock_actual: parseInt(form.stock_actual),
          sobrecosto: parseFloat(form.sobrecosto)
      };
      if (editItem) await axiosClient.put(`/materials/${editItem.id}`, payload);
      else await axiosClient.post('/materials', payload);
      
      cargarMateriales();
      handleClose();
    } catch (error) { alert('Error al guardar material.'); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Borrar material?')) {
      await axiosClient.delete(`/materials/${id}`);
      cargarMateriales();
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" color="primary.main" fontWeight="bold">Inventario</Typography>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
                size="small"
                placeholder="Buscar material..."
                value={filter}
                onChange={handleSearchChange}
                InputProps={{
                    startAdornment: (<InputAdornment position="start"><Search color="action" /></InputAdornment>),
                }}
                sx={{ bgcolor: 'white', borderRadius: 1 }}
            />
            <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>Nuevo</Button>
        </Box>
      </Box>

      <Paper sx={{ width: '100%', mb: 2, borderRadius: 2, overflow: 'hidden', boxShadow: 3 }}>
        <TableContainer>
            <Table>
            <TableHead sx={{ bgcolor: 'primary.main' }}>
                <TableRow>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Nombre</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Stock</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Costo Extra</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold', align: 'right' }}>Acciones</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {loading ? (
                    [...Array(5)].map((_, i) => (
                        <TableRow key={i}>
                            <TableCell><Skeleton variant="text" /></TableCell>
                            <TableCell><Skeleton variant="text" width={50} /></TableCell>
                            <TableCell><Skeleton variant="text" width={50} /></TableCell>
                            <TableCell align="right"><Skeleton variant="circular" width={40} height={40} sx={{ display:'inline-block' }} /></TableCell>
                        </TableRow>
                    ))
                ) : paginatedMateriales.length === 0 ? (
                    <TableRow><TableCell colSpan={4} align="center" sx={{ py: 3 }}>No hay materiales.</TableCell></TableRow>
                ) : (
                    paginatedMateriales.map((row) => (
                    <TableRow key={row.id} hover>
                        <TableCell sx={{ fontWeight: 'bold' }}>{row.nombre}</TableCell>
                        <TableCell>
                            {row.stock_actual < 50 ? (
                                <Chip label={`${row.stock_actual} un.`} color="error" size="small" sx={{ fontWeight: 'bold' }} />
                            ) : (
                                <Chip label={`${row.stock_actual} un.`} color="success" variant="outlined" size="small" />
                            )}
                        </TableCell>
                        <TableCell>+ {row.sobrecosto} Bs</TableCell>
                        <TableCell align="right">
                        <IconButton color="primary" onClick={() => handleOpen(row)}><Edit /></IconButton>
                        <IconButton color="error" onClick={() => handleDelete(row.id)}><Delete /></IconButton>
                        </TableCell>
                    </TableRow>
                    ))
                )}
            </TableBody>
            </Table>
        </TableContainer>
        <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredMateriales.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
            labelRowsPerPage="Filas:"
        />
      </Paper>

      {/* Modal Formulario */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editItem ? 'Editar Material' : 'Nuevo Material'}</DialogTitle>
        <DialogContent>
            <Box sx={{ mt: 1 }}>
                <TextField label="Nombre" fullWidth margin="normal" value={form.nombre} onChange={(e) => setForm({...form, nombre: e.target.value})} />
                <Grid container spacing={2}>
                    <Grid size={{ xs: 6 }}>
                        <TextField label="Stock" type="number" fullWidth margin="normal" value={form.stock_actual} onChange={(e) => setForm({...form, stock_actual: e.target.value})} />
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                        <TextField label="Sobrecosto" type="number" fullWidth margin="normal" value={form.sobrecosto} onChange={(e) => setForm({...form, sobrecosto: e.target.value})} />
                    </Grid>
                </Grid>
            </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained">Guardar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminMateriales;