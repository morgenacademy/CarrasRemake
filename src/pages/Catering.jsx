import React from 'react';
import './Pages.css';
import './Catering.css';
import CateringForm from '../components/Contact/CateringForm';
// ... (imports)

// ... (inside component)

import PageHeader from '../components/PageHeader';
import ContentBlock from '../components/ContentBlock';

// Images
import heroImage from '../assets/images/food1.jpg'; // Placeholder for Koude Schotel
import klassiekImage from '../assets/images/food2.jpg'; // Placeholder for Klassiek
import luxeImage from '../assets/images/atmosphere1.jpg'; // Placeholder for Luxe
import italiaansImage from '../assets/images/atmosphere2.jpg'; // Placeholder for Italiaans
import spaansImage from '../assets/images/hero.jpg'; // Placeholder for Spaans

const Catering = () => {
    return (
        <div className="page-section fade-in">
            <div className="container">
                <PageHeader
                    title="Onze buffetten"
                    intro="Cateringservice Den Bosch"
                />

                <div className="page-content">
                    {/* Intro Section */}
                    <ContentBlock
                        image={heroImage}
                        imageAlt="Koude Schotel - cateringservice Den Bosch - buffet"
                        title="Feestje Thuis? Wij Regelen het!"
                    >
                        <h3>Cateringservice Den Bosch – Geniet van heerlijke buffetten op maat</h3>
                        <p>
                            Bij <strong>Carras Bites</strong> geniet je niet alleen van verrukkelijke gerechten in ons sfeervolle restaurant, maar ook van onze uitgebreide <strong>cateringservice in Den Bosch</strong>! Wij verzorgen smaakvolle buffetten voor elke gelegenheid, volledig afgestemd op jouw wensen.
                        </p>
                        <p>
                            Op onze website vind je een breed aanbod aan zorgvuldig samengestelde buffetten. Wil je een buffet aanpassen of heb je specifieke wensen? Geen probleem, wij stellen graag een maatwerkbuffet samen.
                        </p>
                        <p>
                            Daarnaast kun je bij ons ook bestek en servies huren voor slechts €2 per persoon extra. Zo hoef je nergens meer aan te denken!
                        </p>
                        <p>
                            Laat <strong>Carras Bites</strong> jouw evenement tot in de puntjes verzorgen, zodat jij zorgeloos kunt genieten. Ontdek de mogelijkheden van onze <strong>cateringservice in Den Bosch</strong> en bestel vandaag nog jouw perfecte buffet!
                        </p>
                        <p><em>Al onze buffetten zijn te bestellen vanaf 15 personen.</em></p>
                    </ContentBlock>

                    {/* Buffet Grid */}
                    <div className="buffet-grid" id="bestel">
                        <div className="buffet-card">
                            <img src={klassiekImage} alt="Klassiek buffet" className="buffet-image" />
                            <div className="buffet-content">
                                <h3 className="buffet-title">Klassiek Buffet</h3>
                                <p className="buffet-price">€ 24,50 per persoon</p>
                                <a href="#contact" className="buffet-button">Bestellen</a>
                            </div>
                        </div>

                        <div className="buffet-card">
                            <img src={luxeImage} alt="Luxe buffet" className="buffet-image" />
                            <div className="buffet-content">
                                <h3 className="buffet-title">Luxe Buffet</h3>
                                <p className="buffet-price">€ 28,50 per persoon</p>
                                <a href="#contact" className="buffet-button">Bestellen</a>
                            </div>
                        </div>

                        <div className="buffet-card">
                            <img src={italiaansImage} alt="Italiaans buffet" className="buffet-image" />
                            <div className="buffet-content">
                                <h3 className="buffet-title">Italiaans Buffet</h3>
                                <p className="buffet-price">€ 25,50 per persoon</p>
                                <a href="#contact" className="buffet-button">Bestellen</a>
                            </div>
                        </div>

                        <div className="buffet-card">
                            <img src={spaansImage} alt="Spaans buffet" className="buffet-image" />
                            <div className="buffet-content">
                                <h3 className="buffet-title">Spaans Buffet</h3>
                                <p className="buffet-price">€ 27,50 per persoon</p>
                                <a href="#contact" className="buffet-button">Bestellen</a>
                            </div>
                        </div>
                    </div>

                    <div id="contact">
                        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '2rem' }}>Bestellen?</h2>
                        <CateringForm />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Catering;
