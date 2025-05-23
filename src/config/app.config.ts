export default () => ({
    clientId: process.env.TIENDANUBE_CLIENT_ID || 'tu_client_id',
    clientSecret: process.env.TIENDANUBE_CLIENT_SECRET || 'tu_client_secret',
    appSecret: process.env.TIENDANUBE_APP_SECRET || 'tu_app_secret', // Para verificar firmas de webhooks
    redirectUri: process.env.TIENDANUBE_REDIRECT_URI || 'http://tu-dominio.com/auth/callback',
    apiUrl: process.env.TIENDANUBE_API_URL || 'https://api.tiendanube.com/v1',
    apiBaseUrl: process.env.APP_BASE_URL || 'https://51e8-143-105-97-7.ngrok-free.app'
});
