import React, { useEffect, useState } from 'react';
import { 
  Box, Typography, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, Select, MenuItem, Collapse, IconButton, 
  Chip, TextField, InputAdornment, TablePagination, Skeleton 
} from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp, Search, Print } from '@mui/icons-material';
import axiosClient from '../../api/axiosClient';

// --- FILA INDIVIDUAL (Componente) ---
const FilaPedido = ({ row }) => {
    const [open, setOpen] = useState(false);
    const [estado, setEstado] = useState(row.estado);

    const cambiarEstado = async (nuevoEstado) => {
        setEstado(nuevoEstado);
        try {
            await axiosClient.put(`/admin/pedidos/${row.id}/status`, { estado: nuevoEstado });
        } catch (e) { alert('Error actualizando estado'); }
    };

    const handlePrint = () => {
        const printWindow = window.open('', '', 'width=800,height=600');
        printWindow.document.write(`
            <html>
                <head><title>Pedido #${row.id}</title><style>body{font-family:sans-serif;padding:20px;}table{width:100%;border-collapse:collapse;margin-top:20px;}th,td{border:1px solid #ddd;padding:8px;}th{background:#f2f2f2;}</style></head>
                <body>
                    <h1>Pedido #${row.id}</h1>
                    <p>Cliente: ${row.cliente?.nombre}</p>
                    <p>Total: ${row.monto_total} Bs</p>
                    <table><thead><tr><th>Modelo</th><th>Detalle</th><th>Cant.</th></tr></thead>
                    <tbody>${row.detalles.map(d => `<tr><td>${d.modelo_nombre}</td><td>${d.color_hex} - ${d.talla_etiqueta}</td><td>${d.cantidad}</td></tr>`).join('')}</tbody>
                    </table>
                </body>
            </html>`
        );
        printWindow.document.close();
        printWindow.print();
    };

    return (
        <>
            <TableRow sx={{ '& > *': { borderBottom: 'unset' } }} hover>
                <TableCell>
                    <IconButton size="small" onClick={() => setOpen(!open)}>
                        {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                    </IconButton>
                </TableCell>
                <TableCell>#{row.id}</TableCell>
                <TableCell fontWeight="bold">{row.cliente?.nombre || '---'}</TableCell>
                <TableCell>{new Date(row.created_at).toLocaleDateString()}</TableCell>
                <TableCell>{row.monto_total} Bs</TableCell>
                <TableCell>
                    <Select 
                        size="small" value={estado} onChange={(e) => cambiarEstado(e.target.value)}
                        sx={{ 
                            minWidth: 140, height: 32, fontSize: '0.875rem',
                            bgcolor: estado === 'Entregado' ? '#e8f5e9' : estado === 'Pendiente' ? '#ffebee' : '#fff3e0',
                            color: estado === 'Entregado' ? 'green' : estado === 'Pendiente' ? 'red' : 'orange',
                        }}
                    >
                        <MenuItem value="Pendiente">Pendiente</MenuItem>
                        <MenuItem value="En Producción">En Producción</MenuItem>
                        <MenuItem value="Entregado">Entregado</MenuItem>
                    </Select>
                </TableCell>
                <TableCell>
                    <IconButton onClick={handlePrint} color="secondary" title="Imprimir"><Print /></IconButton>
                </TableCell>
            </TableRow>
            <TableRow>
                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={7}>
                    <Collapse in={open} timeout="auto" unmountOnExit>
                        <Box sx={{ margin: 1, p: 2, bgcolor: '#f9f9f9', borderRadius: 2 }}>
                            <Typography variant="subtitle2" gutterBottom fontWeight="bold">Detalles de Producción:</Typography>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Modelo</TableCell>
                                        <TableCell>Especificaciones</TableCell>
                                        <TableCell>Color</TableCell>
                                        <TableCell>Cantidad</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {row.detalles.map((detalle) => (
                                        <TableRow key={detalle.id}>
                                            <TableCell>{detalle.modelo_nombre}</TableCell>
                                            <TableCell>Talla: {detalle.talla_etiqueta} | Mat: {detalle.material_nombre}</TableCell>
                                            <TableCell>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Box sx={{ width: 16, height: 16, bgcolor: detalle.color_hex, border: '1px solid #ccc', borderRadius: '50%' }} />
                                                    <Typography variant="caption">{detalle.color_hex}</Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>{detalle.cantidad}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </Box>
                    </Collapse>
                </TableCell>
            </TableRow>
        </>
    );
};

// --- COMPONENTE PRINCIPAL ---
const AdminPedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    const cargar = async () => {
        try {
            const res = await axiosClient.get('/admin/pedidos');
            setPedidos(res.data);
        } catch (error) { console.error(error); }
        finally { setLoading(false); }
    };
    cargar();
  }, []);

  // --- FILTRO INTELIGENTE ---
  const filteredPedidos = pedidos.filter(p => {
      const term = filter.toLowerCase();
      const idMatch = p.id.toString().includes(term);
      const clienteMatch = p.cliente?.nombre.toLowerCase().includes(term);
      return idMatch || clienteMatch;
  });

  const paginatedPedidos = filteredPedidos.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" color="primary.main" fontWeight="bold">Gestión de Pedidos</Typography>
        
        {/* BUSCADOR */}
        <TextField
            size="small"
            placeholder="Buscar ID o Cliente..."
            value={filter}
            onChange={(e) => { setFilter(e.target.value); setPage(0); }}
            InputProps={{
                startAdornment: (<InputAdornment position="start"><Search color="action" /></InputAdornment>),
            }}
            sx={{ bgcolor: 'white', borderRadius: 1, width: 300 }}
        />
      </Box>

      <Paper sx={{ width: '100%', mb: 2, borderRadius: 2, overflow: 'hidden', boxShadow: 3 }}>
        <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: 'primary.main' }}>
                <TableRow>
                  <TableCell />
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>ID</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Cliente</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Fecha</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Total</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Estado</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                   [...Array(5)].map((_, i) => (
                       <TableRow key={i}><TableCell colSpan={7}><Skeleton height={40} /></TableCell></TableRow>
                   ))
                ) : paginatedPedidos.length === 0 ? (
                   <TableRow><TableCell colSpan={7} align="center" sx={{ py: 3 }}>No se encontraron pedidos.</TableCell></TableRow>
                ) : (
                    paginatedPedidos.map((row) => (
                        <FilaPedido key={row.id} row={row} />
                    ))
                )}
              </TableBody>
            </Table>
        </TableContainer>
        <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredPedidos.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
            labelRowsPerPage="Filas:"
        />
      </Paper>
    </Box>
  );
};

export default AdminPedidos;