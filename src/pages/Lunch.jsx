import React from 'react';
import MenuSection from '../components/Menu/MenuSection';
import menuData from '../data/menu.json';
import '../components/Menu/Menu.css'; // Reusing Menu styles for consistency

const Lunch = () => {
    const specials = menuData.categories.find(cat => cat.id === 'lunch_specials');
    const broodjes = menuData.categories.find(cat => cat.id === 'lunch_broodjes');
    const eggs = menuData.categories.find(cat => cat.id === 'lunch_eggs');
    const tostis = menuData.categories.find(cat => cat.id === 'lunch_tostis');
    const burgers = menuData.categories.find(cat => cat.id === 'lunch_burgers');
    const salades = menuData.categories.find(cat => cat.id === 'lunch_salades');
    const soepjes = menuData.categories.find(cat => cat.id === 'lunch_soepjes');

    return (
        <div className="menu-page page-content">
            <div className="container">
                <div className="menu-intro text-center fade-in">
                    <h1 className="cursive-title">Lunchen bij Carras</h1>
                    <div className="lunch-intro-content">
                        <div className="lunch-text">
                            <p>Je kunt bij Carras genieten van een heerlijke lunch! Wij geopend voor de lunch op vrijdag, zaterdag en zondag. Vanaf 11.30 uur kun je al bij ons terecht om te lunchen! Op maandag en dinsdag zijn wij gesloten voor de lunch en gaan wij om 16.00 uur open. Hieronder staan alle lunchgerechten die wij serveren.</p>
                            <p>Haast? Geen probleem! Bel van tevoren je bestelling door en wij zorgen ervoor dat het klaar staat bij binnenkomst!</p>
                            <p>Wil je gezellig komen lunchen met een groep dan hebben we een aantal groepsarrangementen, maar a la carte is natuurlijk ook altijd mogelijk.</p>
                            <a href="/lunch-kaart.pdf" className="btn btn-primary mt-4">Bekijk onze complete lunchkaart →</a>
                        </div>
                        <div className="lunch-image">
                            <img src="/images/lunch-intro.jpg" alt="Lunch bij Carras" />
                        </div>
                    </div>
                </div>

                <div className="menu-grid-2-col">
                    {specials && <MenuSection category={specials} />}
                    {broodjes && <MenuSection category={broodjes} />}
                </div>

                <div className="menu-section-full-width bg-gold">
                    <div className="container grid-2-col">
                        {eggs && <MenuSection category={eggs} />}
                        {tostis && <MenuSection category={tostis} />}
                    </div>
                </div>

                <div className="menu-grid-2-col mt-12">
                    <div className="menu-section">
                        {burgers && <MenuSection category={burgers} />}
                    </div>
                    <div className="menu-image">
                        <img src="/images/burger.jpg" alt="Burgers" />
                    </div>
                </div>

                <div className="menu-grid-2-col mt-12 reverse">
                    <div className="menu-section">
                        {salades && <MenuSection category={salades} />}
                    </div>
                    <div className="menu-image">
                        <img src="/images/salad.jpg" alt="Salades" />
                    </div>
                </div>

                <div className="menu-grid-2-col mt-12">
                    <div className="menu-image">
                        <img src="/images/soup.jpg" alt="Soepjes" />
                    </div>
                    <div className="menu-section">
                        {soepjes && <MenuSection category={soepjes} />}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Lunch;
