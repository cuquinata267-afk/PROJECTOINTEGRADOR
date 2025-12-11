import React from 'react';
import { Container, Typography, Box, Grid, Paper, Avatar } from '@mui/material';
import { VerifiedUser, LocationOn, Phone } from '@mui/icons-material';

const NosotrosPage = () => {
  return (
    <Container maxWidth="lg">
      {/* Encabezado */}
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" fontWeight="bold" color="primary.main" gutterBottom>
          Sobre Nosotros
        </Typography>
        <Typography variant="h6" color="text.secondary" maxWidth={700} mx="auto">
          Somos una fábrica textil boliviana dedicada a revolucionar la producción de moda a través de la tecnología y la personalización.
        </Typography>
      </Box>

      {/* Misión y Visión */}
      <Grid container spacing={4} mb={8}>
        <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 4, height: '100%', borderRadius: 3, bgcolor: '#e3f2fd' }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom color="primary">Nuestra Misión</Typography>
                <Typography>
                    Empoderar a nuestros clientes permitiéndoles diseñar prendas únicas que reflejen su identidad, garantizando calidad industrial y tiempos de entrega récord.
                </Typography>
            </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
            <Paper sx={{ p: 4, height: '100%', borderRadius: 3, bgcolor: '#e0f2f1' }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom color="secondary.main">Nuestra Visión</Typography>
                <Typography>
                    Ser la plataforma líder de confección bajo demanda en Bolivia, eliminando el desperdicio textil y fomentando la moda sostenible.
                </Typography>
            </Paper>
        </Grid>
      </Grid>

      {/* Sección Contacto */}
      <Box textAlign="center" mb={4} id="contacto">
        <Typography variant="h4" fontWeight="bold" color="primary.main" mb={4}>Contáctanos</Typography>
        <Grid container spacing={2} justifyContent="center">
            <Grid>
                <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: 'secondary.main' }}><LocationOn /></Avatar>
                    <Box textAlign="left">
                        <Typography variant="subtitle2" color="text.secondary">Ubicación</Typography>
                        <Typography fontWeight="bold">Santa Cruz, Bolivia</Typography>
                    </Box>
                </Paper>
            </Grid>
            <Grid>
                <Paper sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: 'primary.main' }}><Phone /></Avatar>
                    <Box textAlign="left">
                        <Typography variant="subtitle2" color="text.secondary">Teléfono</Typography>
                        <Typography fontWeight="bold">+591 7000 0000</Typography>
                    </Box>
                </Paper>
            </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default NosotrosPage;