import React, { useState } from 'react';

const AppointmentForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        date: '',
        department: 'General'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Appointment Request Sent for ${formData.name}`);
        // Here you would integrate with a backend
    };

    return (
        <section className="appointment" id="appointment">
            <div className="container">
                <div className="form-container">
                    <h2 className="section-title" style={{ marginBottom: '1.5rem', textAlign: 'left' }}>Book Appointment</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                className="form-input"
                                required
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                required
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Preferred Date</label>
                            <input
                                type="date"
                                name="date"
                                className="form-input"
                                required
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Department</label>
                            <select name="department" className="form-input" onChange={handleChange}>
                                <option>General Practice</option>
                                <option>Cardiology</option>
                                <option>Pediatrics</option>
                                <option>Neurology</option>
                            </select>
                        </div>
                        <button type="submit" className="cta-button" style={{ width: '100%' }}>
                            Confirm Booking
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default AppointmentForm;
