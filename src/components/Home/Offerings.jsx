import React from 'react';
import { Link } from 'react-router-dom';
import { PartyPopper, Users, Utensils } from 'lucide-react';
import atmosphere2 from '../../assets/images/atmosphere2.jpg';
import food1 from '../../assets/images/food1.jpg';
import food2 from '../../assets/images/food2.jpg';
import './Offerings.css';

const Offerings = () => {
    return (
        <section className="offerings-section">
            <div className="container">
                <div className="offerings-grid">
                    {/* Groepen Card */}
                    <Link to="/groepen" className="offering-card-link">
                        <div id="groepen" className="offering-card">
                            <div className="offering-image" style={{ backgroundImage: `url(${atmosphere2})` }}>
                                <div className="offering-overlay">
                                    <Users size={48} className="offering-icon" />
                                </div>
                            </div>
                            <div className="offering-content">
                                <h3>Groepen</h3>
                                <p>Iets te vieren? Wij bieden speciale arrangementen voor groepen vanaf 10 personen.</p>
                                <span className="btn-link">Lees meer</span>
                            </div>
                        </div>
                    </Link>

                    {/* Kinderfeestjes Card */}
                    <Link to="/kinderfeestjes" className="offering-card-link">
                        <div id="kinderfeestjes" className="offering-card">
                            <div className="offering-image" style={{ backgroundImage: `url(${atmosphere2})` }}>
                                <div className="offering-overlay">
                                    <PartyPopper size={48} className="offering-icon" />
                                </div>
                            </div>
                            <div className="offering-content">
                                <h3>Kinderfeestjes</h3>
                                <p>Vier je feestje bij Carras! Speciale kindermenu's en een echt feest voor de kids.</p>
                                <span className="btn-link">Lees meer</span>
                            </div>
                        </div>
                    </Link>

                    {/* Catering Card */}
                    <Link to="/catering" className="offering-card-link">
                        <div id="catering" className="offering-card">
                            <div className="offering-image" style={{ backgroundImage: `url(${food1})` }}>
                                <div className="offering-overlay">
                                    <Utensils size={48} className="offering-icon" />
                                </div>
                            </div>
                            <div className="offering-content">
                                <h3>Catering</h3>
                                <p>Carras bij jou thuis. Van luxe hapjesschalen tot uitgebreide buffetten op locatie.</p>
                                <span className="btn-link">Lees meer</span>
                            </div>
                        </div>
                    </Link>

                    {/* Werken bij Card */}
                    <Link to="/werken-bij" className="offering-card-link">
                        <div id="werken-bij" className="offering-card">
                            <div className="offering-image" style={{ backgroundImage: `url(${food2})` }}>
                                <div className="offering-overlay">
                                    <Users size={48} className="offering-icon" />
                                </div>
                            </div>
                            <div className="offering-content">
                                <h3>Werken bij Carras</h3>
                                <p>Kom jij ons team versterken? Wij zoeken enthousiaste collega's voor bediening en keuken.</p>
                                <span className="btn-link">Lees meer</span>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Offerings;
