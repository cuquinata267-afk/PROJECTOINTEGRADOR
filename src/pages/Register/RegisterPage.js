import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Grid, Alert } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import MuiLink from '@mui/material/Link';
import { useAuth } from '../../context/AuthProvider'; // Usamos el contexto

const RegisterPage = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState('');
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (password !== passwordConfirmation) {
        setError("Las contraseñas no coinciden.");
        return;
    }

    const res = await register({
        nombre, email, password, password_confirmation: passwordConfirmation
    });

    if (res.success) {
        alert("¡Cuenta creada! Por favor inicia sesión.");
        navigate('/login');
    } else {
        // Mostramos el primer error que venga del backend
        const msg = Object.values(res.errors).flat()[0] || "Error al registrarse.";
        setError(msg);
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          bgcolor: 'background.paper', p: 4, borderRadius: 2, boxShadow: 3
        }}
      >
        <Typography component="h1" variant="h5" color="primary" fontWeight="bold">
          Crear Cuenta
        </Typography>
        
        {error && <Alert severity="error" sx={{ mt: 2, width: '100%' }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <TextField
            margin="normal" required fullWidth label="Nombre Completo"
            value={nombre} onChange={(e) => setNombre(e.target.value)} autoFocus
          />
          <TextField
            margin="normal" required fullWidth label="Correo Electrónico" type="email"
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="normal" required fullWidth label="Contraseña" type="password"
            value={password} onChange={(e) => setPassword(e.target.value)}
          />
           <TextField
            margin="normal" required fullWidth label="Confirmar Contraseña" type="password"
            value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)}
          />
          
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2, py: 1.5 }}>
            Registrarse
          </Button>

          <Grid container justifyContent="flex-end">
            <Grid>
              <MuiLink component={RouterLink} to="/login" variant="body2" color="secondary">
                ¿Ya tienes una cuenta? Inicia sesión
              </MuiLink>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default RegisterPage;