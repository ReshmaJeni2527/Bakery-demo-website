import { SHOP } from "../config.js";
export default function Footer() {
  return (
    <footer className="footer"><div className="container foot-in">
      <div className="brand"><img src="/logo.jpg" alt="" /><span>{SHOP.name}</span></div>
      <nav>{[["Home", "home"], ["Services", "services"], ["About", "about"], ["Contact", "contact"]].map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
      <small>© {new Date().getFullYear()} {SHOP.name}. Baked with love.</small>
    <h1>"Designed and Developed by Reshma M-Freelance Web Developer"</h1>
    </div></footer>
  );
}
