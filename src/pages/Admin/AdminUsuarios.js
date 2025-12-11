import React, { useEffect, useState } from 'react';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  Select, MenuItem, FormControl, InputLabel, Chip, TablePagination, InputAdornment 
} from '@mui/material';
import { Add, Delete, Edit, Visibility, Search } from '@mui/icons-material';
import axiosClient from '../../api/axiosClient';

const AdminUsuarios = () => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState(''); // Estado para el buscador
  const [page, setPage] = useState(0);      // Página actual
  const [rowsPerPage, setRowsPerPage] = useState(5); // Filas por página

  // ... (Estados de modal y form igual que antes) ...
  const [open, setOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [viewUser, setViewUser] = useState(null);
  const [form, setForm] = useState({ nombre: '', email: '', password: '', rol: 'cliente', telefono: '', direccion: '' });

  useEffect(() => { cargarUsers(); }, []);

  const cargarUsers = async () => {
    try {
        const res = await axiosClient.get('/admin/users');
        setUsers(res.data);
    } catch (error) { console.error(error); }
  };

  // ... (Funciones handleSave, handleDelete, handleOpen IGUAL que antes) ...
  const handleOpen = (user = null) => {
      setEditUser(user);
      if (user) {
          setForm({ 
              nombre: user.nombre, email: user.email, password: '', 
              rol: user.rol, telefono: user.telefono || '', direccion: user.direccion || ''
          });
      } else {
          setForm({ nombre: '', email: '', password: '', rol: 'cliente', telefono: '', direccion: '' });
      }
      setOpen(true);
  };

  const handleSave = async () => {
    try {
      if (editUser) await axiosClient.put(`/admin/users/${editUser.id}`, form);
      else await axiosClient.post('/admin/users', form);
      setOpen(false);
      cargarUsers();
    } catch (error) { alert('Error al guardar.'); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar usuario?')) {
      await axiosClient.delete(`/admin/users/${id}`);
      cargarUsers();
    }
  };

  // --- LÓGICA DE FILTRADO Y PAGINACIÓN ---
  const handleSearchChange = (event) => {
    setFilter(event.target.value);
    setPage(0); // Volver a la primera página al buscar
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // 1. Filtrar
  const filteredUsers = users.filter(user => 
    user.nombre.toLowerCase().includes(filter.toLowerCase()) ||
    user.email.toLowerCase().includes(filter.toLowerCase())
  );

  // 2. Paginar
  const paginatedUsers = filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" color="primary.main" fontWeight="bold">Usuarios</Typography>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
            {/* BARRA DE BÚSQUEDA */}
            <TextField
                size="small"
                placeholder="Buscar usuario..."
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
            <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen(null)}>Nuevo</Button>
        </Box>
      </Box>

      <Paper sx={{ width: '100%', mb: 2, borderRadius: 2, overflow: 'hidden' }}>
        <TableContainer>
            <Table>
            <TableHead sx={{ bgcolor: 'primary.main' }}>
                <TableRow>
                <TableCell sx={{ color: 'white' }}>ID</TableCell>
                <TableCell sx={{ color: 'white' }}>Nombre</TableCell>
                <TableCell sx={{ color: 'white' }}>Email</TableCell>
                <TableCell sx={{ color: 'white' }}>Rol</TableCell>
                <TableCell sx={{ color: 'white' }}>Acciones</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {paginatedUsers.length > 0 ? (
                    paginatedUsers.map((row) => (
                    <TableRow key={row.id} hover>
                        <TableCell>{row.id}</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>{row.nombre}</TableCell>
                        <TableCell>{row.email}</TableCell>
                        <TableCell><Chip label={row.rol} color={row.rol === 'admin' ? 'secondary' : 'default'} size="small" /></TableCell>
                        <TableCell>
                        <IconButton color="info" onClick={() => setViewUser(row)}><Visibility /></IconButton>
                        <IconButton color="primary" onClick={() => handleOpen(row)}><Edit /></IconButton>
                        <IconButton color="error" onClick={() => handleDelete(row.id)}><Delete /></IconButton>
                        </TableCell>
                    </TableRow>
                    ))
                ) : (
                    <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                            No se encontraron usuarios.
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
            </Table>
        </TableContainer>
        
        {/* PAGINADOR */}
        <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredUsers.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Filas por página"
        />
      </Paper>

      {/* ... (TUS MODALES SIGUEN IGUAL AQUÍ ABAJO: Crear/Editar y Ver Detalles) ... */}
      <Dialog open={open} onClose={() => setOpen(false)}>
         <DialogTitle>{editUser ? 'Editar' : 'Nuevo'}</DialogTitle>
         <DialogContent sx={{ minWidth: 400 }}>
            <TextField label="Nombre" fullWidth margin="normal" value={form.nombre} onChange={(e) => setForm({...form, nombre: e.target.value})} />
            <TextField label="Email" fullWidth margin="normal" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
            <TextField label="Password" type="password" fullWidth margin="normal" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} helperText={editUser ? "Dejar en blanco para no cambiar" : ""} />
            <FormControl fullWidth margin="normal">
                <InputLabel>Rol</InputLabel>
                <Select value={form.rol} label="Rol" onChange={(e) => setForm({...form, rol: e.target.value})}>
                    <MenuItem value="cliente">Cliente</MenuItem>
                    <MenuItem value="admin">Admin</MenuItem>
                </Select>
            </FormControl>
            <TextField label="Teléfono" fullWidth margin="normal" value={form.telefono} onChange={(e) => setForm({...form, telefono: e.target.value})} />
            <TextField label="Dirección" fullWidth margin="normal" multiline rows={2} value={form.direccion} onChange={(e) => setForm({...form, direccion: e.target.value})} />
         </DialogContent>
         <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancelar</Button>
            <Button variant="contained" onClick={handleSave}>Guardar</Button>
         </DialogActions>
      </Dialog>

      <Dialog open={!!viewUser} onClose={() => setViewUser(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>Ficha de Usuario</DialogTitle>
        <DialogContent dividers>
            <Box display="grid" gridTemplateColumns="1fr 1fr" gap={2} mt={1}>
                <Typography variant="subtitle2" color="text.secondary">Nombre:</Typography>
                <Typography variant="body1" fontWeight="bold">{viewUser?.nombre}</Typography>
                <Typography variant="subtitle2" color="text.secondary">Email:</Typography>
                <Typography variant="body1">{viewUser?.email}</Typography>
                <Typography variant="subtitle2" color="text.secondary">Rol:</Typography>
                <Chip label={viewUser?.rol} color="primary" size="small" />
                <Typography variant="subtitle2" color="text.secondary">Teléfono:</Typography>
                <Typography variant="body1">{viewUser?.telefono || 'No registrado'}</Typography>
                <Typography variant="subtitle2" color="text.secondary">Dirección:</Typography>
                <Typography variant="body1">{viewUser?.direccion || 'No registrada'}</Typography>
                <Typography variant="subtitle2" color="text.secondary">Registrado:</Typography>
                <Typography variant="body1">{new Date(viewUser?.created_at).toLocaleDateString()}</Typography>
            </Box>
        </DialogContent>
        <DialogActions>
            <Button onClick={() => setViewUser(null)}>Cerrar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminUsuarios;