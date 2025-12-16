import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import './Pages.css';

const Bedankt = () => {
    return (
        <div className="page-section fade-in">
            <div className="container">
                <PageHeader
                    title="Bedankt voor je bestelling!"
                    intro="We hebben je betaling goed ontvangen."
                />

                <div className="page-content" style={{ textAlign: 'center', minHeight: '40vh' }}>
                    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                        <p>
                            Je bestelling is definitief geplaatst. Je ontvangt binnen enkele minuten een bevestiging per e-mail.
                        </p>
                        <p>
                            Heb je vragen over je bestelling? Neem dan gerust contact met ons op.
                        </p>

                        <div style={{ marginTop: '2rem' }}>
                            <Link to="/" className="btn btn-primary">Terug naar Home</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Bedankt;
