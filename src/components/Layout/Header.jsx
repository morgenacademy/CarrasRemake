import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import './Header.css';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMenuDropdownOpen, setIsMenuDropdownOpen] = useState(false);
    const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <div className="logo">
                    <a href="/">CARRAS</a>
                </div>

                <nav className={`desktop-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
                    <ul>
                        <li
                            className="dropdown-item"
                            onMouseEnter={() => setIsMenuDropdownOpen(true)}
                            onMouseLeave={() => setIsMenuDropdownOpen(false)}
                        >
                            <span className="dropdown-trigger">
                                Menu <ChevronDown size={16} />
                            </span>
                            <div className={`dropdown-menu ${isMenuDropdownOpen ? 'show' : ''}`}>
                                <Link to="/lunch" onClick={() => setIsMobileMenuOpen(false)}>Lunch</Link>
                                <Link to="/borrel" onClick={() => setIsMobileMenuOpen(false)}>Borrel</Link>
                                <Link to="/tapas" onClick={() => setIsMobileMenuOpen(false)}>Tapas</Link>
                                <Link to="/catering" onClick={() => setIsMobileMenuOpen(false)}>Catering</Link>
                            </div>
                        </li>
                        <li><Link to="/agenda" onClick={() => setIsMobileMenuOpen(false)}>Agenda</Link></li>

                        <li
                            className="dropdown-item"
                            onMouseEnter={() => setIsMoreDropdownOpen(true)}
                            onMouseLeave={() => setIsMoreDropdownOpen(false)}
                        >
                            <span className="dropdown-trigger">
                                Meer Carras <ChevronDown size={16} />
                            </span>
                            <div className={`dropdown-menu ${isMoreDropdownOpen ? 'show' : ''}`}>
                                <Link to="/groepen" onClick={() => setIsMobileMenuOpen(false)}>Groepen</Link>
                                <Link to="/kinderfeestjes" onClick={() => setIsMobileMenuOpen(false)}>Kinderfeestjes</Link>
                                <Link to="/catering" onClick={() => setIsMobileMenuOpen(false)}>Catering</Link>
                                <Link to="/werken-bij" onClick={() => setIsMobileMenuOpen(false)}>Werken bij Carras</Link>
                            </div>
                        </li>

                        <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a></li>
                    </ul>
                </nav>

                <div className="header-actions">
                    <a
                        href="#ft-open"
                        className="btn btn-primary"
                    >
                        Reserveren
                    </a>
                    <a href="tel:+31736141228" className="icon-link"><Phone size={20} /></a>
                    <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
