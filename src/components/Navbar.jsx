import { useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { SHOP } from "../config.js";

const LINKS = [["Home", "home"], ["Services", "services"], ["About", "about"], ["Contact", "contact"]];

export default function Navbar({ count, onCart }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="container nav-in">
        <a href="#home" className="brand"><img src="/logo.jpg" alt={`${SHOP.name} logo`} /><span>{SHOP.name}</span></a>
        <nav className={`links ${open ? "show" : ""}`}>
          {LINKS.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={onCart} aria-label="Open cart"><ShoppingBag size={22} />{count > 0 && <b className="badge">{count}</b>}</button>
          <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
      </div>
    </header>
  );
}
