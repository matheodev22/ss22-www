# SS22.WWW — actualización visual

## Qué cambió
- Nueva portada editorial adaptable a escritorio y celular.
- Dos accesos principales y diferenciados: stock inmediato y encargos.
- El acceso de stock inmediato abre el catálogo filtrado por productos disponibles.
- Navegación simplificada con enlaces directos a tienda, stock y encargos.
- Mejoras visuales en tarjetas, grillas, botones, cabecera, beneficios y pie de página.
- La portada elige aleatoriamente uno de los dos videos MP4 que ya estaban en `public/media/` al cargar.

## Qué se conservó
No se modificaron los flujos de autenticación, carrito, checkout, pedidos, Mercado Pago, Supabase ni administración.
El checkout sigue siendo accesible desde la ruta existente sin obligar a crear una cuenta.

## Videos de TikTok
La selección aleatoria actual usa los dos videos locales que ya existían en el proyecto (`public/media/video.mp4` y `public/media/nas.mp4`). No se conectó un feed automático de TikTok: para mostrar publicaciones directamente desde TikTok y rotarlas aleatoriamente hace falta una fuente de videos/URLs públicas y comprobar las restricciones del reproductor o de la API disponible.

## Ejecutar
1. Copiar las variables necesarias desde `.env.example` a `.env.local`.
2. Ejecutar `npm install`.
3. Ejecutar `npm run dev` para desarrollo o `npm run build` para compilar.

> Por seguridad, el archivo `.env.local` original no se incluye en el ZIP. Conservá tus credenciales localmente y no las publiques.
