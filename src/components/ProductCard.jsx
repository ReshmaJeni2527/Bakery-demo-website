import { SHOP } from "../config.js";
export default function ProductCard({ p, onAdd }) {
  return (
    <article className="card">
      <div className="thumb">{p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <span role="img" aria-label={p.name}>{p.emoji}</span>}</div>
      <div className="card-body">
        <div className="row"><h3>{p.name}</h3><strong>{SHOP.currency}{p.price}</strong></div>
        <p>{p.desc}</p>
        <button className="btn sm" onClick={() => onAdd(p)}>Add to Cart</button>
      </div>
    </article>
  );
}
