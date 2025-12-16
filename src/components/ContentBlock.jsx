import React from 'react';
import '../pages/Pages.css';

const ContentBlock = ({ image, imageAlt, title, children, reverse = false, imageClassName = "page-image" }) => {
    return (
        <div className={`page-content-block ${reverse ? 'reverse' : ''}`}>
            {image && (
                <div className="page-image-container">
                    <img src={image} alt={imageAlt} className={imageClassName} />
                </div>
            )}
            <div className="page-text-content">
                {title && <h3>{title}</h3>}
                <div className="text-body">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default ContentBlock;
