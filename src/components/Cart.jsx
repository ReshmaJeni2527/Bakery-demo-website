import { useState } from "react";
import { X, Plus, Minus, Trash2, MessageCircle } from "lucide-react";
import { SHOP } from "../config.js";

export default function Cart({ open, onClose, items, onChange, onRemove, onClear }) {
  const [f, setF] = useState({ name: "", phone: "", mode: "Pickup", address: "" });
  const [err, setErr] = useState("");
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const order = (e) => {
    e.preventDefault();
    if (!items.length) return setErr("Your cart is empty.");
    if (!f.name.trim()) return setErr("Please enter your name.");
    if (!/^\d{10}$/.test(f.phone.replace(/\D/g, "").slice(-10))) return setErr("Enter a valid 10-digit mobile number.");
    if (f.mode === "Delivery" && !f.address.trim()) return setErr("Please enter your delivery address.");
    setErr("");
    const lines = items.map((i, n) => `${n + 1}. ${i.name} x ${i.qty} @ ${SHOP.currency}${i.price} = ${SHOP.currency}${i.price * i.qty}`);
    const msg = [`*New Order - ${SHOP.name}*`, "", `*Name:* ${f.name.trim()}`, `*Mobile:* ${f.phone.trim()}`, `*Type:* ${f.mode}`,
      ...(f.mode === "Delivery" ? [`*Address:* ${f.address.trim()}`] : []), "", "*Items:*", ...lines, "", `*Total: ${SHOP.currency}${total}*`].join("\n");
    window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="d-head"><h2>Your Cart</h2><button className="icon-btn" onClick={onClose} aria-label="Close cart"><X /></button></div>
        <div className="d-items">
          {!items.length && <p className="empty">Your cart is empty. Add something tasty from the menu.</p>}
          {items.map((i) => (
            <div className="line" key={i.id}>
              <span className="l-emoji">{i.image ? <img src={i.image} alt="" /> : i.emoji}</span>
              <div className="l-info"><b>{i.name}</b><small>{SHOP.currency}{i.price} each</small>
                <div className="qty">
                  <button onClick={() => onChange(i.id, -1)} aria-label="Decrease"><Minus size={14} /></button>
                  <span>{i.qty}</span>
                  <button onClick={() => onChange(i.id, 1)} aria-label="Increase"><Plus size={14} /></button>
                </div></div>
              <div className="l-end"><b>{SHOP.currency}{i.price * i.qty}</b>
                <button className="icon-btn" onClick={() => onRemove(i.id)} aria-label={`Remove ${i.name}`}><Trash2 size={18} /></button></div>
            </div>
          ))}
        </div>
        <form className="d-foot" onSubmit={order}>
          <div className="sum"><span>Subtotal</span><span>{SHOP.currency}{total}</span></div>
          <div className="sum tot"><span>Total</span><span>{SHOP.currency}{total}</span></div>
          <input placeholder="Your name" value={f.name} onChange={set("name")} />
          <input placeholder="Mobile number" inputMode="numeric" value={f.phone} onChange={set("phone")} />
          <div className="modes">
            {["Pickup", "Delivery"].map((m) => <label key={m} className={f.mode === m ? "on" : ""}><input type="radio" name="mode" checked={f.mode === m} onChange={() => setF({ ...f, mode: m })} />{m}</label>)}
          </div>
          {f.mode === "Delivery" && <textarea rows="2" placeholder="Delivery address" value={f.address} onChange={set("address")} />}
          {err && <p className="err" role="alert">{err}</p>}
          <button className="btn wa" type="submit"><MessageCircle size={18} /> Order on WhatsApp</button>
          {items.length > 0 && <button type="button" className="clear" onClick={onClear}>Clear cart</button>}
        </form>
      </aside>
    </>
  );
}
