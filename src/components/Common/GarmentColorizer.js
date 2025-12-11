import React from 'react';
import { Box } from '@mui/material';

/**
 * Componente de Colorización CSS (Sin Canvas/CORS)
 * 
 * Usa `mix-blend-mode: color` que es ideal para este caso:
 * - Fondo Blanco (Luminosidad 100%) -> Se mantiene Blanco.
 * - Prenda (Con color/sombra) -> Adopta el MATIZ (Hue) del color seleccionado.
 * - Sombras -> Se preservan por la Luminosidad original.
 */
const GarmentColorizer = ({ imageUrl, color, width = 500, height = 500 }) => {

    if (!imageUrl) return null;

    return (
        <Box
            sx={{
                position: 'relative',
                width: width,
                height: height,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden', // Asegura que nada salga del contenedor
                bgcolor: '#fff' // Fondo base blanco
            }}
        >
            {/* 1. Imagen Original */}
            <Box
                component="img"
                src={imageUrl}
                alt="Producto"
                sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                    // Opcional: Aumentar contraste si la prenda es muy oscura
                    // filter: 'contrast(1.1)' 
                }}
            />

            {/* 2. Capa de Color (Solo afecta donde hay "color" en la imagen base) */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: color,
                    mixBlendMode: 'color', // ✨ LA MAGIA: Colorea la prenda, ignora el blanco
                    pointerEvents: 'none', // Permite clicks a través (si fuera necesario)
                }}
            />

            {/* 3. Capa de "Multiplicar" suave (Opcional) 
          Ayuda a que el color se vea más "realista" y no tan lavado, 
          pero con opacidad baja para no manchar el fondo. 
      */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: color,
                    mixBlendMode: 'multiply',
                    opacity: 0.2, // Sutil, solo para dar cuerpo
                    pointerEvents: 'none',
                }}
            />
        </Box>
    );
};

export default GarmentColorizer;
