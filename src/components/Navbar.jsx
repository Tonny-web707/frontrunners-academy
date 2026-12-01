
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  GraduationCap,
  ChevronDown
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="navbar">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon">
            <GraduationCap size={27} />
          </span>

          <span className="logo-text">
            FrontRunners
            <small>ACADEMY</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>

          <a href="/#about" onClick={closeMenu}>About Us</a>

          <a href="/#academics" onClick={closeMenu}>
            Academics <ChevronDown size={14} />
          </a>

          <a href="/#admissions" onClick={closeMenu}>Admissions</a>

          <a href="/#contact" onClick={closeMenu}>Contact</a>

          <Link
            to="/dashboard"
            className="management-link"
            onClick={closeMenu}
          >
            Management
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
