import React from 'react';
import { Link } from 'react-router-dom';
import atmosphere1 from '../../assets/images/atmosphere1.jpg';
import atmosphere2 from '../../assets/images/atmosphere2.jpg';
import food1 from '../../assets/images/food1.jpg';
import food2 from '../../assets/images/food2.jpg';
import groepenHero from '../../assets/images/groepen_hero.jpg';
import './AboutPreview.css';

const AboutPreview = () => {
    return (
        <section className="about-preview" id="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-content">
                        <h2 className="section-title">Over Carras</h2>
                        <p className="lead-text">
                            Een begrip in Den Bosch. Waar smaak en sfeer samenkomen.
                        </p>
                        <div className="text-columns">
                            <p>
                                Bij Carras draait alles om genieten. Van verfijnde pintxos tot uitgebreide tapasplanken,
                                onze keuken brengt de authentieke smaken van de Middellandse Zee naar het hart van Den Bosch.
                            </p>
                            <p>
                                Of je nu komt voor een snelle bite aan de bar of een avondvullend diner,
                                wij zorgen voor een onvergetelijke ervaring met de beste wijnen en cocktails.
                            </p>
                        </div>
                    </div>
                    <div className="about-images">
                        <img src={atmosphere1} alt="Sfeer bij Carras" className="about-img img-1" />
                        <img src={atmosphere2} alt="Interieur Carras" className="about-img img-2" />
                    </div>
                </div>

                {/* Navigation Grid */}
                <div className="nav-grid">
                    <Link to="/lunch" className="nav-card">
                        <div className="nav-card-bg" style={{ backgroundImage: `url(${food1})` }}></div>
                        <div className="nav-card-overlay"></div>
                        <span className="nav-card-title">Lunch</span>
                    </Link>
                    <Link to="/borrel" className="nav-card">
                        <div className="nav-card-bg" style={{ backgroundImage: `url(${atmosphere1})` }}></div>
                        <div className="nav-card-overlay"></div>
                        <span className="nav-card-title">Borrel</span>
                    </Link>
                    <Link to="/tapas" className="nav-card">
                        <div className="nav-card-bg" style={{ backgroundImage: `url(${food2})` }}></div>
                        <div className="nav-card-overlay"></div>
                        <span className="nav-card-title">Tapas</span>
                    </Link>
                    <Link to="/catering" className="nav-card">
                        <div className="nav-card-bg" style={{ backgroundImage: `url(${groepenHero})` }}></div>
                        <div className="nav-card-overlay"></div>
                        <span className="nav-card-title">Catering</span>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default AboutPreview;
