import { useState } from "react";
import ProductCard from "./ProductCard.jsx";
import { CATEGORIES, PRODUCTS } from "../data/products.js";
export default function Menu({ onAdd }) {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);
  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="title">Our Menu</h2>
        <p className="sub">Baked, brewed and made fresh today.</p>
        <div className="filters">
          {CATEGORIES.map((c) => <button key={c} className={`chip ${c === cat ? "on" : ""}`} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} />)}</div>
      </div>
    </section>
  );
}
