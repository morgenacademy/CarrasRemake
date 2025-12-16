import React from 'react';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="container footer-container">
                <div className="footer-section brand">
                    <h3>CARRAS</h3>
                    <p>Bites & Tapas in het hart van Den Bosch.</p>
                    <div className="social-links">
                        <a href="https://www.instagram.com/carrasbites/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <Instagram size={24} />
                        </a>
                        <a href="https://www.facebook.com/CarrasBitesDenBosch" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <Facebook size={24} />
                        </a>
                    </div>
                </div>

                <div className="footer-section contact">
                    <h4>Contact</h4>
                    <ul>
                        <li>
                            <MapPin size={18} />
                            <span>Karrenstraat 28-30, 5211 EH ‘s HERTOGENBOSCH</span>
                        </li>
                        <li>
                            <Phone size={18} />
                            <a href="tel:0736139011">073-6139011</a>
                        </li>
                        <li>
                            <Mail size={18} />
                            <a href="mailto:info@carras.nl">info@carras.nl</a>
                        </li>
                    </ul>
                </div>

                <div className="footer-section hours">
                    <h4>Openingstijden</h4>
                    <ul>
                        <li><span>Ma:</span> Gesloten</li>
                        <li><span>Di - Wo:</span> 16:00 - 00:00</li>
                        <li><span>Do:</span> 16:00 - 01:00</li>
                        <li><span>Vr - Za:</span> 11:00 - 01:30</li>
                        <li><span>Zo:</span> 12:00 - 00:00</li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Carras. Alle rechten voorbehouden.</p>
            </div>
        </footer>
    );
};

export default Footer;
