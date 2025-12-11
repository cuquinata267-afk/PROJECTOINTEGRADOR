import React from 'react';
import { 
  AppBar, Toolbar, Typography, Button, Box, Badge, 
  IconButton, Container, Stack 
} from '@mui/material';
import { ShoppingCart, Person, Logout, Login, Store } from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthProvider';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <AppBar position="sticky" sx={{ backgroundColor: 'white', color: 'text.primary', boxShadow: 1 }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          
          {/* 1. LOGO / MARCA */}
          <Store sx={{ display: { xs: 'none', md: 'flex' }, mr: 1, color: 'primary.main' }} />
          <Typography
            variant="h6"
            noWrap
            component={RouterLink}
            to="/"
            sx={{
              mr: 2,
              display: 'flex',
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.1rem',
              color: 'primary.main',
              textDecoration: 'none',
              flexGrow: 1
            }}
          >
            SISTEMA TEXTIL
          </Typography>

          {/* 2. MENÚ DERECHA */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            
            {/* Botón Catálogo (Para todos) */}
            <Button component={RouterLink} to="/catalogo" color="inherit" sx={{ fontWeight: 'bold' }}>
              Colección
            </Button>

            {/* Ícono de Carrito (Para todos) */}
            <IconButton component={RouterLink} to="/carrito" color="primary" sx={{ mr: 1 }}>
              <Badge badgeContent={0} color="secondary"> 
                <ShoppingCart />
              </Badge>
            </IconButton>

            {/* Lógica de Usuario: ¿Está logueado? */}
            {user ? (
              <Stack direction="row" spacing={1} alignItems="center">
                {/* SI ES ADMIN: Botón para ir al Panel */}
                {user.rol === 'admin' && (
                    <Button 
                        variant="outlined" 
                        size="small"
                        color="secondary" 
                        onClick={() => navigate('/admin/dashboard')}
                    >
                        Panel Admin
                    </Button>
                )}

                {/* SI ES CLIENTE: Ver sus pedidos */}
                {user.rol === 'cliente' && (
                    <Button 
                        startIcon={<Person />} 
                        color="inherit"
                        onClick={() => navigate('/pedidos')}
                    >
                      Mis Pedidos
                    </Button>
                )}
                
                {/* Botón Salir */}
                <IconButton onClick={logout} color="error" title="Cerrar Sesión" size="small">
                    <Logout />
                </IconButton>
              </Stack>
            ) : (
              // SI NO ESTÁ LOGUEADO: Botones de entrar
              <Stack direction="row" spacing={1}>
                <Button component={RouterLink} to="/login" variant="outlined" size="small" startIcon={<Login />}>
                  Ingresar
                </Button>
                <Button component={RouterLink} to="/register" variant="contained" size="small" disableElevation>
                  Registro
                </Button>
              </Stack>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;