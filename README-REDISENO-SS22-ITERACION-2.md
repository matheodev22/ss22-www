# SS22.WWW — ajustes de diseño y catálogo

## Qué cambia
- Se conserva la identidad de SS22 y la estructura de la tienda en español.
- Portada con video oscurecido y texto superpuesto, con botón para descubrir prendas.
- Accesos principales separados para Stock inmediato y Encargos.
- En Tienda aparecen tres filtros: Ver todo, Stock inmediato y Encargos. Los filtros de categoría de prenda siguen disponibles y se pueden combinar.
- Los productos pueden marcarse desde Administración como Stock inmediato, Por encargo o Agotado.
- Las tarjetas y fichas identifican claramente los productos por encargo.
- Se agregan microanimaciones y estados hover, respetando la preferencia de movimiento reducido del sistema.
- Los textos principales se mantienen en español.

## Activar la categoría Encargos en Supabase
Antes de publicar productos por encargo, ejecutar una vez el archivo:

`supabase/encargos-stock-inmediato.sql`

Se puede ejecutar desde Supabase → SQL Editor. Esto amplía los valores permitidos de `products.stock_status` para aceptar `on_request`. No elimina ni modifica productos existentes.

Luego, desde Administración, editar una prenda y elegir:
- **Stock inmediato**: producto disponible para compra directa.
- **Por encargo**: aparece al filtrar Encargos.
- **Agotado / sin stock**: no se ofrece como disponible.

Los productos nuevos siguen siendo Stock inmediato por defecto.

## Configuración y publicación
- Se incluye `.env.example` como referencia.
- No se incluye `.env.local` para no distribuir credenciales privadas. Conservar el archivo de entorno original en el equipo y en el proveedor de hosting.
- Instalar dependencias con `npm ci` y ejecutar `npm run build` antes de publicar.
