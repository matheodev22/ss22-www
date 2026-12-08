import { Link } from "react-router-dom";
import { ArrowUpRight, Tag } from "lucide-react";
import { useEffect, useState } from "react";
import { getProducts } from "../lib/products";
import ProductCard from "../components/ProductCard";
import { getActivePromotions } from "../lib/promotions";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [promotions, setPromotions] = useState([]);
  useEffect(() => {
    getProducts().then(setProducts).catch(console.error);
    getActivePromotions().then(setPromotions).catch(() => setPromotions([]));
  }, []);
  const latest = products.slice(0, 4);
  const categories = [...new Set(products.map(p => p.category).filter(Boolean))].slice(0, 6);
  const categoryProducts = categories.map(category => ({ category, product: products.find(p => p.category === category && p.image_url) })).filter(x => x.product);

  return <main className="store-home ss22-home-minimal">
    <section className="ss22-intro" aria-label="SS22.WWW">
      <div className="ss22-intro-video">
        <video autoPlay muted loop playsInline preload="metadata" poster="/brand-cover.svg" aria-label="Video SS22.WWW">
          <source src="/media/hero-loop.mp4" type="video/mp4" />
        </video>
        <div className="ss22-intro-dim" />
        <img className="ss22-intro-logo" src="/ss22-script-logo.png" alt="SS22" />
      </div>
      <nav className="ss22-entry-links" aria-label="Elegir tipo de compra">
        <Link to="/tienda?tipo=stock" className="ss22-entry-pill">Stock inmediato <ArrowUpRight size={15}/></Link>
        <Link to="/tienda?tipo=encargos" className="ss22-entry-pill">Encargos <ArrowUpRight size={15}/></Link>
      </nav>
    </section>

    {categoryProducts.length > 0 && <section className="store-categories container ss22-home-categories">
      <div className="store-section-head"><div><h2>Categorías</h2></div><Link to="/tienda">Ver tienda <ArrowUpRight size={15}/></Link></div>
      <div className="category-tiles">{categoryProducts.map(({category, product}, i) => <Link key={category} to={`/tienda?categoria=${encodeURIComponent(category)}`} className={`category-tile category-tile-${i % 3}`}><img loading="lazy" src={product.image_url} alt={category}/><span>{category}<ArrowUpRight size={16}/></span></Link>)}</div>
    </section>}

    {promotions.length > 0 && <section className="ss22-active-promos container" aria-label="Promociones activas">
      <div className="ss22-promo-heading"><Tag size={17}/><h2>Beneficios activos</h2></div>
      <div className="ss22-promo-list">{promotions.map(p => <article className="ss22-promo-chip" key={p.id}><strong>{p.name || (p.discount_percent ? `${p.discount_percent}% OFF` : "Beneficio SS22")}</strong><span>{[Number(p.discount_percent) > 0 ? `${Number(p.discount_percent)}% OFF` : "", p.free_shipping ? "Envío gratis" : "", p.target_type === "all" ? "En toda la tienda" : p.target_type === "category" ? `En ${p.target_value}` : "En prendas seleccionadas"].filter(Boolean).join(" · ")}</span><small>Se aplica automáticamente</small></article>)}</div>
    </section>}

    {latest.length > 0 && <section className="store-products container ss22-latest-minimal">
      <div className="store-section-head"><div><h2>Últimas prendas</h2></div><Link to="/tienda">Ver todo <ArrowUpRight size={15}/></Link></div>
      <div className="product-grid store-product-grid">{latest.map(p => <ProductCard key={p.id} product={p} promotions={promotions}/>)}</div>
    </section>}
  </main>;
}
