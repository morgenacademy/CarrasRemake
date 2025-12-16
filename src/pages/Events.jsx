import React from 'react';
import food1 from '../assets/images/food1.jpg';
import './Pages.css';
import PageHeader from '../components/PageHeader';
import ContentBlock from '../components/ContentBlock';

// Images
import karaokeImage from '../assets/images/karaoke.jpg';
import eventsImage from '../assets/images/atmosphere1.jpg'; // Placeholder for general events

const Events = () => {
    return (
        <div className="page-section fade-in">
            <div className="container">
                <PageHeader
                    title="Events"
                    intro="Bij Carras is er altijd wel iets te beleven. Houd deze pagina in de gaten voor onze aankomende evenementen en specials."
                />

                <div className="page-content">
                    <ContentBlock
                        image={karaokeImage}
                        imageAlt="Karaoke Disco Feest"
                        title="Het Grote Karaoke Disco Feest"
                    >
                        <p><strong>Donderdag 30 oktober</strong></p>
                        <p>
                            Het Grote Karaoke Disco Feest komt donderdag 30 oktober naar Carras! Kom zingen, dansen en sangria drinken tijdens het allerleukste feestje in oktober.
                        </p>
                        <ul className="feature-list">
                            <li>🍤 Kom onbeperkt tapas dineren vanaf 18.00u</li>
                            <li>🍷 Krijg een kan sangria wit of rood - your choice!</li>
                            <li>🎙️ Karaoke Disco Feest vanaf 20.30u</li>
                        </ul>
                        <p>
                            Complete avond uit = <strong>€ 46,00 p.p.</strong> incl diner, kan sangria & karaoke (na de eerste kan sangria drankjes afrekenen).
                        </p>

                    </ContentBlock>

                    <ContentBlock
                        image={eventsImage}
                        imageAlt="Events bij Carras"
                        title="Agenda"
                        reverse={true}
                    >
                        <p>
                            Houd onze socials in de gaten voor de laatste updates over onze evenementen!
                        </p>
                        <a href="https://www.instagram.com/carrasbites/" target="_blank" rel="noopener noreferrer" className="button">
                            Volg ons op Instagram
                        </a>
                    </ContentBlock>
                </div>
            </div>
        </div>
    );
};

export default Events;
