import React, { useRef } from 'react'; // <-- 1. Importamos useRef
import { Box, Typography, Button, Container, Grid, Paper, Stack } from '@mui/material';
import { ShoppingBag, Star, LocalShipping, SupportAgent, ArrowDownward } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import CatalogoPage from './CatalogoPage';

const FeatureItem = ({ icon, title, desc }) => (
  <Box textAlign="center" sx={{ p: 3 }}>
    <Box sx={{ color: 'secondary.main', mb: 2, '& svg': { fontSize: 50 } }}>{icon}</Box>
    <Typography variant="h6" fontWeight="bold" gutterBottom>{title}</Typography>
    <Typography variant="body2" color="text.secondary">{desc}</Typography>
  </Box>
);

const HomePage = () => {
  const navigate = useNavigate();
  // 2. Creamos una referencia al "destino" del scroll
  const featuresRef = useRef(null);

  // 3. Función para bajar suavemente
  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box>
      {/* HERO SECTION */}
      <Box
        sx={{
          position: 'relative',
          height: { xs: '60vh', md: '85vh' },
          display: 'flex',
          alignItems: 'center',
          backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: { xs: 0, md: '0 0 60px 60px' },
          overflow: 'hidden',
          mb: 8,
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
        }}
      >
        <Box sx={{ position: 'absolute', top: 0, bottom: 0, right: 0, left: 0, background: 'linear-gradient(to right, rgba(10, 25, 41, 0.95), rgba(10, 25, 41, 0.6))', zIndex: 1 }} />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, color: 'white' }}>
          <Grid container alignItems="center">
            <Grid size={{ xs: 12, md: 8 }}>
              <Typography variant="h1" fontWeight="900" sx={{ fontSize: { xs: '3rem', md: '5rem' }, mb: 2, lineHeight: 1.1, textShadow: '0px 4px 20px rgba(0,0,0,0.5)' }}>
                TU ESTILO,<br /> <span style={{ color: '#4db6ac' }}>TU REGLA.</span>
              </Typography>
              <Typography variant="h5" sx={{ mb: 5, opacity: 0.9, fontWeight: 400, maxWidth: 600, textShadow: '0px 2px 4px rgba(0,0,0,0.5)' }}>
                Personalización textil de alta costura al alcance de un click. Elige el modelo, define el color, crea tu marca.
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  variant="contained" color="secondary" size="large" startIcon={<ShoppingBag />}
                  onClick={() => navigate('/catalogo')}
                  sx={{ px: 5, py: 1.8, fontSize: '1.1rem', borderRadius: 50, boxShadow: '0 4px 14px 0 rgba(0,118,255,0.39)' }}
                >
                  Ver Colección
                </Button>

                {/* 4. BOTÓN "SABER MÁS" CONECTADO */}
                <Button
                  variant="outlined" color="inherit" size="large"
                  endIcon={<ArrowDownward />}
                  onClick={scrollToFeatures} // <-- Acción de Scroll
                  sx={{
                    px: 5, py: 1.8, fontSize: '1.1rem', borderRadius: 50, borderWidth: 2,
                    backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(5px)',
                    '&:hover': { borderWidth: 2, backgroundColor: 'rgba(255,255,255,0.2)' }
                  }}
                >
                  Saber Más
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 5. SECCIÓN DESTINO DEL SCROLL (ref={featuresRef}) */}
      <Container maxWidth="lg" sx={{ mb: 8, mt: -12, position: 'relative', zIndex: 3 }} ref={featuresRef}>
        <Paper elevation={3} sx={{ borderRadius: 4, overflow: 'hidden' }}>
          <Grid container spacing={0} justifyContent="center">
            <Grid size={{ xs: 12, md: 4 }} sx={{ borderRight: { md: '1px solid #eee' }, borderBottom: { xs: '1px solid #eee', md: 'none' } }}>
              <FeatureItem icon={<Star />} title="Calidad Premium" desc="Materiales seleccionados y costura de precisión." />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }} sx={{ borderRight: { md: '1px solid #eee' }, borderBottom: { xs: '1px solid #eee', md: 'none' } }}>
              <FeatureItem icon={<LocalShipping />} title="Envíos Rápidos" desc="Producción y entrega en tiempo récord." />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FeatureItem icon={<SupportAgent />} title="Soporte 24/7" desc="Estamos aquí para ayudarte con tu diseño." />
            </Grid>
          </Grid>
        </Paper>
      </Container>

      {/* CATÁLOGO DESTACADO */}
      <Box sx={{ bgcolor: '#fff', py: 8 }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Typography variant="overline" color="secondary" fontWeight="bold" letterSpacing={2}>EXPLORA NUESTROS FAVORITOS</Typography>
            <Typography variant="h3" fontWeight="900" color="primary.main">Tendencias de Temporada</Typography>
            <Box sx={{ width: 60, height: 4, bgcolor: 'secondary.main', mx: 'auto', mt: 2, borderRadius: 2 }} />
          </Box>
          <CatalogoPage />
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;