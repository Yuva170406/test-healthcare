import React from 'react';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="container hero-content">
                <h1>Your Health, Our Priority</h1>
                <p>Experience world-class healthcare with our team of expert doctors. We provide comprehensive medical services tailored to your needs.</p>
                <button className="cta-button" onClick={() => document.getElementById('appointment').scrollIntoView({ behavior: 'smooth' })}>
                    Book an Appointment
                </button>
            </div>
        </section>
    );
};

export default Hero;
