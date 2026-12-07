# AURAH — Notas del Desierto · sitio web

Sitio de aurahnotasdeldesierto.com.ar, migrado desde el hosting de ChatGPT (versión publicada v43) a Cloudflare Workers.

## Estructura
- `public/` — todo el sitio estático: páginas, catálogo (`catalog.js`), stock físico (`inventory.js`), estilos e imágenes.
- `src/worker.js` — rutas dinámicas: `/reservar/`, `/reserva-recibida/` y el panel `/gestion-aurah/`.
- `migrations/` — tabla de reservas de la base D1.
- `wrangler.toml` — configuración de Cloudflare.

## Cambios respecto de la versión de ChatGPT
- Los archivos se sirven como estáticos de Cloudflare en lugar de ir embebidos en el servidor.
- El panel `/gestion-aurah/` ya no usa el ingreso con ChatGPT: lo protege Cloudflare Access: el Worker verifica el token firmado de Access y solo abre para `ADMIN_EMAIL`. Sin `ACCESS_TEAM_DOMAIN` y `ACCESS_AUD` configurados, queda cerrado.
- No se modificó ningún texto, precio ni ficha del sitio.

## Puesta en marcha (una sola vez)
1. Cloudflare → Workers & Pages → crear una base D1 llamada `aurah-reservas` y copiar su ID en `wrangler.toml`.
2. Cloudflare → Workers & Pages → Create → importar este repositorio de GitHub (Workers Builds). Comando de deploy: `npx wrangler deploy`.
3. Ejecutar la migración de la tabla de reservas (D1 → Console, pegando `migrations/0000_reservas.sql`).
4. Zero Trust → Access → proteger `aurahnotasdeldesierto.com.ar/gestion-aurah/*` permitiendo solo el mail administrador.
5. Probar en la dirección `*.workers.dev`; recién después agregar el dominio en Cloudflare y cambiar los DNS en NIC Argentina.
