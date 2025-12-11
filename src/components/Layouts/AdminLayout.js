import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom'; 
import { 
  Box, Drawer, AppBar, Toolbar, List, Typography, 
  Divider, IconButton, ListItem, ListItemButton, 
  ListItemIcon, ListItemText, Container, Button
} from '@mui/material';
import { 
  Menu as MenuIcon, 
  Dashboard as DashboardIcon, 
  Checkroom as CheckroomIcon, 
  ShoppingCart as ShoppingCartIcon,
  Logout as LogoutIcon,
  ViewList as ViewListIcon, 
  Category as CategoryIcon, 
  Group as GroupIcon 
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthProvider';

const drawerWidth = 240;

const AdminLayout = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin/dashboard' },
    { text: 'Mis Modelos', icon: <CheckroomIcon />, path: '/admin/modelos' },
    { text: 'Tallas', icon: <ViewListIcon />, path: '/admin/tallas' },
    { text: 'Materiales', icon: <CategoryIcon />, path: '/admin/materials' },
    { text: 'Usuarios', icon: <GroupIcon />, path: '/admin/usuarios' },
    { text: 'Pedidos', icon: <ShoppingCartIcon />, path: '/admin/pedidos' },
  ];

  const drawer = (
    <div>
      <Toolbar sx={{ backgroundColor: 'primary.main', color: 'white' }}>
        <Typography variant="h6" noWrap component="div">
          Panel Admin
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton 
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
            >
              <ListItemIcon sx={{ color: 'primary.main' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Button 
          variant="outlined" 
          color="error" 
          fullWidth 
          startIcon={<LogoutIcon />}
          onClick={logout}
        >
          Cerrar Sesión
        </Button>
      </Box>
    </div>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Barra Superior (Solo móvil) */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          display: { sm: 'none' } 
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            {user?.nombre}
          </Typography>
        </Toolbar>
      </AppBar>

      {/* El Menú Lateral (Sidebar) */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        {/* Versión Móvil (Temporal) */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}
        >
          {drawer}
        </Drawer>
        {/* Versión Escritorio (Permanente) */}
        <Drawer
          variant="permanent"
          sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* EL CONTENIDO PRINCIPAL */}
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` }, mt: { xs: 8, sm: 0 } }}
      >
        {/* IMPORTANTE: Quitamos el Container aquí porque ya lo tienen las páginas hijas */}
        <Outlet /> 
      </Box>
    </Box>
  );
};

export default AdminLayout;