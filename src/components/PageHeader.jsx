import React from 'react';
import '../pages/Pages.css';

const PageHeader = ({ title, intro }) => {
    return (
        <div className="page-header">
            <h1 className="page-title">{title}</h1>
            {intro && (
                <p className="page-intro">
                    {intro}
                </p>
            )}
        </div>
    );
};

export default PageHeader;
