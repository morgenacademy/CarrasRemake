import React from 'react';
import { ChevronDown } from 'lucide-react';
import heroBg from '../../assets/images/hero.jpg';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home" style={{ backgroundImage: `url(${heroBg})` }}>
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <h1 className="fade-in">CARRAS</h1>
                <p className="subtitle slide-up">Bites & Tapas</p>
                <div className="cta-group slide-up" style={{ animationDelay: '0.2s' }}>
                    <a href="#menu" className="btn btn-primary">Bekijk Menu</a>
                    <a href="#ft-open" className="btn btn-outline">Reserveren</a>
                </div>
            </div>
            <a href="#about" className="scroll-down">
                <ChevronDown size={32} />
            </a>
        </section>
    );
};

export default Hero;
