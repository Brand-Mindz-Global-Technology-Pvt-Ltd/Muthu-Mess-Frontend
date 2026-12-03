
import { Leaf, Truck, Search, ShoppingCart } from "lucide-react";
import Navbar from "../Navbar/Navbar";
import "./Header.css";

import logo from "../../assets/images/Muthu Mess gopuram heritage logo-1.png";

function Header() {
    return (
        <header className="site-header">
            <div className="announcement-bar">
                <div className="announcement-left">
                    <Leaf size={17} />
                    <span>Pure Vegetarian | No Onion | No Garlic</span>
                </div>

                <div className="announcement-right">
                    <Truck size={20} />
                    <span>Free Delivery Above ₹999</span>
                </div>
            </div>

            <div className="header-main">
                <div className="brand">
                    <img src={logo} alt="Muthu Mess - Taste of Tradition" className="brand-logo" />
                </div>

                <Navbar />

                <div className="header-actions">
                    <button className="header-icon" aria-label="Search">
                        <Search />
                    </button>

                    <button className="header-icon cart-button" aria-label="Shopping Cart">
                        <ShoppingCart />
                        <span className="cart-count">0</span>
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;
