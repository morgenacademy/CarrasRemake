import React from 'react';
import './Pages.css';
import PageHeader from '../components/PageHeader';
import ContentBlock from '../components/ContentBlock';

// Images
import food1 from '../assets/images/food1.jpg'; // Reusing for Tapas deal
import eventsImage from '../assets/images/atmosphere1.jpg'; // Generic atmosphere

const Agenda = () => {
    return (
        <div className="page-section fade-in">
            <div className="container">
                <PageHeader
                    title="Agenda"
                    intro="Bij Carras is er altijd wel iets te beleven. Bekijk hier onze vaste acties en aankomende evenementen."
                />

                <div className="page-content">
                    {/* Dinsdag Deal */}
                    <ContentBlock
                        image={food1}
                        imageAlt="Dinsdag Deal Tapas"
                        title="Dinsdag Deal"
                    >
                        <p><strong>Elke dinsdag</strong></p>
                        <p>
                            Kom gezellig tapas eten op dinsdag! Elke tweede persoon dineert gratis bij ons onbeperkt tapas arrangement.
                        </p>
                    </ContentBlock>

                    {/* Sangria Donderdag */}
                    <ContentBlock
                        image={eventsImage} // Reusing atmosphere image as likely appropriate for drinks/general vibe
                        imageAlt="Sangria Avond"
                        title="Sangria Avond"
                        reverse={true}
                    >
                        <p><strong>Elke donderdag</strong></p>
                        <p>
                            Donderdag is Sangria avond! Je krijgt <strong>11% korting</strong> op een kan sangria.
                        </p>
                        <p>
                            Keuze uit wit of rood. Proost!
                        </p>
                    </ContentBlock>

                    {/* Music Bingo */}
                    <ContentBlock
                        image={eventsImage} // Using generic image again or maybe we can find a better one if available, but staying safe with existing imports.
                        imageAlt="The Music Bingo"
                        title="The Music Bingo"
                    >
                        <p><strong>Zondag 21 december</strong></p>
                        <p>
                            Kom naar The Music Bingo in de Karrenstraat! Een gezellige middag voor het goede doel.
                        </p>
                        <ul className="feature-list">
                            <li>📅 Datum: Zondag 21 december</li>
                            <li>🕒 Tijd: 15:00 - 18:00 uur</li>
                            <li>📍 Locatie: Karrenstraat</li>
                            <li>❤️ Alle opbrengst gaat naar Serious Request</li>
                        </ul>
                    </ContentBlock>
                </div>
            </div>
        </div>
    );
};

export default Agenda;
