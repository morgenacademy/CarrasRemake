import React, { useState } from 'react';
import './ContactForm.css'; // Reuse existing styles

const KinderfeestjesForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        confirmEmail: '',
        partyType: '',
        date: '',
        timeHour: '',
        timeMinute: '',
        timeAmPm: 'pm',
        childrenCount: '',
        foodOption: '',
        consent: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Bedankt voor je aanvraag! We nemen zo snel mogelijk contact op.');
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit} name="kinderfeestjes-form" method="POST" data-netlify="true">
            <input type="hidden" name="form-name" value="kinderfeestjes-form" />

            <h3 className="form-title">Kinderfeestje</h3>

            {/* Name */}
            <div className="form-group">
                <label>Naam <span className="required">*</span></label>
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

            {/* Phone */}
            <div className="form-group">
                <label htmlFor="phone">Telefoon <span className="required">*</span></label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                />
            </div>

            {/* Email */}
            <div className="form-group">
                <label>E-mailadres <span className="required">*</span></label>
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

            {/* Party Type - Full Width */}
            <div className="form-group">
                <label>Welk kinderfeestje willen jullie reserveren? <span className="required">*</span></label>
                <small className="form-text">De duur van een kinderfeestje is ongeveer 2 uur.</small>
                <div className="radio-group">
                    {['Pizza Party', 'Cupcakes versieren', 'Servies beschilderen', 'Snoephuisjes maken', 'Pannenkoeken Party', 'Taco Fiesta', 'Smaakvolle Smoothie feest', 'Pepernoten & Pietenpret', 'Kerstkoekjes bakken'].map((option) => (
                        <label key={option} className="radio-label">
                            <input
                                type="radio"
                                name="partyType"
                                value={option}
                                required
                                onChange={handleChange}
                                checked={formData.partyType === option}
                            />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            {/* Date & Time - 2 Columns */}
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="date">Welke datum vieren jullie het kinderfeestje? <span className="required">*</span></label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label>Hoelaat willen jullie komen? <span className="required">*</span></label>
                    <div className="form-row time-inputs" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <input
                            type="number"
                            name="timeHour"
                            placeholder="UU"
                            min="0" max="12"
                            required
                            value={formData.timeHour}
                            onChange={handleChange}
                            style={{ width: '60px' }}
                        />
                        <span className="colon">:</span>
                        <input
                            type="number"
                            name="timeMinute"
                            placeholder="MM"
                            min="0" max="59"
                            required
                            value={formData.timeMinute}
                            onChange={handleChange}
                            style={{ width: '60px' }}
                        />
                        <select
                            name="timeAmPm"
                            value={formData.timeAmPm}
                            onChange={handleChange}
                            style={{ width: '70px' }}
                        >
                            <option value="am">AM</option>
                            <option value="pm">PM</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Children Count - Full Width */}
            <div className="form-group">
                <label htmlFor="childrenCount">Met hoeveel kinderen komen jullie? <span className="required">*</span></label>
                <input
                    type="number"
                    id="childrenCount"
                    name="childrenCount"
                    min="1" max="50"
                    required
                    value={formData.childrenCount}
                    onChange={handleChange}
                />
                <small className="form-text">Voer een nummer in van <strong>1</strong> tot <strong>50</strong>.</small>
            </div>


            {/* Food Option */}
            <div className="form-group">
                <label>Wil je na het kinderfeestje nog blijven eten? <span className="required">*</span></label>
                <small className="form-text">Reken dan ongeveer 30 min. aan extra tijd voor het feestje.</small>
                <div className="radio-group">
                    {[
                        'Ja leuk! We willen graag frietjes met snacks eten',
                        'Ja leuk! We willen graag pizza blijven eten!',
                        'Ja leuk! We willen graag voor de kinderen van de kinderkaart van Carras eten uitkiezen.',
                        'Nee dankjewel, er zit al eten bij het kinderfeestje inbegrepen.',
                        'Nee dankjewel, we eten thuis of ergens anders.'
                    ].map((option) => (
                        <label key={option} className="radio-label">
                            <input
                                type="radio"
                                name="foodOption"
                                value={option}
                                required
                                onChange={handleChange}
                                checked={formData.foodOption === option}
                            />
                            {option}
                        </label>
                    ))}
                </div>
            </div>

            {/* Consent */}
            <div className="form-group">
                <label>Instemming <span className="required">*</span></label>
                <div className="checkbox-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            name="consent"
                            required
                            checked={formData.consent}
                            onChange={handleChange}
                        />
                        Ik ga akkoord met de algemene voorwaarden.
                    </label>
                </div>
                <small className="form-text">
                    Ik heb het <a href="#">privacybeleid</a> en de <a href="#">algemene voorwaarden</a> gelezen. Ik ga akkoord dat mijn gegevens worden verwerkt volgens het privacybeleid.
                </small>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Versturen</button>
        </form >
    );
};

export default KinderfeestjesForm;
