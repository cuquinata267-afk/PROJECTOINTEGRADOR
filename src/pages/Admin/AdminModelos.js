import React, { useEffect, useState } from 'react';
import { 
  Box, Typography, Button, Table, TableBody, 
  TableCell, TableContainer, TableHead, TableRow, 
  Paper, IconButton, Dialog, DialogTitle, 
  DialogContent, DialogActions, Chip, TextField, 
  InputAdornment, TablePagination, Skeleton 
} from '@mui/material';
import { 
  Add as AddIcon, Edit as EditIcon, 
  Delete as DeleteIcon, Visibility, Search 
} from '@mui/icons-material';
import axiosClient from '../../api/axiosClient';
import { useNavigate } from 'react-router-dom';

const AdminModelos = () => {
  const navigate = useNavigate();
  const [modelos, setModelos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verModelo, setVerModelo] = useState(null); // Estado para el modal

  // --- ESTADOS DE TABLA PRO ---
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    getModelos();
  }, []);

  const getModelos = async () => {
    setLoading(true);
    try {
      const response = await axiosClient.get('/modelos');
      setModelos(response.data);
    } catch (error) {
      console.error("Error cargando modelos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás segura de eliminar este modelo?')) {
        try { 
            await axiosClient.delete(`/modelos/${id}`); 
            getModelos(); 
        } 
        catch (error) { alert('Error al eliminar'); }
    }
  };

  // --- LÓGICA DE FILTRADO Y PAGINACIÓN ---
  const handleSearchChange = (event) => {
    setFilter(event.target.value);
    setPage(0);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // 1. Filtrar por nombre
  const filteredModelos = modelos.filter(m => 
    m.nombre.toLowerCase().includes(filter.toLowerCase())
  );

  // 2. Paginar resultados
  const paginatedModelos = filteredModelos.slice(
    page * rowsPerPage, 
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" color="primary.main" fontWeight="bold">Mis Modelos</Typography>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
            {/* BUSCADOR */}
            <TextField
                size="small"
                placeholder="Buscar modelo..."
                value={filter}
                onChange={handleSearchChange}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Search color="action" />
                        </InputAdornment>
                    ),
                }}
                sx={{ bgcolor: 'white', borderRadius: 1 }}
            />
            <Button 
                variant="contained" 
                startIcon={<AddIcon />} 
                onClick={() => navigate('/admin/modelos/nuevo')}
            >
              Nuevo Modelo
            </Button>
        </Box>
      </Box>

      <Paper sx={{ width: '100%', mb: 2, borderRadius: 2, overflow: 'hidden', boxShadow: 3 }}>
        <TableContainer>
            <Table>
              <TableHead sx={{ backgroundColor: 'primary.main' }}>
                <TableRow>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Imagen</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Nombre</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Precio</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Disponibilidad</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                   // SKELETONS DE CARGA
                   [...Array(5)].map((_, i) => (
                       <TableRow key={i}>
                           <TableCell><Skeleton variant="rectangular" width={50} height={50} /></TableCell>
                           <TableCell><Skeleton variant="text" /></TableCell>
                           <TableCell><Skeleton variant="text" width={60} /></TableCell>
                           <TableCell><Skeleton variant="text" /></TableCell>
                           <TableCell><Skeleton variant="circular" width={40} height={40} /></TableCell>
                       </TableRow>
                   ))
                ) : filteredModelos.length === 0 ? (
                   <TableRow><TableCell colSpan={5} align="center" sx={{ py: 3 }}>No se encontraron modelos.</TableCell></TableRow>
                ) : (
                  paginatedModelos.map((modelo) => (
                    <TableRow key={modelo.id} hover>
                      <TableCell>
                        <Box component="img" src={`http://127.0.0.1:8000/storage/${modelo.imagen_url}`} 
                            alt={modelo.nombre} sx={{ width: 50, height: 50, objectFit: 'contain', borderRadius: 1, bgcolor: '#f5f5f5' }} loading="lazy" />
                      </TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>{modelo.nombre}</TableCell>
                      <TableCell>{modelo.precio_base} Bs</TableCell>
                      <TableCell>
                          <Typography variant="caption" display="block">
                              {modelo.tallas?.length || 0} Tallas
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                              {modelo.materiales?.length || 0} Materiales
                          </Typography>
                      </TableCell>
                      <TableCell>
                        <IconButton color="info" onClick={() => setVerModelo(modelo)} title="Ver"><Visibility /></IconButton>
                        <IconButton color="primary" onClick={() => navigate(`/admin/modelos/editar/${modelo.id}`)} title="Editar"><EditIcon /></IconButton>
                        <IconButton color="error" onClick={() => handleDelete(modelo.id)} title="Borrar"><DeleteIcon /></IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
        </TableContainer>

        {/* PAGINADOR */}
        <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredModelos.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Filas:"
        />
      </Paper>

      {/* MODAL DE DETALLES */}
      <Dialog open={!!verModelo} onClose={() => setVerModelo(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>
            {verModelo?.nombre}
        </DialogTitle>
        <DialogContent dividers>
            <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                <Box component="img" src={verModelo ? `http://127.0.0.1:8000/storage/${verModelo.imagen_url}` : ''} 
                    sx={{ width: 250, height: 250, objectFit: 'contain', bgcolor: '#f5f5f5', borderRadius: 2 }} />
                
                <Typography variant="body1" align="center">{verModelo?.descripcion || 'Sin descripción'}</Typography>
                
                <Typography variant="h4" color="primary" fontWeight="bold">{verModelo?.precio_base} Bs</Typography>
                
                <Box width="100%">
                    <Typography variant="subtitle2" color="text.secondary" mt={1}>Tallas:</Typography>
                    <Box display="flex" gap={1} flexWrap="wrap">
                        {verModelo?.tallas?.length > 0 ? verModelo.tallas.map(t => <Chip key={t.id} label={t.etiqueta} size="small" />) : <Typography variant="caption">No asignadas</Typography>}
                    </Box>
                    
                    <Typography variant="subtitle2" color="text.secondary" mt={2}>Materiales:</Typography>
                    <Box display="flex" gap={1} flexWrap="wrap">
                        {verModelo?.materiales?.length > 0 ? verModelo.materiales.map(m => <Chip key={m.id} label={m.nombre} size="small" variant="outlined" />) : <Typography variant="caption">No asignados</Typography>}
                    </Box>
                </Box>
            </Box>
        </DialogContent>
        <DialogActions>
            <Button onClick={() => setVerModelo(null)}>Cerrar</Button>
            <Button variant="contained" onClick={() => navigate(`/admin/modelos/editar/${verModelo.id}`)}>Editar Ahora</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminModelos;