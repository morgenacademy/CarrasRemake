import React from 'react';
import MenuSection from '../components/Menu/MenuSection';
import menuData from '../data/menu.json';
import '../components/Menu/Menu.css';

const Borrel = () => {
    const borrelCategory = menuData.categories.find(cat => cat.id === 'borrel');

    return (
        <div className="menu-page page-content">
            <div className="container">
                <div className="menu-intro text-center fade-in">
                    <h1 className="cursive-title">Borrelkaart</h1>
                </div>
                {borrelCategory && <MenuSection category={borrelCategory} />}
            </div>
        </div>
    );
};

export default Borrel;
