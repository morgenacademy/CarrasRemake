import React from 'react';
import './Pages.css';
import './WerkenBij.css';
import ContactForm from '../components/Contact/ContactForm';
import PageHeader from '../components/PageHeader';
import ContentBlock from '../components/ContentBlock';

// Images
// Images
import heroImage from '../assets/images/hero.jpg';
import bedieningImage from '../assets/images/atmosphere2.jpg';
import kokImage from '../assets/images/food1.jpg';
import afwasImage from '../assets/images/food2.jpg';

const WerkenBij = () => {
    return (
        <div className="page-section fade-in">
            <div className="container">
                <PageHeader
                    title="Werken bij Carras"
                    intro="Kom jij ons team versterken? Wij zijn altijd op zoek naar enthousiaste collega's."
                />

                <div className="page-content">
                    {/* Intro Section */}
                    <ContentBlock
                        image={heroImage}
                        imageAlt="Werken bij Carras"
                        title="Kom werken bij Carras"
                    >
                        <p>
                            Ben jij op zoek naar een leuke, dynamische baan waarbij je niet stil zit? Wil je ontvangen worden door enthousiaste en gezellige collega's? Heb je passie voor eten en drinken en sta je te springen om deze passie kwijt te kunnen en je kennis uit te kunnen breiden op horecavlak? Dan zoeken wij jou!
                        </p>
                        <p>
                            Scroll naar beneden om onze vacatures te bekijken!
                        </p>
                    </ContentBlock>

                    {/* Bediend Personeel */}
                    <ContentBlock
                        image={bedieningImage}
                        imageAlt="Bediend personeel"
                        title="Bediend personeel"
                        reverse={true}
                    >
                        <p>
                            Wij zijn eigenlijk altijd wel op zoek naar parttime medewerkers voor in de bediening! Met of zonder ervaring in de horeca ben je van harte welkom om te solliciteren!
                        </p>
                        <p>
                            Wij zoeken iemand die er alles aan doet om het zijn gasten op een informele en gezellige manier naar de zin te maken. Iemand die niet schrikt van hard werken en leergierig is!
                        </p>
                        <p>
                            Ben je op zoek naar een fulltime baan? Stuur dan ook gerust een mailtje naar <a href="mailto:info@carras.nl">info@carras.nl</a> met je cv en motivatiebrief.
                        </p>
                    </ContentBlock>

                    {/* Zelfstandig Werkend Kok */}
                    <ContentBlock
                        image={kokImage}
                        imageAlt="Zelfstandig Werkend Kok"
                        title="Zelfstandig Werkend kok"
                    >
                        <p>
                            Heb jij een passie voor koken en ervaring in de keuken?
                        </p>
                        <p>
                            Ben je proactief, flexibel en houd je van smaak en kwaliteit?
                        </p>
                        <p>
                            Dan zoeken wij jou! Mail ons voor een kennismakingsgesprek. Je kunt mailen naar <a href="mailto:info@carras.nl">info@carras.nl</a>.
                        </p>
                    </ContentBlock>

                    {/* Afwashulp */}
                    <ContentBlock
                        image={afwasImage}
                        imageAlt="Afwashulp"
                        title="Afwashulp"
                        reverse={true}
                    >
                        <p>
                            Wil je graag in de horeca werken maar ben je nog te jong voor in de bediening of in de keuken? Dan is het leuk om te beginnen in de afwas! Minstens zo belangrijk! Je kunt in deze rol veel leren en gemakkelijk doorgroeien.
                        </p>
                        <p>
                            Houd er wel rekening mee dat werken in de spoelkeuken heel gezellig is, maar tegelijkertijd ook heel zwaar. Dat betekent dat je tot in de late uurtjes doorwerkt, zodat we de volgende dag met een schone vaat weer kunnen beginnen. Zien we je snel?
                        </p>
                    </ContentBlock>

                    <ContactForm title="Solliciteer Direct" subject="Sollicitatie Carras" />
                </div>
            </div>
        </div>
    );
};

export default WerkenBij;
