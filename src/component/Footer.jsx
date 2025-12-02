import React from 'react';
import { 
  FaFacebook, FaTwitter, FaInstagram, FaPinterest, 
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaHeart, 
  FaPaw, FaShieldAlt, FaCreditCard, FaShippingFast 
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Main Footer Content */}
      <div className="footer-content">
        
        {/* Company Info Section */}
        <div className="footer-section">
          <div className="footer-brand">
            <FaPaw className="footer-logo" />
            <h3 className="footer-title">Pupp's Pet Care</h3>
          </div>
          <p className="footer-description">
            Your trusted partner in pet wellness. Providing exceptional care, 
            products, and services for your furry family members since 2020.
          </p>
          <div className="trust-badges">
            <span className="trust-badge">
              <FaShieldAlt /> SSL Secured
            </span>
            <span className="trust-badge">
              <FaCreditCard /> Secure Payments
            </span>
            <span className="trust-badge">
              <FaShippingFast /> Free Shipping
            </span>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="footer-section">
          <h4 className="section-title">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="/home">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Our Services</a></li>
            <li><a href="/dashing">Dashboard</a></li>
            <li><a href="/services/age-calculator">Age Calculator</a></li>
            <li><a href="/services/weight-checker">Weight Checker</a></li>
            <li><a href="/services/recipe-generator">Recipe Generator</a></li>
          </ul>
        </div>

        {/* Contact Info Section */}
        <div className="footer-section">
          <h4 className="section-title">Contact Us</h4>
          <ul className="contact-info">
            <li>
              <FaMapMarkerAlt className="contact-icon" />
              <span>123 Pet Street, Animal City, PC 12345</span>
            </li>
            <li>
              <FaPhone className="contact-icon" />
              <span>+1 (555) 123-PETS</span>
            </li>
            <li>
              <FaEnvelope className="contact-icon" />
              <span>support@puppspetcare.com</span>
            </li>
            <li>
              <FaEnvelope className="contact-icon" />
              <span>emergency@puppspetcare.com</span>
            </li>
          </ul>
          
          <div className="business-hours">
            <h5>Business Hours</h5>
            <p>Mon-Fri: 9AM - 8PM</p>
            <p>Sat-Sun: 10AM - 6PM</p>
            <p>Emergency: 24/7</p>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="footer-section">
          <h4 className="section-title">Stay Updated</h4>
          <p className="newsletter-text">
            Subscribe to our newsletter for pet care tips and exclusive offers!
          </p>
          <form className="newsletter-form">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-btn">
              Subscribe
            </button>
          </form>
          
          <div className="social-links">
            <h5>Follow Us</h5>
            <div className="social-icons">
              <a href="#" aria-label="Facebook" className="social-icon">
                <FaFacebook />
              </a>
              <a href="#" aria-label="Twitter" className="social-icon">
                <FaTwitter />
              </a>
              <a href="#" aria-label="Instagram" className="social-icon">
                <FaInstagram />
              </a>
              <a href="#" aria-label="Pinterest" className="social-icon">
                <FaPinterest />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Section */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <div className="copyright">
            <p>
              © {currentYear} Pupp's Pet Care. All Rights Reserved. 
              Made with <FaHeart className="heart-icon" /> for pets everywhere.
            </p>
          </div>
          
          <div className="legal-links">
            <a href="/privacy-policy">Privacy Policy</a>
            <span className="separator">|</span>
            <a href="/terms-of-service">Terms of Service</a>
            <span className="separator">|</span>
            <a href="/cookie-policy">Cookie Policy</a>
            <span className="separator">|</span>
            <a href="/sitemap">Sitemap</a>
          </div>
          
          <div className="payment-methods">
            <span className="payment-text">Accepted Payments:</span>
            <div className="payment-icons">
              <span className="payment-icon">💳</span>
              <span className="payment-icon">🛡️</span>
              <span className="payment-icon">💰</span>
              <span className="payment-icon">🏦</span>
            </div>
          </div>
        </div>
        
        {/* Accreditation Badges */}
        <div className="accreditations">
          <span className="accreditation-badge">🐾 Certified Pet Care</span>
          <span className="accreditation-badge">⭐ BBB Accredited</span>
          <span className="accreditation-badge">🏆 Vet Approved</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;