// Proxy de `yarn start:local` (solo desarrollo local; producción no lo usa): las
// APIs se piden desde Node, así que no hay CORS ni reto de Cloudflare para
// localhost. Cloudflare exige la cabecera `x-application`, que añade el proxy.
//
// /eltoque-api → API de elTOQUE. Hace falta la ruta /api/feed/posts (rama develop
// de eltoque3.0 o superior).
//   ELTOQUE_API_URL    destino (por defecto https://api.eltoque.com; p. ej. http://127.0.0.1:1338 para un Strapi local)
//   ELTOQUE_API_TOKEN  token de Strapi (opcional; el feed es público)
//
// /gaceta-api → API de gacetas y normativas (environment.local.ts `serverUrl`).
//   GACETA_API_URL     destino (por defecto https://api-gaceta.eltoque.com; p. ej. https://api-gaceta.datalis.dev)
const target = process.env.ELTOQUE_API_URL || 'https://api.eltoque.com';
const token = process.env.ELTOQUE_API_TOKEN;
const gacetaTarget = process.env.GACETA_API_URL || 'https://api-gaceta.eltoque.com';

module.exports = {
  '/eltoque-api': {
    target,
    changeOrigin: true,
    secure: true,
    pathRewrite: { '^/eltoque-api': '' },
    headers: {
      'x-application': '1',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    logLevel: 'info',
  },
  '/gaceta-api': {
    target: gacetaTarget,
    changeOrigin: true,
    secure: true,
    pathRewrite: { '^/gaceta-api': '' },
    headers: { 'x-application': '1' },
    logLevel: 'info',
  },
};
