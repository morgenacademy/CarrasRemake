import React from 'react';
import MenuSection from '../components/Menu/MenuSection';
import menuData from '../data/menu.json';
import '../components/Menu/Menu.css';

const Tapas = () => {
    const vis = menuData.categories.find(cat => cat.id === 'tapas_vis');
    const vlees = menuData.categories.find(cat => cat.id === 'tapas_vlees');
    const kip = menuData.categories.find(cat => cat.id === 'tapas_kip');
    const vega = menuData.categories.find(cat => cat.id === 'tapas_vega');
    const bijgerechten = menuData.categories.find(cat => cat.id === 'tapas_bijgerechten');
    const desserts = menuData.categories.find(cat => cat.id === 'tapas_desserts');

    return (
        <div className="menu-page page-content">
            <div className="container">
                <div className="menu-grid-2-col">
                    {vis && (
                        <div className="menu-column">
                            <h2 className="cursive-title text-center mb-8">Visgerechten</h2>
                            <MenuSection category={{ ...vis, title: '' }} />
                        </div>
                    )}
                    {vlees && (
                        <div className="menu-column">
                            <h2 className="cursive-title text-center mb-8">Vleesgerechten</h2>
                            <MenuSection category={{ ...vlees, title: '' }} />
                        </div>
                    )}
                </div>

                <div className="menu-grid-2-col mt-12">
                    <div className="menu-image">
                        <img src="/images/tapas-kip.jpg" alt="Kippetjes" />
                    </div>
                    <div className="menu-section">
                        <h2 className="cursive-title text-center mb-8">Kippetjes</h2>
                        {kip && <MenuSection category={{ ...kip, title: '' }} />}
                    </div>
                </div>

                <div className="menu-grid-2-col mt-12">
                    <div className="menu-section">
                        <h2 className="cursive-title text-center mb-8">Vega</h2>
                        {vega && <MenuSection category={{ ...vega, title: '' }} />}
                    </div>
                    <div className="menu-section">
                        <h2 className="cursive-title text-center mb-8">Bijgerechten</h2>
                        {bijgerechten && <MenuSection category={{ ...bijgerechten, title: '' }} />}
                        <div className="menu-image mt-8">
                            <img src="/images/tapas-vega.jpg" alt="Vega Tapas" />
                        </div>
                    </div>
                </div>

                <div className="menu-grid-2-col mt-12">
                    <div className="menu-image">
                        <img src="/images/dessert.jpg" alt="Desserts" />
                    </div>
                    <div className="menu-section">
                        <h2 className="cursive-title text-center mb-8">Desserts</h2>
                        {desserts && <MenuSection category={{ ...desserts, title: '' }} />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tapas;
