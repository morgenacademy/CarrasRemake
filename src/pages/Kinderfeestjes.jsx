import React from 'react';
import food1 from '../assets/images/food1.jpg';
import food2 from '../assets/images/food2.jpg';
import atmosphere1 from '../assets/images/atmosphere1.jpg';
import PageHeader from '../components/PageHeader';
import ContentBlock from '../components/ContentBlock';
import KinderfeestjesForm from '../components/Contact/KinderfeestjesForm';
import './Pages.css';

// Images
import heroImage from '../assets/images/food1.jpg'; // Placeholder
import pizzaImage from '../assets/images/food2.jpg'; // Placeholder
import cupcakesImage from '../assets/images/atmosphere1.jpg'; // Placeholder
import serviesImage from '../assets/images/atmosphere2.jpg'; // Placeholder
import snoephuisjesImage from '../assets/images/hero.jpg'; // Placeholder
import pannenkoekenImage from '../assets/images/food1.jpg'; // Placeholder
import tacoImage from '../assets/images/food2.jpg'; // Placeholder
import smoothieImage from '../assets/images/atmosphere1.jpg'; // Placeholder
import pepernotenImage from '../assets/images/atmosphere2.jpg'; // Placeholder
import kerstkoekjesImage from '../assets/images/hero.jpg'; // Placeholder

const Kinderfeestjes = () => {
    return (
        <div className="page-section fade-in">
            <div className="container">
                <PageHeader
                    title="Kinderfeestjes"
                    intro="Vier je verjaardag bij Carras!"
                />

                <div className="page-content">
                    {/* Intro Section */}
                    <ContentBlock
                        image={heroImage}
                        imageAlt="Kinderfeestje bij Carras"
                        title="Het leukste feestje van Den Bosch!"
                    >
                        <p>
                            Ben je bijna jarig en zoek je een leuke plek om je feestje te vieren?
                            Bij Carras Bites hebben we de allerleukste kinderfeestjes voor jou en je vriendjes en vriendinnetjes!
                            Of je nu van pizza houdt, cupcakes wilt versieren of creatief aan de slag wilt gaan, er is voor ieder wat wils.
                        </p>
                    </ContentBlock>

                    {/* Pizza Party */}
                    <ContentBlock
                        image={pizzaImage}
                        imageAlt="Pizza Party"
                        title="Pizza Party"
                        reverse={true}
                    >
                        <p>Duur: 2 uur</p>
                        <p>Activiteit: Maak je eigen pizza! Rol het deeg, kies je favoriete toppings en bak hem zelf af.</p>
                        <p className="price-highlight">€ 13,50 per kind</p>
                        <p>Inclusief onbeperkt limonade + prijs voor de jarige</p>
                    </ContentBlock>

                    {/* Cupcakes Versieren */}
                    <ContentBlock
                        image={cupcakesImage}
                        imageAlt="Cupcakes versieren"
                        title="Cupcakes versieren"
                    >
                        <p>Duur: 2 uur</p>
                        <p>Activiteit: Versier 4 heerlijke cupcakes met glazuur, spikkels en snoepjes. Neem ze mee naar huis in een mooi doosje.</p>
                        <p className="price-highlight">€ 13,50 per kind</p>
                        <p>Inclusief onbeperkt limonade + prijs voor de jarige</p>
                    </ContentBlock>

                    {/* Servies Beschilderen */}
                    <ContentBlock
                        image={serviesImage}
                        imageAlt="Servies beschilderen"
                        title="Servies beschilderen"
                        reverse={true}
                    >
                        <p>Duur: 2 uur</p>
                        <p>Activiteit: Kinderen versieren hun eigen bordje, kommetje of beker met speciale porseleinstiften. Na het afbakken thuis is het vaatwasserbestendig!</p>
                        <p className="price-highlight">€ 13,50 per kind</p>
                        <p>Inclusief onbeperkt limonade + prijs voor de jarige</p>
                    </ContentBlock>

                    {/* Snoephuisjes Maken */}
                    <ContentBlock
                        image={snoephuisjesImage}
                        imageAlt="Snoephuisjes maken"
                        title="Snoephuisjes maken"
                    >
                        <p>Duur: 2 uur</p>
                        <p>Activiteit: Bouw en versier je eigen snoephuisje met koek, glazuur en heel veel snoepjes!</p>
                        <p className="price-highlight">€ 13,50 per kind</p>
                        <p>Inclusief onbeperkt limonade + prijs voor de jarige</p>
                    </ContentBlock>

                    {/* Pannenkoeken Party */}
                    <ContentBlock
                        image={pannenkoekenImage}
                        imageAlt="Pannenkoeken Party"
                        title="Pannenkoeken Party"
                        reverse={true}
                    >
                        <p>Duur: 2 uur</p>
                        <p>Activiteit: Versier je eigen pannenkoek met stroop, poedersuiker, snoepjes en fruit.</p>
                        <p className="price-highlight">€ 13,50 per kind</p>
                        <p>Inclusief onbeperkt limonade + prijs voor de jarige</p>
                    </ContentBlock>

                    {/* Taco Fiesta */}
                    <ContentBlock
                        image={tacoImage}
                        imageAlt="Taco Fiesta"
                        title="Taco Fiesta"
                    >
                        <p>Duur: 2 uur</p>
                        <p>Activiteit: Vul je eigen taco's met gehakt, kaas, sla, tomaat en sausjes.</p>
                        <p className="price-highlight">€ 13,50 per kind</p>
                        <p>Inclusief onbeperkt limonade + prijs voor de jarige</p>
                    </ContentBlock>

                    {/* Smoothie Feest */}
                    <ContentBlock
                        image={smoothieImage}
                        imageAlt="Smaakvolle Smoothie feest"
                        title="Smaakvolle Smoothie feest"
                        reverse={true}
                    >
                        <p>Duur: 2 uur</p>
                        <p>Activiteit: Maak de lekkerste smoothies met vers fruit, yoghurt en sap. Proef ze allemaal!</p>
                        <p className="price-highlight">€ 13,50 per kind</p>
                        <p>Inclusief onbeperkt limonade + prijs voor de jarige</p>
                    </ContentBlock>

                    {/* Pepernoten & Pietenpret */}
                    <ContentBlock
                        image={pepernotenImage}
                        imageAlt="Pepernoten & Pietenpret"
                        title="Pepernoten & Pietenpret"
                    >
                        <p>Duur: 2 uur</p>
                        <p>Activiteit: Bak je eigen pepernoten en doe mee aan leuke pieten-spelletjes.</p>
                        <p className="price-highlight">€ 13,50 per kind</p>
                        <p>Inclusief onbeperkt limonade + prijs voor de jarige</p>
                    </ContentBlock>

                    {/* Kerstkoekjes Bakken */}
                    <ContentBlock
                        image={kerstkoekjesImage}
                        imageAlt="Kerstkoekjes bakken"
                        title="Kerstkoekjes bakken"
                        reverse={true}
                    >
                        <p>Duur: 2 uur</p>
                        <p>1e activiteit: Versier je eigen koektrommeltje om je kerstkoekjes in mee naar huis te nemen.</p>
                        <p>2e activiteit: Je maakt je eigen kerstkoekjes en versiert deze met verschillende toppings.</p>
                        <p>Winnaar van het mooiste koektrommeltje krijgt een prijsje!</p>
                        <p className="price-highlight">€ 13,50 per kind</p>
                        <p>Inclusief onbeperkt limonade + prijs voor de jarige</p>
                        <p>Wil je blijven eten? Dat kan! Frietjes + snack = €5,50 p.p. Kinderpizza p.p. = €7,75 p.p.</p>
                    </ContentBlock>

                    <div id="kinderfeestjereserveren">
                        <div className="groepen-section" style={{ textAlign: 'center', backgroundColor: 'var(--color-bg-alt)', padding: '2rem', borderRadius: 'var(--radius-lg)', marginBottom: '3rem' }}>
                            <h3>Reserveer hier jouw kinderfeestje:</h3>
                        </div>
                        <KinderfeestjesForm />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Kinderfeestjes;
