import React, { useEffect, useState } from 'react';
import {
  Grid, Card, CardMedia, CardContent, Typography,
  Button, Box, CircularProgress, Chip, Stack
} from '@mui/material';
import { ShoppingBag, ArrowForward } from '@mui/icons-material';
import axiosClient from '../../api/axiosClient';
import { useNavigate } from 'react-router-dom';

const CatalogoPage = () => {
  const [modelos, setModelos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient.get('/modelos')
      .then(res => {
        setModelos(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}><CircularProgress /></Box>;

  return (
    <Box>
      <Grid container spacing={4}>
        {modelos.map((modelo) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={modelo.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                border: 'none',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)', // Sombra base sutil
                borderRadius: 4,
                transition: 'all 0.3s ease-in-out',
                overflow: 'visible', // Permite efectos chulos
                '&:hover': {
                  transform: 'translateY(-8px)', // Se levanta
                  boxShadow: '0 12px 30px rgba(0,0,0,0.15)' // Sombra intensa
                }
              }}
            >
              {/* Contenedor de Imagen con fondo suave */}
              <Box sx={{ position: 'relative', pt: 2, px: 2, bgcolor: '#f4f6f8', borderRadius: '16px 16px 0 0' }}>
                <CardMedia
                  component="img"
                  height="280"
                  image={`http://127.0.0.1:8000/storage/${modelo.imagen_url}`}
                  alt={modelo.nombre}
                  sx={{ objectFit: 'contain', mixBlendMode: 'multiply' }}
                />
                {/* Etiqueta de Precio Flotante */}
                <Chip
                  label={`${modelo.precio_base} Bs`}
                  color="primary"
                  sx={{
                    position: 'absolute',
                    bottom: 16,
                    right: 16,
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    boxShadow: 2
                  }}
                />
              </Box>

              <CardContent sx={{ flexGrow: 1, pt: 3 }}>
                <Typography gutterBottom variant="h6" component="div" fontWeight="bold" sx={{ lineHeight: 1.2 }}>
                  {modelo.nombre}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, height: 40, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  {modelo.descripcion || "Diseño exclusivo de alta calidad listo para personalizar."}
                </Typography>

                <Stack direction="row" spacing={1} mb={2}>
                  <Chip label="Personalizable" size="small" variant="outlined" color="secondary" />
                  {modelo.tallas?.length > 0 && <Chip label={`${modelo.tallas.length} Tallas`} size="small" />}
                </Stack>
              </CardContent>

              <Box sx={{ p: 2, pt: 0 }}>
                <Button
                  variant="contained"
                  fullWidth
                  color="primary"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate(`/producto/${modelo.id}`)}
                  sx={{ borderRadius: 2, textTransform: 'none', fontSize: '1rem', py: 1 }}
                >
                  Diseñar Ahora
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default CatalogoPage;