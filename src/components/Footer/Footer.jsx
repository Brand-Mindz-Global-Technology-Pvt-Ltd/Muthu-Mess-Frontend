
import { Link } from "react-router-dom";
import "./Footer.css";
import footerBanner from "../../assets/home/Footer.png";
import logo from "../../assets/images/Muthu Mess gopuram heritage logo-1.png";

function Footer() {
    return (
        <footer className="site-footer">

            <img
                src={footerBanner}
                alt="Muthu Mess Footer"
                className="footer-banner"
            />

            <div className="footer-content">

                <div className="footer-logo" role="img" aria-label="Muthu Mess temple emblem">
                    <img src={logo} alt="" />
                </div>

                <div className="footer-brand">
                    <h2>Muthu Mess</h2>
                    <p>Traditional Taste, Timeless Tradition</p>
                </div>

                <nav className="footer-links">
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/account">My Account</Link>
                    <Link to="/privacy-policy">Privacy Policy</Link>
                    <Link to="/terms">Terms &amp; Conditions</Link>
                    <Link to="/refund-policy">Refund Policy</Link>
                    <Link to="/contact">Contact Us</Link>
                </nav>

                <p className="footer-copyright">
                    © 2026 Muthu Mess. All rights reserved.
                </p>

            </div>

        </footer>
    );
}

export default Footer;
