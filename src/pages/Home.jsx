import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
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

  return <main className="store-home ss22-home-minimal">
    <section className="ss22-intro" aria-label="SS22.WWW">
      <div className="ss22-intro-video">
        <video autoPlay muted loop playsInline preload="metadata" poster="/brand-cover.svg" aria-label="Video SS22.WWW">
          <source src="/media/hero-loop.mp4" type="video/mp4" />
        </video>
        <div className="ss22-intro-dim" />
        <img className="ss22-intro-logo" src="/ss22-script-logo.png" alt="SS22" />
      </div>
      <nav className="ss22-entry-links" aria-label="Explorar tienda">
        <Link to="/tienda?tipo=stock" className="ss22-entry-pill">Stock inmediato <ArrowUpRight size={15}/></Link>
        <Link to="/tienda?tipo=encargos" className="ss22-entry-pill">Encargos <ArrowUpRight size={15}/></Link>
      </nav>
    </section>

    {latest.length > 0 && <section className="store-products container ss22-latest-minimal">
      <div className="store-section-head"><div><h2>Últimas prendas</h2></div><Link to="/tienda">Ver todo <ArrowUpRight size={15}/></Link></div>
      <div className="product-grid store-product-grid">{latest.map(p => <ProductCard key={p.id} product={p} promotions={promotions}/>)}</div>
    </section>}
  </main>;
}
