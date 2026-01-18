
import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaCog, FaStar, FaComment } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";
import logo from '../more_logo.png';


const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-content">
                    {/* Brand Column */}
                    <div className="footer-brand-column">
                        <div className="footer-logo">
                            <img src={logo} alt="More Classifieds" />
                        </div>
                        <p className="footer-description">
                            More Classifieds Agency is a leading digital marketing agency specializing in classified ads and business listing.
                        </p>
                        <div className="social-icons">
                            <a href="#facebook" aria-label="Facebook"><FaFacebook /></a>
                            <a href="#instagram" aria-label="Instagram"><FaInstagram /></a>
                            <a href="#twitter" aria-label="Twitter"><FaXTwitter /></a>
                            <a href="#linkedin" aria-label="LinkedIn"><FaLinkedin /></a>
                            <a href="#tiktok" aria-label="TikTok"><FaTiktok /></a>
                        </div>
                        <div className="app-buttons">
                            <button className="app-btn app-store-btn">
                                <span className="app-icon">🍎</span>
                                <div className="app-text">
                                    <span className="small-text">Available on the</span>
                                    <span className="big-text">App Store</span>
                                </div>
                            </button>
                            <button className="app-btn google-play-btn">
                                <span className="app-icon">▶️</span>
                                <div className="app-text">
                                    <span className="small-text">GET IT ON</span>
                                    <span className="big-text">Google Play</span>
                                </div>
                            </button>
                        </div>
                        <div className="copyright-section">
                            &copy;2026. More Classifieds. All rights reserved.
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="footer-links-grid">
                        <div className="footer-column">
                            <h4>Company</h4>
                            <a href="#about">About</a>
                            <a href="#team">Team</a>
                        </div>
                        <div className="footer-column">
                            <h4>Advertising</h4>
                            <a href="#tribal">Tribal Bistro</a>
                            <a href="#menswear">Menswear Collections</a>
                            <a href="#anas">Anas Viet Thobes</a>
                            <a href="#mannol">Mannol Kenya</a>
                            <a href="#brickwood">Brickwood Airbnb</a>
                            <a href="#chef">Chef Duuliye</a>
                        </div>
                        <div className="footer-column">
                            <h4>Helpful Links</h4>
                            <a href="#contact">Contact</a>
                            <a href="#faqs">FAQs</a>
                            <a href="#about-us">About Us</a>
                            <a href="#support">Support</a>
                            <a href="#subscription">Subscription Packages</a>
                        </div>
                        <div className="footer-column">
                            <h4>Legal</h4>
                            <a href="#billing">Billing Policy</a>
                            <a href="#copyright">Copyright Infringement Policy</a>
                            <a href="#terms">Terms of Use</a>
                            <a href="#antifraud">Antifraud Policy</a>
                            <a href="#privacy">Privacy Policy</a>
                        </div>
                        <div className="footer-column">
                            <h4>Our Brands</h4>
                            <a href="#classifieds">More Classifieds</a>
                            <a href="#popote">More Popote</a>
                            <a href="#hr">More HR</a>
                            <a href="#delivery">More Delivery</a>
                            <a href="#trade">Trade Portal</a>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Floating Action Buttons */}
            <div className="floating-action-buttons">
                <button className="fab-button fab-settings" aria-label="Settings">
                    <FaCog />
                </button>
                <button className="fab-button fab-star" aria-label="Star">
                    <FaStar />
                </button>
                <button className="fab-button fab-chat" aria-label="Chat">
                    <FaComment />
                </button>
            </div>
        </footer>
    );
};

export default Footer;
