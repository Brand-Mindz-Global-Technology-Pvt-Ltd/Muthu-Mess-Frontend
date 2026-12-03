
import "./OurDelicacies.css";
import { ShoppingCart } from "lucide-react";
import meals from "../../assets/home/Meals.png";
import tiffin from "../../assets/home/Tiffin Items.png";
import beverages from "../../assets/home/Beverages.png";
import sweets from "../../assets/home/Sweets.png";
import snacks from "../../assets/home/Snackss.png";
import rice from "../../assets/home/Rice Varities.png";

import curdRice from "../../assets/home/Curd Rice.png";
import sambarRice from "../../assets/home/Sambar Rice.png";
import venPongal from "../../assets/home/Venn Pongal.png";
import filterCoffee from "../../assets/home/Filter Coffee.png";
import kesari from "../../assets/home/Kesari.png";

import delicaciesBanner from "../../assets/home/Ivory Kolam Culinary Showcase.png";

const delicacies = [
    { name: "Meals", image: meals },
    { name: "Tiffin Items", image: tiffin },
    { name: "Rice Varieties", image: rice },
    { name: "Snacks", image: snacks },
    { name: "Sweets", image: sweets },
    { name: "Beverages", image: beverages },
];

const specials = [
    { name: "Sambar Rice", image: sambarRice, price: "₹120" },
    { name: "Curd Rice", image: curdRice, price: "₹100" },
    { name: "Ven Pongal", image: venPongal, price: "₹130" },
    { name: "Filter Coffee", image: filterCoffee, price: "₹30" },
    { name: "Kesari", image: kesari, price: "₹50" },
];

function OurDelicacies() {
    return (
        <section className="our-delicacies">
            <div className="delicacies-banner-wrapper">

                <img
                    src={delicaciesBanner}
                    alt="Our Delicacies"
                    className="delicacies-banner"
                />

                <h2 className="delicacies-main-title">
                    Our Delicacies
                </h2>

                <div className="delicacies-grid">
                    {delicacies.map((item) => (
                        <div
                            className={`delicacy-card ${item.name === "Snacks" ? "snacks-card" : ""
                                }`}
                            key={item.name}
                        >
                            <img src={item.image} alt={item.name} />
                            <h3>{item.name}</h3>
                        </div>
                    ))}
                </div>

                <h2 className="specials-title">
                    Featured Products
                </h2>

                <div className="specials-grid">
                    {specials.map((item) => (
                        <div className="special-card" key={item.name}>
                            <div className="special-image-wrap">
                                <img src={item.image} alt={item.name} />
                            </div>

                            <h3>{item.name}</h3>

                            <p className="special-price">
                                {item.price}
                            </p>

                            <button className="add-cart-btn" type="button">
                                <ShoppingCart size={14} strokeWidth={2} />
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default OurDelicacies;
