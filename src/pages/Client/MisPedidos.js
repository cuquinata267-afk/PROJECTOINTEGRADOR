import React, { useEffect, useState } from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, Collapse, IconButton, Button } from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import axiosClient from '../../api/axiosClient';

const FilaPedido = ({ row }) => {
  const [open, setOpen] = useState(false);

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
            <html>
            <head>
                <title>Pedido #${row.id}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    h1 { color: #333; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; }
                    .total { margin-top: 20px; font-size: 1.2em; font-weight: bold; text-align: right; }
                </style>
            </head>
            <body>
                <h1>Detalle del Pedido #${row.id}</h1>
                <p><strong>Fecha:</strong> ${new Date(row.created_at).toLocaleDateString()}</p>
                <p><strong>Estado:</strong> ${row.estado}</p>
                
                <table>
                    <thead>
                        <tr>
                            <th>Modelo</th>
                            <th>Talla</th>
                            <th>Material</th>
                            <th>Color</th>
                            <th>Cant.</th>
                            <th>Precio Unit.</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${row.detalles.map(d => `
                            <tr>
                                <td>${d.modelo_nombre}</td>
                                <td>${d.talla_etiqueta}</td>
                                <td>${d.material_nombre || 'N/A'}</td>
                                <td>
                                    <span style="display:inline-block;width:15px;height:15px;background-color:${d.color_hex};border:1px solid #ccc;border-radius:50%;"></span>
                                    ${d.color_hex}
                                </td>
                                <td>${d.cantidad}</td>
                                <td>${d.precio_unitario_final} Bs</td>
                                <td>${(d.cantidad * d.precio_unitario_final).toFixed(2)} Bs</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                
                <div class="total">Total: ${row.monto_total} Bs</div>
                
                <script>
                    window.onload = function() { window.print(); }
                </script>
            </body>
            </html>
        `);
    printWindow.document.close();
  };

  return (
    <>
      <TableRow hover sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell><IconButton size="small" onClick={() => setOpen(!open)}>{open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}</IconButton></TableCell>
        <TableCell>#{row.id}</TableCell>
        <TableCell>{new Date(row.created_at).toLocaleDateString()}</TableCell>
        <TableCell fontWeight="bold">{row.monto_total} Bs</TableCell>
        <TableCell><Chip label={row.estado} color={row.estado === 'Entregado' ? 'success' : row.estado === 'Pendiente' ? 'error' : 'warning'} size="small" /></TableCell>
        <TableCell>
          <Button variant="outlined" size="small" onClick={handlePrint}>
            Imprimir
          </Button>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1, p: 2, bgcolor: '#f9f9f9', borderRadius: 2 }}>
              <Typography variant="subtitle2" gutterBottom fontWeight="bold">Productos:</Typography>
              <Table size="small">
                <TableBody>
                  {row.detalles.map((d) => (
                    <TableRow key={d.id}>
                      <TableCell>{d.modelo_nombre}</TableCell>
                      <TableCell>Talla: {d.talla_etiqueta}</TableCell>
                      <TableCell>Material: {d.material_nombre}</TableCell>
                      <TableCell><Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Box sx={{ width: 15, height: 15, bgcolor: d.color_hex, border: '1px solid #ccc', borderRadius: '50%' }} /></Box></TableCell>
                      <TableCell>x{d.cantidad}</TableCell>
                      <TableCell>{d.precio_unitario_final} Bs</TableCell>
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

const MisPedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  useEffect(() => { axiosClient.get('/pedidos').then(res => setPedidos(res.data)); }, []);

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" color="primary.main" mb={4}>Mis Pedidos</Typography>
      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: 'primary.main' }}>
            <TableRow><TableCell /><TableCell sx={{ color: 'white' }}>N°</TableCell><TableCell sx={{ color: 'white' }}>Fecha</TableCell><TableCell sx={{ color: 'white' }}>Total</TableCell><TableCell sx={{ color: 'white' }}>Estado</TableCell><TableCell sx={{ color: 'white' }}>Acciones</TableCell></TableRow>
          </TableHead>
          <TableBody>
            {pedidos.length === 0 ? <TableRow><TableCell colSpan={6} align="center" sx={{ py: 3 }}>Aún no has realizado pedidos.</TableCell></TableRow> : pedidos.map((row) => <FilaPedido key={row.id} row={row} />)}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default MisPedidos;