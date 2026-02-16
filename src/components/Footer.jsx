import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container container">
                <div className="footer-content">
                    <div className="footer-section about">
                        <h3>ASCENCIA</h3>
                        <p>Providing world-class business education and shaping future leaders.</p>
                    </div>
                    <div className="footer-section links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-section social">
                        <h4>Follow Us</h4>
                        <p>LinkedIn | Facebook | Instagram | Twitter</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    &copy; {new Date().getFullYear()} Ascencia Business School. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
