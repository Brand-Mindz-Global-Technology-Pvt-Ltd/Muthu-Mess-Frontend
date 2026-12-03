
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import "./Navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="main-navbar">
            <button
                className="mobile-menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
            >
                {menuOpen ? <X /> : <Menu />}
            </button>

            <div className={`nav-links ${menuOpen ? "active" : ""}`}>
                <Link to="/" className="active-link" onClick={closeMenu}>Home</Link>
                <Link to="/about" onClick={closeMenu}>About Us</Link>
                <Link to="/shop" onClick={closeMenu}>
                    Shop <ChevronDown size={13} />
                </Link>
                <Link to="/my-account" onClick={closeMenu}>
                    My Account <ChevronDown size={13} />
                </Link>
                <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
            </div>
        </nav>
    );
}

export default Navbar;
