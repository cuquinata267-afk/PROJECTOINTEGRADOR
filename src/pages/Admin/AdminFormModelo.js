import React, { useState, useEffect } from 'react';
import { 
  Box, Button, TextField, Typography, Paper, 
  Grid, MenuItem, Select, FormControl, InputLabel,
  IconButton, Stack, Chip, OutlinedInput, Alert, Skeleton
} from '@mui/material';
import { Delete as DeleteIcon, Save as SaveIcon, ArrowBack } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: { style: { maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP, width: 250 } },
};

const AdminFormModelo = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const esEdicion = !!id;
  
  const [loading, setLoading] = useState(false); // Estado de carga
  const [tallasDisponibles, setTallasDisponibles] = useState([]);
  const [materialesDisponibles, setMaterialesDisponibles] = useState([]);

  // Formulario
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [imagen, setImagen] = useState(null); 
  const [preview, setPreview] = useState(null);
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  // Relaciones
  const [tallasSeleccionadas, setTallasSeleccionadas] = useState([]); 
  const [materialesSeleccionados, setMaterialesSeleccionados] = useState([]); 
  const [receta, setReceta] = useState([]); 

  useEffect(() => {
    const init = async () => {
      setLoading(true); // Inicio carga
      try {
        const [resTallas, resMat] = await Promise.all([
            axiosClient.get('/tallas'),
            axiosClient.get('/materials')
        ]);
        setTallasDisponibles(resTallas.data);
        setMaterialesDisponibles(resMat.data);

        if (esEdicion) {
            const resModelo = await axiosClient.get(`/modelos/${id}`);
            const m = resModelo.data;
            setNombre(m.nombre);
            setDescripcion(m.descripcion || '');
            setPrecio(m.precio_base);
            setPreview(`http://127.0.0.1:8000/storage/${m.imagen_url}`);
            setTallasSeleccionadas(m.tallas.map(t => t.id));
            setMaterialesSeleccionados(m.materiales.map(mat => mat.id));
            setReceta(m.recetas.map(r => ({ material_id: r.material_id, cantidad_usada: r.cantidad_usada })));
        }
      } catch (error) {
        console.error(error);
        setMensaje({ tipo: 'error', texto: 'Error cargando datos.' });
      } finally {
        setLoading(false); // Fin carga
      }
    };
    init();
  }, [id, esEdicion]);

  // ... (Funciones de Receta y Submit iguales que antes) ...
  const agregarFilaReceta = () => setReceta([...receta, { material_id: '', cantidad_usada: '' }]);
  const actualizarFilaReceta = (i, c, v) => { const n = [...receta]; n[i][c] = v; setReceta(n); };
  const eliminarFilaReceta = (i) => setReceta(receta.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ tipo: 'info', texto: 'Guardando...' });
    try {
      const formData = new FormData();
      if (esEdicion) formData.append('_method', 'PUT'); 
      formData.append('nombre', nombre);
      formData.append('descripcion', descripcion);
      formData.append('precio_base', precio);
      if (imagen) formData.append('imagen', imagen);

      let modeloId = id;
      if (esEdicion) {
         await axiosClient.post(`/modelos/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
         const res = await axiosClient.post('/modelos', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
         modeloId = res.data.id;
      }

      const tallasIds = tallasSeleccionadas.map(x => parseInt(x));
      const materialesIds = materialesSeleccionados.map(x => parseInt(x));
      const recetaLimpia = receta.filter(r => r.material_id && r.cantidad_usada).map(r => ({ material_id: parseInt(r.material_id), cantidad_usada: parseFloat(r.cantidad_usada) }));

      await Promise.all([
        axiosClient.post(`/modelos/${modeloId}/tallas`, { tallas: tallasIds }),
        axiosClient.post(`/modelos/${modeloId}/materials`, { materials: materialesIds }),
        axiosClient.post(`/modelos/${modeloId}/receta`, { receta: recetaLimpia })
      ]);

      setMensaje({ tipo: 'success', texto: esEdicion ? '¡Actualizado!' : '¡Creado!' });
      setTimeout(() => navigate('/admin/modelos'), 1500);
    } catch (error) {
      console.error(error);
      setMensaje({ tipo: 'error', texto: 'Error al guardar.' });
    }
  };

  if (loading) {
      return (
          <Box sx={{ pb: 5 }}>
              <Skeleton variant="text" width={200} height={40} sx={{ mb: 3 }} />
              <Grid container spacing={3}>
                  <Grid size={{ xs: 12, md: 8 }}>
                      <Paper sx={{ p: 3, mb: 3 }}><Skeleton variant="rectangular" height={200} /></Paper>
                      <Paper sx={{ p: 3 }}><Skeleton variant="rectangular" height={150} /></Paper>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                      <Paper sx={{ p: 3 }}><Skeleton variant="rectangular" height={300} /></Paper>
                  </Grid>
              </Grid>
          </Box>
      );
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ pb: 5 }}>
      <Stack direction="row" alignItems="center" spacing={2} mb={3}>
        <IconButton onClick={() => navigate('/admin/modelos')}><ArrowBack /></IconButton>
        <Typography variant="h4" color="primary.main" fontWeight="bold">
          {esEdicion ? 'Editar Modelo' : 'Crear Nuevo Modelo'}
        </Typography>
      </Stack>

      {mensaje.texto && <Alert severity={mensaje.tipo || 'info'} sx={{ mb: 3 }}>{mensaje.texto}</Alert>}

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}> 
          <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Typography variant="h6" mb={2} color="primary">Información General</Typography>
            <TextField fullWidth label="Nombre" margin="normal" required value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <TextField fullWidth label="Descripción" margin="normal" multiline rows={2} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
            <TextField fullWidth label="Precio Base (Bs)" margin="normal" type="number" required value={precio} onChange={(e) => setPrecio(e.target.value)} />
          </Paper>

          <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Typography variant="h6" mb={2} color="primary">Disponibilidad</Typography>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <FormControl fullWidth>
                        <InputLabel>Tallas</InputLabel>
                        <Select multiple value={tallasSeleccionadas} onChange={(e) => setTallasSeleccionadas(e.target.value)} input={<OutlinedInput label="Tallas" />} renderValue={(selected) => (<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>{selected.map((id) => (<Chip key={id} label={tallasDisponibles.find(x=>x.id===id)?.etiqueta} size="small" />))}</Box>)} MenuProps={MenuProps}>
                            {tallasDisponibles.map((t) => (<MenuItem key={t.id} value={t.id}>{t.etiqueta}</MenuItem>))}
                        </Select>
                    </FormControl>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <FormControl fullWidth>
                        <InputLabel>Materiales</InputLabel>
                        <Select multiple value={materialesSeleccionados} onChange={(e) => setMaterialesSeleccionados(e.target.value)} input={<OutlinedInput label="Materiales" />} renderValue={(selected) => (<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>{selected.map((id) => (<Chip key={id} label={materialesDisponibles.find(x=>x.id===id)?.nombre} size="small" />))}</Box>)} MenuProps={MenuProps}>
                            {materialesDisponibles.map((m) => (<MenuItem key={m.id} value={m.id}>{m.nombre}</MenuItem>))}
                        </Select>
                    </FormControl>
                </Grid>
            </Grid>
          </Paper>

          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" color="primary">Receta (Consumo)</Typography>
                <Button onClick={agregarFilaReceta} variant="outlined" size="small">+ Material</Button>
            </Stack>
            {receta.map((fila, index) => (
                <Grid container spacing={2} key={index} alignItems="center" sx={{ mb: 2 }}>
                    <Grid size={{ xs: 6 }}>
                         <FormControl fullWidth size="small">
                            <InputLabel>Material</InputLabel>
                            <Select value={fila.material_id} label="Material" onChange={(e) => actualizarFilaReceta(index, 'material_id', e.target.value)}>
                                {materialesDisponibles.map((m) => (<MenuItem key={m.id} value={m.id}>{m.nombre}</MenuItem>))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid size={{ xs: 4 }}>
                        <TextField fullWidth size="small" label="Cantidad" type="number" value={fila.cantidad_usada} onChange={(e) => actualizarFilaReceta(index, 'cantidad_usada', e.target.value)} />
                    </Grid>
                    <Grid size={{ xs: 2 }}>
                        <IconButton color="error" onClick={() => eliminarFilaReceta(index)}><DeleteIcon /></IconButton>
                    </Grid>
                </Grid>
            ))}
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 3, borderRadius: 2, textAlign: 'center', position: 'sticky', top: 20 }}>
                <Typography variant="h6" mb={2} color="primary">Imagen</Typography>
                <Box sx={{ width: '100%', height: 250, bgcolor: '#fafafa', border: '1px dashed #ccc', mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {preview ? <img src={preview} alt="Preview" style={{ maxWidth:'100%', maxHeight:'100%', objectFit:'contain' }} /> : <Typography color="text.secondary">Sin imagen</Typography>}
                </Box>
                <Button variant="contained" component="label" fullWidth>
                    {esEdicion ? 'Cambiar Imagen' : 'Subir Imagen'}
                    <input type="file" hidden accept="image/*" onChange={(e) => { if(e.target.files[0]) { setImagen(e.target.files[0]); setPreview(URL.createObjectURL(e.target.files[0])); } }} />
                </Button>
            </Paper>
            <Box mt={3}>
                 <Button type="submit" variant="contained" size="large" fullWidth startIcon={<SaveIcon />} sx={{ height: 50 }}>
                     {esEdicion ? 'Actualizar Modelo' : 'Guardar Modelo'}
                 </Button>
            </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminFormModelo;