import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="footer" style={{ backgroundColor: '#1a1a1a', color: '#f5f5f5' }}>
      <div className="footer-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>

        {/* Company Info */}
        <div className="footer-section">
          <h3 className="footer-heading" style={{ color: '#ff6b6b', fontSize: '1.5rem', marginBottom: '1rem' }}>FoodZone</h3>
          <p className="footer-text" style={{ lineHeight: '1.6', opacity: '0.8' }}>
            Delivering culinary excellence to your doorstep with passion and precision since 2015.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="footer-section">
          <h4 className="footer-subheading" style={{ color: '#ff6b6b', marginBottom: '1rem', fontSize: '1.1rem' }}>Quick Links</h4>
          <ul className="footer-links" style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><Link to="/" className="footer-link" style={{ color: '#f5f5f5', textDecoration: 'none', transition: 'color 0.3s' }}>Home</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link to="/menu" className="footer-link" style={{ color: '#f5f5f5', textDecoration: 'none', transition: 'color 0.3s' }}>Our Menu</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link to="/about" className="footer-link" style={{ color: '#f5f5f5', textDecoration: 'none', transition: 'color 0.3s' }}>Our Story</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link to="/contact" className="footer-link" style={{ color: '#f5f5f5', textDecoration: 'none', transition: 'color 0.3s' }}>Contact Us</Link></li>
            <li style={{ marginBottom: '0.5rem' }}><Link to="/faq" className="footer-link" style={{ color: '#f5f5f5', textDecoration: 'none', transition: 'color 0.3s' }}>FAQs</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4 className="footer-subheading" style={{ color: '#ff6b6b', marginBottom: '1rem', fontSize: '1.1rem' }}>Contact Us</h4>
          <ul className="footer-links" style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}><a href="mailto:hello@foodela.com" className="footer-link" style={{ color: '#f5f5f5', textDecoration: 'none', transition: 'color 0.3s' }}>hello@foodzone.com</a></li>
            <li style={{ marginBottom: '0.5rem' }}><a href="tel:+11234567890" className="footer-link" style={{ color: '#f5f5f5', textDecoration: 'none', transition: 'color 0.3s' }}>+1 (123) 456-7890</a></li>
            <li className="footer-text" style={{ marginTop: '1rem', opacity: '0.8' }}>
              123 Palace Street, PKD
            </li>
          </ul>
        </div>

        {/* Social Icons */}
        <div className="footer-section">
          <h4 className="footer-subheading" style={{ color: '#ff6b6b', marginBottom: '1rem', fontSize: '1.1rem' }}>Join Our Community</h4>
          <div className="footer-social-icons" style={{ display: 'flex', gap: '1rem' }}>
            <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noopener noreferrer" style={{ color: '#f5f5f5', fontSize: '1.2rem', transition: 'color 0.3s' }}>
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noopener noreferrer" style={{ color: '#f5f5f5', fontSize: '1.2rem', transition: 'color 0.3s' }}>
              <FaTwitter />
            </a>
            <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer" style={{ color: '#f5f5f5', fontSize: '1.2rem', transition: 'color 0.3s' }}>
              <FaInstagram />
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" style={{ color: '#f5f5f5', fontSize: '1.2rem', transition: 'color 0.3s' }}>
              <FaLinkedinIn />
            </a>
            <a href="https://youtube.com" aria-label="YouTube" target="_blank" rel="noopener noreferrer" style={{ color: '#f5f5f5', fontSize: '1.2rem', transition: 'color 0.3s' }}>
              <FaYoutube />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Text */}
      <div className="footer-bottom" style={{ textAlign: 'center', padding: '1rem', borderTop: '1px solid #333', marginTop: '2rem' }}>
        <p style={{ margin: 0, opacity: '0.7', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} FoodZone. All rights reserved. | 
          <Link to="/privacy" className="footer-link" style={{ color: '#f5f5f5', textDecoration: 'none', margin: '0 0.5rem', transition: 'color 0.3s' }}>Privacy Policy</Link> | 
          <Link to="/terms" className="footer-link" style={{ color: '#f5f5f5', textDecoration: 'none', margin: '0 0.5rem', transition: 'color 0.3s' }}>Terms of Service</Link>
        </p>
      </div>
    </footer>
  );
}