import { useState } from "react";
import Brand from "./Brand";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="topbar">
      <Brand />
      <button
        className="menu-toggle"
        aria-label="Abrir menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>
      <nav
        className={`nav ${menuOpen ? "is-open" : ""}`}
        aria-label="Navegação principal"
      >
        <a href="#destinos" onClick={closeMenu}>Explorar</a>
        <a href="#hospedagens" onClick={closeMenu}>Hospedagens</a>
        <a href="#experiencias" onClick={closeMenu}>Experiências</a>
        <a href="#clima" onClick={closeMenu}>Clima</a>
        <a href="#sobre" onClick={closeMenu}>Sobre</a>
      </nav>
      <a className="outline-button small" href="#planeje">
        Planeje a viagem <span>↗</span>
      </a>
    </header>
  );
}
