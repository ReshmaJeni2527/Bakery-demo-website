import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Menu from "./components/Menu.jsx";
import Cart from "./components/Cart.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

const load = () => { try { return JSON.parse(localStorage.getItem("cc-cart")) || []; } catch { return []; } };

export default function App() {
  const [cart, setCart] = useState(load);
  const [open, setOpen] = useState(false);
  useEffect(() => { try { localStorage.setItem("cc-cart", JSON.stringify(cart)); } catch {} }, [cart]);

  const add = (p) => setCart((c) => c.some((i) => i.id === p.id)
    ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
    : [...c, { id: p.id, name: p.name, price: p.price, emoji: p.emoji, image: p.image, qty: 1 }]);
  const change = (id, d) => setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0));
  const remove = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const count = cart.reduce((n, i) => n + i.qty, 0);

  return (
    <>
      <Navbar count={count} onCart={() => setOpen(true)} />
      <main>
        <Hero />
        <Menu onAdd={add} />
        <About />
        <Contact />
      </main>
      <Footer />
      <Cart open={open} onClose={() => setOpen(false)} items={cart} onChange={change} onRemove={remove} onClear={() => setCart([])} />
    </>
  );
}
