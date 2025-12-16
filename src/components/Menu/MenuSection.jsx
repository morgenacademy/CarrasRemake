import React from 'react';
import MenuItem from './MenuItem';
import './MenuSection.css';

const MenuSection = ({ category }) => {
    return (
        <div className="menu-section" id={category.id}>
            <div className="menu-section-header">
                <h3 className="menu-section-title">{category.title}</h3>
                <p className="menu-section-description">{category.description}</p>
            </div>
            <div className="menu-grid">
                {category.items.map(item => (
                    <MenuItem key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};

export default MenuSection;
