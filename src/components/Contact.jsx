import { Phone, MessageCircle, Facebook, Instagram, MapPin, Clock } from "lucide-react";
import { SHOP } from "../config.js";
export default function Contact() {
  const tel = SHOP.phone.replace(/[^\d+]/g, "");
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="title">Visit or Call Us</h2>
        <div className="contact">
          <ul className="info">
            <li><Phone /><a href={`tel:${tel}`}>{SHOP.phone}</a></li>
            <li><MessageCircle /><a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a></li>
            <li><MapPin /><span>{SHOP.address}</span></li>
            <li><Clock /><div>{SHOP.hours.map(([d, t]) => <div key={d}><b>{d}:</b> {t}</div>)}</div></li>
            <li className="social">
              <a href={SHOP.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
              <a href={SHOP.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
              <a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a>
            </li>
          </ul>
          <iframe title="Bakery location" loading="lazy" src={`https://maps.google.com/maps?q=${encodeURIComponent(SHOP.mapQuery)}&output=embed`} />
        </div>
      </div>
    </section>
  );
}
