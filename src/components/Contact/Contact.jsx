import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section className="contact-section" id="contact">
            <div className="container">
                <div className="section-header text-center fade-in">
                    <h2 className="section-title">Contact & Openingstijden</h2>
                    <p className="lead-text">Kom gezellig langs of neem contact met ons op.</p>
                </div>

                <div className="contact-grid slide-up">
                    <div className="contact-info">
                        <div className="info-item">
                            <MapPin className="contact-icon" />
                            <div>
                                <h3>Adres</h3>
                                <p>Karrenstraat 2</p>
                                <p>5211 EH 's-Hertogenbosch</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Phone className="contact-icon" />
                            <div>
                                <h3>Telefoon</h3>
                                <p><a href="tel:0736148900">073 614 8900</a></p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Mail className="contact-icon" />
                            <div>
                                <h3>Email</h3>
                                <p><a href="mailto:info@carras.nl">info@carras.nl</a></p>
                            </div>
                        </div>
                    </div>

                    <div className="opening-hours">
                        <div className="info-item">
                            <Clock className="contact-icon" />
                            <div>
                                <h3>Openingstijden</h3>
                                <ul className="hours-list">
                                    <li><span>Maandag:</span> <span>Gesloten</span></li>
                                    <li><span>Dinsdag:</span> <span>12:00 - 23:00</span></li>
                                    <li><span>Woensdag:</span> <span>12:00 - 23:00</span></li>
                                    <li><span>Donderdag:</span> <span>12:00 - 23:00</span></li>
                                    <li><span>Vrijdag:</span> <span>12:00 - 01:00</span></li>
                                    <li><span>Zaterdag:</span> <span>12:00 - 01:00</span></li>
                                    <li><span>Zondag:</span> <span>12:00 - 23:00</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
