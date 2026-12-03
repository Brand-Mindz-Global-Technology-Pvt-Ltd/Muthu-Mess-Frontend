
import "./About.css";
import aboutBanner from "../../assets/home/About.png";
import vegetarianIcon from "../../assets/home/promise-vegetarian.png";
import noOnionIcon from "../../assets/home/promise-no-onion.png";
import healthyIcon from "../../assets/home/promise-healthy.png";

function About() {
    return (
        <section className="about-section">
            <div className="about-banner-frame">
                <img
                    src={aboutBanner}
                    alt="About Muthu Mess"
                    className="about-banner"
                />
            </div>

            {/* ABOUT CONTENT */}
            <div className="about-copy-card">
                <div className="about-center-content">
                    <h2>About Muthu Mess</h2>
                    <div className="about-divider" aria-hidden="true" />
                    <p>
                        At Muthu Mess, we bring you the authentic taste
                        of South India with traditional recipes, pure
                        ingredients and heartfelt hospitality. Enjoy
                        wholesome meals prepared with care, keeping
                        our rich culinary heritage alive.
                    </p>
                </div>

                <div className="about-center-button">
                    Know More <span>→</span>
                </div>
            </div>

            {/* OUR PROMISE */}
            <div className="about-promise">
                <h2>Our Promise</h2>

                <p>100% Vegetarian</p>
                <p>No Onion<br />(Traditional Preparation)</p>
                <p>Pure &amp; Healthy</p>

                <div className="about-promise-mobile">
                    <div className="about-promise-row">
                        <img src={vegetarianIcon} alt="" />
                        <p>100% Vegetarian</p>
                    </div>
                    <div className="about-promise-row">
                        <img src={noOnionIcon} alt="" />
                        <p>No Onion<br />(Traditional Preparation)</p>
                    </div>
                    <div className="about-promise-row">
                        <img src={healthyIcon} alt="" />
                        <p>Pure &amp; Healthy</p>
                    </div>
                </div>
            </div>

            {/* BOTTOM FEATURES */}
            <div className="about-bottom-features">

                <div>
                    <strong>Free Delivery</strong>
                    <span>Above ₹999</span>
                </div>

                <div>
                    <strong>Secure Payments</strong>
                    <span>Shop with Confidence</span>
                </div>

                <div>
                    <strong>Dedicated Support</strong>
                    <span>We're here to help</span>
                </div>

                <div>
                    <strong>Freshly Prepared</strong>
                    <span>With Love</span>
                </div>

            </div>

        </section>
    );
}

export default About;
