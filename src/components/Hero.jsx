import { SHOP } from "../config.js";
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-in">
        <div className="hero-text">
          <p className="welcome">Welcome to {SHOP.name}</p>
          <h1>Freshness in Every Bite!</h1>
          <p>Fresh tea, hot coffee, soft cakes, crispy snacks and cool beverages, made every day with care and served with a smile.</p>
          <div className="btns">
            <a href="#services" className="btn">Explore Our Menu</a>
            <a href="#contact" className="btn ghost">Visit Us</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <img src="/logo.jpg" alt="" className="hero-logo" />
          <span className="f f1">🍰</span><span className="f f2">☕</span><span className="f f3">🥐</span><span className="f f4">🍨</span>
        </div>
      </div>
      <div className="container cta">
        <h2>Craving something sweet?</h2>
        <p>Order online and pick it up fresh, or get it delivered to your door.</p>
        <a href="#services" className="btn light">Order Now</a>
      </div>
    </section>
  );
}
