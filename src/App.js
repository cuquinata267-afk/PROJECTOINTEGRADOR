import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import { AuthProvider } from './context/AuthProvider';

// --- LAYOUTS ---
import AdminLayout from './components/Layouts/AdminLayout';
import ClientLayout from './components/Layouts/ClientLayout'; // <--- EL NUEVO LAYOUT

// --- AUTH PAGES ---
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Register/RegisterPage';

// --- CLIENT PAGES ---
import HomePage from './pages/Client/HomePage';
import CatalogoPage from './pages/Client/CatalogoPage';
import DetalleProducto from './pages/Client/DetalleProducto';
import CarritoPage from './pages/Client/CarritoPage';
import MisPedidos from './pages/Client/MisPedidos';
import NosotrosPage from './pages/Client/NosotrosPage'; // <--- ¡NO OLVIDAR ESTE!

// --- ADMIN PAGES ---
import AdminModelos from './pages/Admin/AdminModelos';
import AdminFormModelo from './pages/Admin/AdminFormModelo';
import AdminTallas from './pages/Admin/AdminTallas';
import AdminMateriales from './pages/Admin/AdminMateriales';
import AdminUsuarios from './pages/Admin/AdminUsuarios';
import AdminPedidos from './pages/Admin/AdminPedidos';
import Dashboard from './pages/Admin/Dashboard';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> 
      {/* El Router ya está en index.js, así que aquí solo AuthProvider */}
      <AuthProvider>
          <Routes>
            
            {/* ========================================= */}
            {/* 🛍️ ZONA PÚBLICA / CLIENTE (TIENDA)       */}
            {/* ========================================= */}
            {/* Todas estas rutas usarán el Navbar y Footer del Cliente */}
            <Route path="/" element={<ClientLayout />}>
                <Route index element={<HomePage />} />
                
                <Route path="catalogo" element={<CatalogoPage />} />
                <Route path="nosotros" element={<NosotrosPage />} /> {/* <--- RUTA NUEVA */}
                <Route path="producto/:id" element={<DetalleProducto />} />
                
                {/* Rutas que requieren Auth pero son del cliente */}
                <Route path="carrito" element={<CarritoPage />} />
                <Route path="pedidos" element={<MisPedidos />} />
                
                {/* Login y Registro dentro del Layout del Cliente se ven mejor */}
                <Route path="login" element={<LoginPage />} /> 
                <Route path="register" element={<RegisterPage />} />
            </Route>

            {/* ========================================= */}
            {/* 👑 ZONA ADMIN (PANEL DE CONTROL)        */}
            {/* ========================================= */}
            {/* Todas estas rutas usarán el Sidebar del Admin */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Navigate to="/admin/dashboard" />} />
                <Route path="dashboard" element={<Dashboard />} />
                
                <Route path="modelos" element={<AdminModelos />} />
                <Route path="modelos/nuevo" element={<AdminFormModelo />} />
                <Route path="modelos/editar/:id" element={<AdminFormModelo />} />
                
                <Route path="tallas" element={<AdminTallas />} />
                <Route path="materials" element={<AdminMateriales />} />
                <Route path="usuarios" element={<AdminUsuarios />} />
                <Route path="pedidos" element={<AdminPedidos />} />
            </Route>

            {/* Redirección por defecto: Cualquier ruta loca va al Home */}
            <Route path="*" element={<Navigate to="/" />} />

          </Routes>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;