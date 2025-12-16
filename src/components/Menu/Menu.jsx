import React from 'react';
import { Link } from 'react-router-dom';
import { PartyPopper } from 'lucide-react';
import food1 from '../../assets/images/food1.jpg';
import food2 from '../../assets/images/food2.jpg';
import atmosphere1 from '../../assets/images/atmosphere1.jpg';
import './Menu.css';

const Menu = () => {
    return (
        <section className="menu-page" id="menu">
            <div className="container">
                <div className="menu-intro text-center fade-in">
                    <h2 className="section-title">Onze Kaart</h2>
                    <p className="lead-text">Bekijk onze menukaarten.</p>
                </div>

                <div className="menu-buttons-container slide-up">
                    <Link to="/lunch" className="menu-card-link">
                        <div className="menu-card-content" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url(${food1})` }}>
                            <h3>Lunch</h3>
                            <p className="card-desc">Heerlijk belegde broodjes, salades en warme lunchgerechten.</p>
                            <span className="link-text">Bekijk kaart</span>
                        </div>
                    </Link>

                    <Link to="/borrel" className="menu-card-link">
                        <div className="menu-card-content" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url(${atmosphere1})` }}>
                            <h3>Borrel</h3>
                            <p className="card-desc">Gezellig borrelen met onze bites.</p>
                            <span className="link-text">Bekijk kaart</span>
                        </div>
                    </Link>

                    <Link to="/tapas" className="menu-card-link">
                        <div className="menu-card-content" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url(${food2})` }}>
                            <h3>Tapas</h3>
                            <p className="card-desc">Onbeperkt genieten van onze heerlijke tapas en bites.</p>
                            <span className="link-text">Bekijk kaart</span>
                        </div>
                    </Link>






                </div>
            </div>
        </section>
    );
};

export default Menu;
