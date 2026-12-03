
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

import Header from "../../components/Header/Header";
import subscribeBanner from "../../assets/home/subscribe section.png";
import About from "../About/About";
import OurDelicacies from "../../components/OurDelicacies/OurDelicacies";
import Footer from "../../components/Footer/Footer";
import heroBanner from "../../assets/home/Golden Kolam Frames a Colorful Rangoli.png";

import "./Home.css";

function Home() {
    return (
        <>
            <Header />

            <main className="home-page">
                <section className="hero-section">
                    <div className="hero-media">
                        <img
                            src={heroBanner}
                            alt="Muthu Mess Heritage Rangoli Banner"
                            className="hero-banner-image"
                        />

                        <div className="hero-overlay"></div>

                        <button className="hero-arrow hero-arrow-left" aria-label="Previous slide">
                            <ChevronLeft />
                        </button>

                        <button className="hero-arrow hero-arrow-right" aria-label="Next slide">
                            <ChevronRight />
                        </button>

                        <div className="hero-dots">
                            <span className="active"></span>
                            <span></span>
                        </div>
                    </div>

                    <div className="hero-content">
                        <h1>
                            Authentic
                            <br />
                            <span className="hero-heading-second">
                                Agraharam Flavours
                            </span>
                        </h1>

                        <p className="hero-tagline">
                            Tradition in every bite...
                        </p>

                        <div className="hero-decoration" aria-hidden="true">
                            <span />
                            <span className="decoration-symbol">✦</span>
                            <span />
                        </div>

                        <Link to="/shop" className="hero-button">
                            Explore Our Menu
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </section>
                <OurDelicacies />

                <About />
                <section className="subscribe-section">
                    <img
                        src={subscribeBanner}
                        alt="Stay Connected"
                        className="subscribe-banner"
                    />

                    <div className="subscribe-content">
                        <div className="subscribe-text">
                            <h2>Stay Connected</h2>
                            <p>Get updates on new dishes and offers!</p>
                        </div>

                        <form className="subscribe-form">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                            />
                            <button type="submit">Subscribe</button>
                        </form>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default Home;
