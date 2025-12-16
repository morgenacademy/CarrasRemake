import React from 'react';
import Hero from './Hero';
import AboutPreview from './AboutPreview';
import Offerings from './Offerings';
import Menu from '../Menu/Menu';

const Home = () => {
    return (
        <main>
            <Hero />
            <AboutPreview />
            <Menu />
            <Offerings />
        </main>
    );
};

export default Home;
