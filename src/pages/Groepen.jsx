import React from 'react';
import './Pages.css';
import './Groepen.css';
import ContactForm from '../components/Contact/ContactForm';
import PageHeader from '../components/PageHeader';
import ContentBlock from '../components/ContentBlock';
import PriceList from '../components/PriceList';

// Images
// Images
import heroImage from '../assets/images/groepen_hero.jpg';
import bosscheBolImage from '../assets/images/food1.jpg';
import lunchImage from '../assets/images/food2.jpg';
import tapasImage from '../assets/images/atmosphere1.jpg';
import drankImage1 from '../assets/images/atmosphere2.jpg';

const Groepen = () => {
    return (
        <div className="page-section fade-in">
            <div className="container">
                <PageHeader
                    title="Groepsarrangementen"
                    intro="Iets te vieren? Of het nu gaat om een verjaardag, bedrijfsuitje of familiediner, bij Carras ben je aan het juiste adres."
                />

                <div className="page-content">
                    {/* Intro Section */}
                    <ContentBlock
                        image={heroImage}
                        imageAlt="Groepsarrangementen Den Bosch"
                        title="Groepsarrangementen"
                    >
                        <h6>Vanaf 8 personen</h6>
                        <h3>Groepsarrangementen Den Bosch – Gezellig genieten bij Carras Bites</h3>
                        <p>
                            Ben je op zoek naar de perfecte locatie voor <strong>groepsarrangementen in Den Bosch</strong>? Bij Carras Bites ben je aan het juiste adres! Of je nu met collega’s, familie of vrienden komt, ons tapasconcept biedt voor ieder wat wils. Geniet zorgeloos van een uitgebreide lunch of een sfeervol diner met een groep vanaf 8 personen.
                        </p>

                        <h3>Waarom kiezen voor groepsarrangementen bij Carras Bites?</h3>
                        <ul className="feature-list">
                            <li>Ruime en sfeervolle locatie in het hart van Den Bosch</li>
                            <li>Een uitgebreide menukaart met heerlijke tapas voor iedereen</li>
                            <li>Perfect voor bedrijfsuitjes, familiefeestjes en vriendengroepen</li>
                            <li>Gastvrijheid en gezelligheid staan bij ons centraal</li>
                        </ul>
                        <p>
                            Laat je verrassen door onze zorgvuldig samengestelde arrangementen en beleef een onvergetelijke middag of avond. Bekijk ons uitgebreide tapas aanbod en reserveer eenvoudig via onze <strong>groepsarrangementen Den Bosch</strong> pagina!
                        </p>
                    </ContentBlock>

                    {/* Bossche Bol Arrangement */}
                    <ContentBlock
                        image={bosscheBolImage}
                        imageAlt="Bossche Bol Arrangement"
                        title="Bossche Bol arrangement"
                        reverse={true}
                    >
                        <PriceList items={[
                            { name: "1 consumptie met Bossche Bol", price: "€ 8,00 p.p.", description: "Keuze uit koffie | thee | frisdrank" },
                            { name: "2 consumpties met Bossche Bol", price: "€ 11,00 p.p.", description: "Keuze uit koffie | thee | frisdrank" }
                        ]} />
                    </ContentBlock>

                    {/* Lunch en Borrel */}
                    <ContentBlock
                        image={lunchImage}
                        imageAlt="Lunch en Borrel"
                        title="Lunch en Borrel"
                    >
                        <p>Te combineren met de drankarrangementen</p>
                        <PriceList items={[
                            { name: "TWAALF UURTJE", price: "€ 13,50 p.p.", description: "Tomatensoepje, rundvleeskroketje, eiersalade, plakje ham, plakje kaas, een sneetje waldkorn brood en een sneetje boerenwit." },
                            { name: "Mini broodjes", price: "€ 16,50 p.p.", description: "Vooraf een tomatensoepje. Daarna 4 verschillende kleine broodjes per persoon. Deze zijn belegd met carpaccio, gerookte zalm, brie met honing en walnoten en tomaat met mozzarella en pesto." },
                            { name: "PROEVERIJ DE LUXE", price: "€ 15,50 p.p.", description: "Tonijntartaar / verse zalm sashimi / gamba’s pil pil / ossenhaaspuntjes / Carpaccio met truffelmayonaise / Italiaans breekbrood met aioli." },
                            { name: "BORRELPLANK", price: "€ 9,50 p.p.", description: "Huisgemaakte bitterbal / garnalenkroketje / olijven / Knoflook gamba’s / groente loempia / Stokbroodje pesto serronaham / stokbroodje brie met honing." }
                        ]} />
                    </ContentBlock>

                    {/* Onbeperkt Tapas */}
                    <ContentBlock
                        image={tapasImage}
                        imageAlt="Onbeperkt Tapas"
                        title="Onbeperkt tapas"
                        reverse={true}
                    >
                        <h3>Onbeperkt tapas eten in Den Bosch met je groep</h3>
                        <p>
                            Ben je een liefhebber van tapas en wil je samen met je groep genieten van een heerlijke avond vol smaakvolle gerechtjes? Bij Carras Bites kun je <strong>onbeperkt tapas eten in Den Bosch</strong>! Dit is de ideale manier om gezellig samen te tafelen en verschillende gerechtjes te proberen.
                        </p>
                        <p>
                            Voor ons <strong>onbeperkt tapas-arrangement</strong> betaal je op maandag, dinsdag, woensdag en donderdag slechts €36,50 per persoon. In het weekend, op vrijdag, zaterdag en zondag, geldt een tarief van €38,50 per persoon. We adviseren om per ronde drie gerechtjes per persoon te bestellen en zo meerdere rondes te genieten van ons uitgebreide aanbod.
                        </p>
                        <p>
                            Onze menukaart biedt voor ieder wat wils, met een ruime selectie aan vis-, vlees- en vegetarische gerechten. Zo kunnen ook vegetariërs uitgebreid genieten van ons concept. Daarnaast houden we graag rekening met speciale dieetwensen of allergieën, dus laat ons dit gerust weten bij je reservering.
                        </p>
                        <p>
                            Kinderen tot en met 10 jaar betalen slechts €2,80 per levensjaar, zodat ook de kleintjes kunnen genieten van onze heerlijke tapas.
                        </p>
                        <p>
                            Wil je tijdens de lunch <strong>onbeperkt tapas eten</strong>? Dat is mogelijk! Neem vooraf contact met ons op, dan bekijken we graag de mogelijkheden voor een luncharrangement op maat.
                        </p>
                        <p>
                            Maak van jouw uitje een smaakvolle en gezellige ervaring bij Carras Bites. Laat je verrassen door onze heerlijke gerechten en geniet samen met je gezelschap van een avond vol culinaire verwennerij. Bekijk ons aanbod en reserveer eenvoudig via onze <strong>groepsarrangementen Den Bosch</strong> pagina!
                        </p>
                    </ContentBlock>

                    {/* Drank Arrangementen */}
                    <ContentBlock
                        image={drankImage1}
                        imageAlt="Drank Arrangementen"
                        title="Drank arrangementen"
                    >
                        <h6><i>Voor de lunch: (1,5 uur)</i></h6>
                        <PriceList items={[
                            { name: "BASIC LUNCH", price: "€ 7,00 p.p.", description: "Onbeperkt koffie | thee | sinaasappelsap | melk | tafelwater" },
                            { name: "LUXE LUNCH", price: "€ 8,00 p.p.", description: "Onbeperkt koffie | cappuccino | thee | verse muntthee | sinaasappelsap | melk | frisdranken | tafelwater" },
                            { name: "EXTRA LUXE LUNCH", price: "€ 12,00 p.p.", description: "Onbeperkt koffie | thee | sinaasappelsap | melk | bier | wijn | frisdranken | tafelwater" }
                        ]} />

                        <h6 style={{ marginTop: '2rem' }}><i>Voor het diner: (2,5 uur)</i></h6>
                        <PriceList items={[
                            { name: "ARRANGEMENT 1", price: "€ 20,00 p.p.", description: "Onbeperkt koffie| thee | bier | wijn | frisdranken" },
                            { name: "ARRANGEMENT 2", price: "€ 35,00 p.p.", description: "Onbeperkt koffie | thee | bier | wijn | frisdranken | speciaal bieren | cocktails | sterke dranken" }
                        ]} />
                    </ContentBlock>

                    {/* Feestje */}
                    <div className="groepen-section" style={{ textAlign: 'center', backgroundColor: 'var(--color-bg-alt)', padding: '2rem', borderRadius: 'var(--radius-lg)', marginBottom: '3rem' }}>
                        <h3>Iets te vieren?</h3>
                        <p>Heb je iets te vieren en thuis niet alle rompslomp hiervan hebben? Dat kan bij Carras Bites!</p>
                        <p><strong>Voor € 8,50 per uur per persoon kan je bij ons terecht voor jouw feestje.</strong></p>
                        <p>Hiervoor krijg je onbeperkt drinken. Voor sterke dranken geldt een kleine toeslag. Ook kunnen we een borrelplankje en tapas serveren. Prijzen zijn op aanvraag.</p>
                    </div>

                    <ContactForm title="Groepsaanvraag" subject="Aanvraag Groepsarrangement" />
                </div>
            </div>
        </div>
    );
};

export default Groepen;
