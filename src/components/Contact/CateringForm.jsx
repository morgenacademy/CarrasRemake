import React, { useState } from 'react';
import './ContactForm.css'; // Reuse existing styles

const CateringForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        street: '',
        city: '',
        zip: '',
        email: '',
        confirmEmail: '',
        phone: '',
        buffet: '',
        guests: '',
        service: '',
        delivery: '',
        paymentMethod: 'ideal' // Default to iDeal
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    // Price constants
    const PRICES = {
        buffet: {
            'Klassiek buffet € 24,50 per persoon': 24.50,
            'Luxe buffet € 28,50 per persoon': 28.50,
            'Italiaans buffet € 25,50 per persoon': 25.50,
            'Spaans buffet € 27,50 per persoon': 27.50
        },
        service: 2.00,
        delivery: 5.00
    };

    const calculateTotal = () => {
        let total = 0;
        const guests = parseInt(formData.guests) || 0;

        // Buffet price
        if (formData.buffet && PRICES.buffet[formData.buffet]) {
            total += PRICES.buffet[formData.buffet] * guests;
        }

        // Service price
        if (formData.service === 'Ja graag servies & bestek meeleveren á € 2,00 per persoon') {
            total += PRICES.service * guests;
        }

        // Delivery price
        if (formData.delivery === 'Graag het buffet leveren, kosten bedragen € 5,00') {
            total += PRICES.delivery;
        }

        return total.toFixed(2).replace('.', ',');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const totalAmount = calculateTotal().replace(',', '.'); // Format for API: 24.50

        // Basic validation
        if (parseFloat(totalAmount) <= 0) {
            alert('De totaalprijs moet groter zijn dan 0.');
            return;
        }

        try {
            const response = await fetch('/.netlify/functions/create-payment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    amount: totalAmount,
                    description: `Catering Carras - ${formData.firstName} ${formData.lastName}`,
                    email: formData.email,
                    redirectUrl: window.location.origin + '/bedankt' // Redirect to success page
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Betaling starten mislukt');
            }

            const { checkoutUrl } = await response.json();

            // Redirect user to Mollie to pay
            if (checkoutUrl) {
                window.location.href = checkoutUrl;
            } else {
                throw new Error('Geen betaallink ontvangen');
            }

        } catch (error) {
            console.error('Payment failed', error);
            alert('Er ging iets mis met het starten van de betaling: ' + error.message);
        }
    };

    return (
        <div className="catering-contact-section">

            <div className="contact-form-container">
                <form className="contact-form" onSubmit={handleSubmit} name="catering-form" method="POST" data-netlify="true">
                    <input type="hidden" name="form-name" value="catering-form" />

                    {/* Name */}
                    <div className="form-group">
                        <label>Naam <span className="required-text">(Vereist)</span></label>
                        <div className="form-row">
                            <div className="form-col">
                                <input
                                    type="text"
                                    name="firstName"
                                    placeholder="Voornaam"
                                    required
                                    value={formData.firstName}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-col">
                                <input
                                    type="text"
                                    name="lastName"
                                    placeholder="Achternaam"
                                    required
                                    value={formData.lastName}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Address */}
                    <div className="form-group">
                        <label>Adres <span className="required-text">(Vereist)</span></label>
                        <input
                            type="text"
                            name="street"
                            placeholder="Straat + huisnummer"
                            required
                            value={formData.street}
                            onChange={handleChange}
                            style={{ marginBottom: '0.5rem' }}
                        />
                        <div className="form-row">
                            <div className="form-col">
                                <input
                                    type="text"
                                    name="city"
                                    placeholder="Plaats"
                                    required
                                    value={formData.city}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-col">
                                <input
                                    type="text"
                                    name="zip"
                                    placeholder="Postcode"
                                    required
                                    value={formData.zip}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Email */}
                    <div className="form-group">
                        <label>E-mailadres <span className="required-text">(Vereist)</span></label>
                        <div className="form-row">
                            <div className="form-col">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="E-mailadres invoeren"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-col">
                                <input
                                    type="email"
                                    name="confirmEmail"
                                    placeholder="E-mailadres bevestigen"
                                    required
                                    value={formData.confirmEmail}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="form-group">
                        <label htmlFor="phone">Telefoon <span className="required-text">(Vereist)</span></label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Buffet Choice, Guests, Service - 3 Columns */}
                    <div className="form-row three-cols">
                        <div className="form-group">
                            <label>Kies je gewenste buffet <span className="required-text">(Vereist)</span></label>
                            <div className="radio-group">
                                {Object.keys(PRICES.buffet).map(option => (
                                    <label key={option} className="radio-label">
                                        <input
                                            type="radio"
                                            name="buffet"
                                            value={option}
                                            required
                                            onChange={handleChange}
                                            checked={formData.buffet === option}
                                        />
                                        {option}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="guests">Aantal personen <span className="required-text">(Vereist)</span></label>
                            <input
                                type="number"
                                id="guests"
                                name="guests"
                                min="15"
                                required
                                value={formData.guests}
                                onChange={handleChange}
                            />
                            <small className="form-text">Voer een getal groter dan of gelijk aan <strong>15</strong> in.</small>
                            <small className="form-text">Onze buffetten zijn te boeken vanaf 15 personen.</small>
                        </div>

                        <div className="form-group">
                            <label>Servies & bestek <span className="required-text">(Vereist)</span></label>
                            <div className="radio-group">
                                <label className="radio-label">
                                    <input type="radio" name="service" value="Ja graag servies & bestek meeleveren á € 2,00 per persoon" required onChange={handleChange} checked={formData.service === "Ja graag servies & bestek meeleveren á € 2,00 per persoon"} />
                                    Ja graag servies & bestek meeleveren á € 2,00 per persoon
                                </label>
                                <label className="radio-label">
                                    <input type="radio" name="service" value="Nee dit is niet nodig" required onChange={handleChange} checked={formData.service === "Nee dit is niet nodig"} />
                                    Nee dit is niet nodig
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Delivery */}
                    <div className="form-group">
                        <label>Levering <span className="required-text">(Vereist)</span></label>
                        <div className="radio-group">
                            <label className="radio-label">
                                <input type="radio" name="delivery" value="Wij komen het buffet ophalen" required onChange={handleChange} checked={formData.delivery === "Wij komen het buffet ophalen"} />
                                Wij komen het buffet ophalen
                            </label>
                            <label className="radio-label">
                                <input type="radio" name="delivery" value="Graag het buffet leveren, kosten bedragen € 5,00" required onChange={handleChange} checked={formData.delivery === "Graag het buffet leveren, kosten bedragen € 5,00"} />
                                Graag het buffet leveren, kosten bedragen € 5,00
                            </label>
                        </div>
                    </div>

                    {/* Total Price */}
                    <div className="form-group">
                        <label>Totaal</label>
                        <div className="total-price-display" style={{ fontSize: '1.2rem', fontWeight: 'bold', padding: '0.5rem 0' }}>
                            {calculateTotal()} €
                        </div>
                    </div>

                    <p style={{ fontWeight: 'bold', margin: '1rem 0' }}>Let op: Buffetten dienen minimaal 2 dagen voor de evenement datum aangevraagd te worden!</p>

                    {/* Date & Time */}
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="eventDate">Datum evenement <span className="required-text">(Vereist)</span></label>
                            <input
                                type="date"
                                id="eventDate"
                                name="eventDate"
                                required
                                value={formData.eventDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="deliveryTime">Gewenste levertijd <span className="required-text">(Vereist)</span></label>
                            <input
                                type="time"
                                id="deliveryTime"
                                name="deliveryTime"
                                required
                                value={formData.deliveryTime}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Consent */}
                    <div className="form-group">
                        <label>Instemming <span className="required-text">(Vereist)</span></label>
                        <div className="checkbox-group">
                            <label className="checkbox-label">
                                <input type="checkbox" name="consent" required />
                                Ik ga akkoord met de algemene voorwaarden
                            </label>
                        </div>
                        <div style={{ border: '1px solid #ddd', padding: '1rem', marginTop: '0.5rem', fontSize: '0.9rem', color: '#666' }}>
                            Ik heb het <a href="#">privacybeleid</a> en de <a href="#">algemene voorwaarden</a> gelezen. Ik ga akkoord dat mijn gegevens worden verwerkt volgens het privacybeleid.
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="form-group">
                        <label htmlFor="paymentMethod">Betaalmethode <span className="required-text">(Vereist)</span></label>
                        <select
                            id="paymentMethod"
                            name="paymentMethod"
                            value={formData.paymentMethod}
                            onChange={handleChange}
                            className="form-select"
                            disabled
                        >
                            <option value="ideal">iDEAL</option>
                        </select>
                    </div>


                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Buffet reserveren en betalen</button>
                </form>
            </div >
        </div >
    );
};

export default CateringForm;
