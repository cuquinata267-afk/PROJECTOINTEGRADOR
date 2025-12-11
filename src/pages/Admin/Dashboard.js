import React, { useEffect, useState } from 'react';
import {
    Grid, Paper, Typography, Box, CircularProgress,
    Divider, List, ListItem, ListItemText, ListItemAvatar,
    Avatar, Alert, AlertTitle
} from '@mui/material';
import {
    AttachMoney, ShoppingBag, People, Inventory,
    TrendingUp, Warning, CheckCircle, Settings, AccessTime
} from '@mui/icons-material';
import axiosClient from '../../api/axiosClient';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer
} from 'recharts';

const StatCard = ({ title, value, icon, color }) => (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
            <Box sx={{ bgcolor: `${color}.50`, p: 1.5, borderRadius: 2, color: `${color}.main` }}>{icon}</Box>
            {/* Indicador visual pequeño */}
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 'bold', bgcolor: '#f5f5f5', px: 1, py: 0.5, borderRadius: 1 }}>
                Total
            </Typography>
        </Box>
        <Box>
            <Typography variant="h4" fontWeight="800" color="text.primary" mb={0.5}>{value}</Typography>
            <Typography variant="body2" color="text.secondary" fontWeight="600">{title}</Typography>
        </Box>
    </Paper>
);

const Dashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axiosClient.get('/admin/stats')
            .then(res => { setData(res.data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', height: '80vh', alignItems: 'center' }}><CircularProgress /></Box>;
    if (!data) return <Typography>Sin datos.</Typography>;

    const { kpi, chart, top_productos, stock_bajo, ultimos_pedidos } = data;

    return (
        <Box pb={5}>
            <Box mb={4}>
                <Typography variant="h4" color="primary.main" fontWeight="bold">Dashboard</Typography>
                <Typography variant="body1" color="text.secondary">Resumen general de producción.</Typography>
            </Box>

            {/* --- NIVEL 1: KPIs (4 columnas en PC) --- */}
            <Grid container spacing={3} mb={4}>
                <Grid size={{ xs: 12, sm: 6, lg: 3, xl: 3 }}>
                    <StatCard title="Ingresos Reales" value={`${kpi.ingresos} Bs`} icon={<AttachMoney fontSize="large" />} color="success" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3, xl: 3 }}>
                    <StatCard title="Pedidos Totales" value={kpi.total_pedidos} icon={<ShoppingBag fontSize="large" />} color="primary" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3, xl: 3 }}>
                    <StatCard title="En Producción" value={kpi.en_produccion} icon={<Settings fontSize="large" />} color="warning" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3, xl: 3 }}>
                    <StatCard title="Pendientes" value={kpi.pendientes} icon={<AccessTime fontSize="large" />} color="error" />
                </Grid>
            </Grid>

            {/* --- NIVEL 2: GRÁFICO (2/3 de pantalla) y TOP VENTAS (1/3) --- */}
            <Grid container spacing={3}>

                {/* Gráfico */}
                <Grid size={{ xs: 12, lg: 8, xl: 9 }}>
                    <Paper sx={{ p: 4, borderRadius: 3, height: 450, boxShadow: '0px 4px 20px rgba(0,0,0,0.05)' }}>
                        <Typography variant="h6" fontWeight="bold" mb={3} display="flex" alignItems="center" gap={1}>
                            <TrendingUp /> Ingresos (Última Semana)
                        </Typography>
                        <ResponsiveContainer width="100%" height={350}>
                            <AreaChart data={chart}>
                                <defs>
                                    <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1A3D64" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#1A3D64" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Area type="monotone" dataKey="ingresos" stroke="#1A3D64" strokeWidth={3} fillOpacity={1} fill="url(#colorIngresos)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                {/* Top Productos / Alertas */}
                <Grid size={{ xs: 12, lg: 4, xl: 3 }}>
                    <Paper sx={{ p: 3, borderRadius: 3, height: 450, overflowY: 'auto', mb: 3, boxShadow: '0px 4px 20px rgba(0,0,0,0.05)' }}>
                        <Typography variant="h6" fontWeight="bold" mb={2} display="flex" alignItems="center" gap={1}>
                            <CheckCircle color="secondary" /> Top Ventas
                        </Typography>
                        <List>
                            {top_productos.length === 0 ? (
                                <Typography mt={2} align="center" color="text.secondary">Sin datos.</Typography>
                            ) : (
                                top_productos.map((prod, index) => (
                                    <React.Fragment key={index}>
                                        <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                                            <ListItemAvatar>
                                                <Avatar sx={{ bgcolor: index === 0 ? '#FFD700' : 'secondary.main', color: index === 0 ? '#000' : '#fff', fontWeight: 'bold' }}>
                                                    {index + 1}
                                                </Avatar>
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={prod.modelo_nombre}
                                                secondary={`${prod.total_vendido} unidades vendidas`}
                                                primaryTypographyProps={{ fontWeight: 'bold', color: 'text.primary' }}
                                            />
                                        </ListItem>
                                        <Divider variant="inset" component="li" />
                                    </React.Fragment>
                                ))
                            )}
                        </List>
                    </Paper>
                </Grid>

                {/* Alertas de Stock (Debajo o al lado si es pantalla muy ancha) */}
                <Grid size={{ xs: 12 }}>
                    <Paper sx={{ p: 3, borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight="bold" mb={2} display="flex" alignItems="center" gap={1}>
                            <Warning color="warning" /> Alertas de Inventario
                        </Typography>
                        <Grid container spacing={2}>
                            {stock_bajo.length === 0 ? (
                                <Grid size={{ xs: 12 }}>
                                    <Box textAlign="center" py={2} bgcolor="#f9f9f9" borderRadius={2}>
                                        <Inventory color="success" sx={{ fontSize: 40, mb: 1 }} />
                                        <Typography color="text.secondary">Todo el inventario está saludable.</Typography>
                                    </Box>
                                </Grid>
                            ) : (
                                stock_bajo.map(mat => (
                                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={mat.id}>
                                        <Alert severity="warning" variant="outlined">
                                            <AlertTitle>{mat.nombre}</AlertTitle>
                                            Stock crítico: <strong>{mat.stock_actual} unidades</strong>
                                        </Alert>
                                    </Grid>
                                ))
                            )}
                        </Grid>
                    </Paper>
                </Grid>

            </Grid>
        </Box>
    );
};

export default Dashboard;