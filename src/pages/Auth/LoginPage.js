import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Alert } from '@mui/material';
import { useAuth } from '../../context/AuthProvider'; // <-- ¡Usamos nuestro hook!

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  // Traemos la función login del contexto
  const { login } = useAuth();

   // Dentro de LoginPage.js (la parte de envío)

const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    // Si estás usando los estados del formulario, deben tener valores.
    if (!email || !password) {
        setError("Por favor, ingresa tu email y contraseña.");
        return;
    }

    // Asegúrate de que el login reciba email y password
    const result = await login(email, password); 
    
    // Si la llamada falló (422), muestra el error
    if (!result.success) {
      // Intenta leer el error detallado de Laravel si existe
      setError(result.message || "Credenciales incorrectas o error de servidor."); 
    }
};

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          backgroundColor: 'background.paper',
          padding: 4,
          borderRadius: 2,
          boxShadow: 3
        }}
      >
        <Typography component="h1" variant="h5" color="primary" sx={{ fontWeight: 'bold' }}>
          Sistema Textil
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Iniciar Sesión
        </Typography>

        {error && <Alert severity="error" sx={{ mt: 2, width: '100%' }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Correo Electrónico"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, py: 1.5 }}
          >
            Ingresar
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default LoginPage;