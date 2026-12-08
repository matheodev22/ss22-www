-- SS22.WWW — habilita productos por encargo sin cambiar la estructura de productos.
-- Ejecutar una sola vez en Supabase SQL Editor antes de publicar productos por encargo.
alter table public.products drop constraint if exists products_stock_status_check;
alter table public.products
  add constraint products_stock_status_check
  check (stock_status in ('available', 'on_request', 'sold_out'));
