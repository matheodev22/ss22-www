import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../lib/products";
import { getActivePromotions, getProductOffer } from "../lib/promotions";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(searchParams.get("categoria") || "Todos");
  const [availabilityType, setAvailabilityType] = useState(searchParams.get("tipo") || (searchParams.get("disponibles") === "1" ? "stock" : "todos"));
  const [sortOrder, setSortOrder] = useState("price-desc");
  const [error, setError] = useState("");
  useEffect(() => { getProducts().then(setProducts).catch(e => setError(e.message)); getActivePromotions().then(setPromotions).catch(() => setPromotions([])); }, []);
  useEffect(() => { setCategory(searchParams.get("categoria") || "Todos"); setAvailabilityType(searchParams.get("tipo") || (searchParams.get("disponibles") === "1" ? "stock" : "todos")); }, [searchParams]);
  const categories = ["Todos", ...new Set(products.map(p => p.category).filter(Boolean))];
  const filtered = useMemo(() => {
    const result = products.filter(p =>
      (category === "Todos" || p.category === category) &&
      (availabilityType === "todos" || (availabilityType === "stock" ? p.stock_status !== "sold_out" && p.stock_status !== "on_request" : p.stock_status === "on_request")) &&
      `${p.name} ${p.category || ""}`.toLowerCase().includes(query.toLowerCase().trim())
    );
    const priceOf = (product) => {
      const offer = getProductOffer(product, promotions);
      return Number(offer.price ?? product.price ?? 0);
    };
    if (sortOrder === "price-desc") result.sort((a, b) => priceOf(b) - priceOf(a));
    if (sortOrder === "price-asc") result.sort((a, b) => priceOf(a) - priceOf(b));
    if (sortOrder === "newest") result.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    return result;
  }, [products, promotions, category, query, availabilityType, sortOrder]);
  return <main className="page container">
    <div className="page-title shop-page-title"><p className="eyebrow">SS22.WWW / CATÁLOGO</p><h1>{availabilityType === "stock" ? <>Stock inmediato<span>.</span></> : availabilityType === "encargos" ? <>Encargos<span>.</span></> : <>La tienda<span>.</span></>}</h1><p>{availabilityType === "stock" ? "Prendas disponibles para comprar ahora." : availabilityType === "encargos" ? "Prendas disponibles por pedido. Consultá cada publicación." : "Encontrá prendas disponibles y productos por encargo en un solo lugar."}</p></div>
    <div className="shop-type-tabs" role="tablist" aria-label="Tipo de producto">
      {[{id:"todos",label:"Ver todo"},{id:"stock",label:"Stock inmediato"},{id:"encargos",label:"Encargos"}].map(item => <button key={item.id} type="button" role="tab" aria-selected={availabilityType === item.id} className={availabilityType === item.id ? "active" : ""} onClick={() => { setAvailabilityType(item.id); const next = {}; if (item.id !== "todos") next.tipo = item.id; if (category !== "Todos") next.categoria = category; setSearchParams(next); }}><span>{item.label}</span></button>)}
    </div>
    <div className="shop-tools">
      <label className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar prendas..."/></label>
      <div className="category-tabs">{categories.map(c => <button key={c} className={category === c ? "active" : ""} onClick={() => { setCategory(c); const next = {}; if (availabilityType !== "todos") next.tipo = availabilityType; if (c !== "Todos") next.categoria = c; setSearchParams(next); }}>{c}</button>)}</div>
    </div>
    <div className="shop-filter-row">
      <span className="shop-results-count">{filtered.length} {filtered.length === 1 ? "prenda" : "prendas"}</span>
      <label className="sort-filter"><SlidersHorizontal size={15}/><span>Precio y orden:</span>
        <select value={sortOrder} onChange={e => setSortOrder(e.target.value)} aria-label="Ordenar productos">
          <option value="newest">Más recientes</option>
          <option value="price-desc">Precio: de mayor a menor</option>
          <option value="price-asc">Precio: de menor a mayor</option>
        </select>
      </label>
    </div>
    {error && <p className="notice">{error}</p>}
    <div className="product-grid">{filtered.map(p => <ProductCard key={p.id} product={p} promotions={promotions}/>)}</div>
    {!filtered.length && <div className="empty-state"><h2>No encontramos prendas.</h2><p>{availabilityType === "stock" ? "No hay prendas disponibles con estos filtros." : availabilityType === "encargos" ? "No hay encargos publicados con estos filtros." : "Probá cambiar la búsqueda o la categoría."}</p></div>}
  </main>;
}
