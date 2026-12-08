# SS22.WWW · ajustes de portada y compra como invitado

## Cambios
- Se recuperaron las categorías dinámicas en la portada, con imágenes tomadas de productos publicados.
- Se ajustaron botones, tamaños, espacios y grilla móvil.
- Se agregó un bloque compacto de beneficios/promociones activas.
- El checkout permite comprar como invitado: no exige cuenta ni inicio de sesión.
- Se guardan email y teléfono del comprador. El pedido aparece en Administración y el aviso interno incluye ambos datos.
- La confirmación y las actualizaciones del pedido se envían al correo informado; si el envío de correo falla, el pedido igualmente queda guardado y se muestra el aviso correspondiente.

## Paso necesario en Supabase
Ejecutar `supabase/ss22-checkout-email-y-promociones.sql` en SQL Editor. La migración agrega los campos de email/envío y permite que `orders.user_id` sea NULL para pedidos de invitados. En una instalación nueva, `supabase/schema.sql` también ya define `user_id` como nullable.

## Correos
Para que lleguen correos reales a compradores, Vercel debe tener `RESEND_API_KEY`, `EMAIL_FROM`, `ADMIN_NOTIFICATION_EMAIL`, `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` configurados. Resend debe tener autorizado el remitente/dominio. Ver también `README-CHECKOUT-EMAIL.md`.

## Promociones
La portada muestra las promociones con `active = true` y explica que se aplican automáticamente. El sistema actual no tiene códigos de cupón ingresables ni fechas de vencimiento; el administrador activa o desactiva cada promoción desde el panel. Por eso el bloque se llama “Beneficios activos” y no inventa códigos ni fechas.

## Compra invitada
Los pedidos invitados quedan con `user_id = NULL`, pero conservan email, teléfono y datos de entrega. Administración puede verlos igual que los pedidos de clientes registrados. Los invitados no tendrán una sección de “Mis pedidos”; deben guardar el número de pedido y reciben las actualizaciones por correo.
