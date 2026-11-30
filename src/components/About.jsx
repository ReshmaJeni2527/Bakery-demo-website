import { Wheat, Smile, HeartHandshake } from "lucide-react";
import { SHOP } from "../config.js";
const POINTS = [
  [Wheat, "Fresh and Quality", "Baked in small batches every morning with carefully chosen ingredients."],
  [Smile, "Happy Customers", "Most of our customers are regulars, and we love knowing their usual order."],
  [HeartHandshake, "Friendly Service", "A warm hello, a quick service and a seat whenever you need one."],
];
export default function About() {
  return (
    <section id="about" className="section alt">
      <div className="container about">
        <div className="about-art" aria-hidden="true"><span>🥖</span><span>🧁</span><span>🥐</span><span>🍪</span></div>
        <div>
          <h2 className="title left">About {SHOP.name}</h2>
          <p className="lead">We are a neighbourhood bakery and cafe that started with one oven and a simple idea: good food should taste like home.</p>
          <p>From soft buns and celebration cakes to hot tea and crispy snacks, everything is made fresh each day. Come in for a quick bite, order a cake for your family function, or just enjoy a cup of coffee with us.</p>
          <ul className="points">{POINTS.map(([I, t, d]) => <li key={t}><I size={26} /><div><b>{t}</b><p>{d}</p></div></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
