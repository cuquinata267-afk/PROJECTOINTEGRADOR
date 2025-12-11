import React, { createContext, useState, useContext } from 'react';
import axiosClient from '../api/axiosClient';
import { useNavigate } from 'react-router-dom';

// Creamos el contexto (la "nube" de datos)
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Estado del usuario (null = no logueado)
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('USER')) || null);
  const [token, setToken] = useState(localStorage.getItem('ACCESS_TOKEN'));
  const navigate = useNavigate();

  // --- FUNCIÓN DE LOGIN ---
  const login = async (email, password) => {
    try {
      // 1. Llamar a Laravel
      const response = await axiosClient.post('/login', { email, password });
      
      // 2. Guardar datos en memoria y LocalStorage
      const { access_token, user } = response.data;
      
      setToken(access_token);
      setUser(user);
      
      localStorage.setItem('ACCESS_TOKEN', access_token);
      localStorage.setItem('USER', JSON.stringify(user));

      // 3. Redirigir según el rol
      if (user.rol === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/catalogo');
      }
      
      return { success: true };
    } catch (error) {
      console.error("Error en login:", error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Error al iniciar sesión' 
      };
    }
  };

  // --- FUNCIÓN DE REGISTRO ---
  const register = async (datos) => {
    try {
      await axiosClient.post('/register', datos);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        errors: error.response?.data?.errors || {}
      };
    }
  };

  // --- FUNCIÓN DE LOGOUT ---
  const logout = async () => {
    try {
      // Intentamos avisar al backend (si el token es válido)
      await axiosClient.post('/logout');
    } catch (e) {
      // Si falla (ej. token expirado), no importa, borramos localmente igual
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem('ACCESS_TOKEN');
      localStorage.removeItem('USER');
      navigate('/login');
    }
  };

  // Exportamos los datos y funciones para que toda la app los use
  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Un "Hook" personalizado para usar esto fácil
export const useAuth = () => useContext(AuthContext);