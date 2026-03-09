/**
 * Configuración de API
 * En Vite, las variables de entorno usan import.meta.env.VITE_*
 * 
 * Para configurar:
 * 1. Crear archivo .env en raíz: VITE_API_URL=http://localhost:3000/api
 * 2. O cambiar directamente el valor por defecto
 */

const API_BASE_URL = 'https://reto-tecnico-backend-production-5d79.up.railway.app/api'
//const API_BASE_URL = 'http://localhost:8000/api';

export default API_BASE_URL;
