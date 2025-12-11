import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom'; // <-- Importamos useNavigate
import Navbar from '../Common/Navbar'; 
import { Box, Container, Typography, Grid } from '@mui/material'; 

const ClientLayout = () => {
  const navigate = useNavigate(); // <-- Hook para navegar

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#fafafa' }}>
      {/* 1. Navbar Superior */}
      <Navbar />
      
      {/* 2. Contenido Principal (El Outlet crece para empujar el footer) */}
      <Container component="main" sx={{ flexGrow: 1, py: 4 }} maxWidth="lg">
        <Outlet /> 
      </Container>
      
      {/* 3. Footer Mejorado (Azul Corporativo) */}
      <Box component="footer" sx={{ py: 6, px: 2, mt: 'auto', backgroundColor: '#1A3D64', color: 'white' }}>
        <Container maxWidth="lg">
            <Grid container spacing={4}>
                
                {/* Columna 1: Marca */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>SISTEMA TEXTIL</Typography>
                    <Typography variant="body2" sx={{ opacity: 0.7, lineHeight: 1.8 }}>
                        Transformando la industria textil con tecnología y personalización.
                        Calidad garantizada en cada puntada.
                    </Typography>
                </Grid>
                
                {/* Columna 2: Enlaces Rápidos (¡AHORA FUNCIONAN!) */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>Enlaces</Typography>
                    <Box display="flex" flexDirection="column" gap={1}>
                        <Typography 
                            variant="body2" 
                            sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                            onClick={() => navigate('/catalogo')}
                        >
                            Catálogo
                        </Typography>
                        <Typography 
                            variant="body2" 
                            sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                            onClick={() => navigate('/nosotros')}
                        >
                            Sobre Nosotros
                        </Typography>
                        <Typography 
                            variant="body2" 
                            sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                            onClick={() => navigate('/nosotros')}
                        >
                            Contacto
                        </Typography>
                    </Box>
                </Grid>
                
                {/* Columna 3: Info de Contacto */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Typography variant="h6" fontWeight="bold" gutterBottom>Contacto</Typography>
                    <Typography variant="body2" gutterBottom>ventas@sistematextil.com</Typography>
                    <Typography variant="body2" gutterBottom>+591 7000 0000</Typography>
                    <Typography variant="body2">Santa Cruz, Bolivia</Typography>
                </Grid>
            </Grid>
            
            {/* Copyright */}
            <Typography variant="body2" align="center" sx={{ mt: 5, opacity: 0.5, borderTop: '1px solid rgba(255,255,255,0.1)', pt: 2 }}>
                © 2025 Sistema de Producción Textil. Todos los derechos reservados.
            </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default ClientLayout;