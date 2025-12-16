import React from 'react';
import './MenuItem.css';

const MenuItem = ({ item }) => {
    return (
        <div className="menu-item">
            <div className="menu-item-header">
                <h4 className="menu-item-name">{item.name}</h4>
                <div className="menu-item-dots"></div>
                <span className="menu-item-price">
                    {item.price_range ? item.price_range : `€ ${item.price.toFixed(2)}`}
                </span>
            </div>
            <p className="menu-item-description">{item.description}</p>
            {item.tags && item.tags.length > 0 && (
                <div className="menu-item-tags">
                    {item.tags.map(tag => (
                        <span key={tag} className={`tag tag-${tag}`}>{tag}</span>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MenuItem;
