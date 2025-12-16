import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import './ContactForm.css';

const ContactForm = ({ title = "Neem contact op", subject = "" }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: subject,
        message: ''
    });

    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            // Reset form after success if needed, or keep it to show what was sent
            // setFormData({ name: '', email: '', phone: '', subject: subject, message: '' });
        }, 1500);
    };

    if (status === 'success') {
        return (
            <div className="contact-form-success fade-in">
                <CheckCircle size={48} className="success-icon" />
                <h3>Bedankt voor je bericht!</h3>
                <p>We hebben je aanvraag ontvangen en nemen zo snel mogelijk contact met je op.</p>
                <button
                    className="btn btn-outline"
                    onClick={() => {
                        setStatus('idle');
                        setFormData(prev => ({ ...prev, message: '' }));
                    }}
                >
                    Nog een bericht sturen
                </button>
            </div>
        );
    }

    return (
        <div className="contact-form-container">
            <h3>{title}</h3>
            <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                    <label htmlFor="name">Naam *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Je naam"
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="email">E-mailadres *</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="jouw@email.nl"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">Telefoonnummer</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="06 12345678"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="subject">Onderwerp</label>
                    <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Waar gaat het over?"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="message">Bericht *</label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Vertel ons meer over je wensen..."
                        rows="5"
                    ></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn" disabled={status === 'submitting'}>
                    {status === 'submitting' ? 'Verzenden...' : (
                        <>
                            Versturen <Send size={18} />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default ContactForm;
