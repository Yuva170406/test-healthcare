import React from 'react';

const servicesData = [
    { title: 'Cardiology', icon: '❤️', description: 'Expert heart care and diagnostics.' },
    { title: 'Neurology', icon: '🧠', description: 'Advanced neurological disorders treatment.' },
    { title: 'Pediatrics', icon: '👶', description: 'Comprehensive care for children and infants.' },
    { title: 'Orthopedics', icon: '🦴', description: 'Treatment for bone and joint conditions.' },
    { title: 'General Surgery', icon: '⚕️', description: 'Minimally invasive surgical procedures.' },
    { title: 'Emergency', icon: '🚑', description: '24/7 Priority emergency services.' },
];

const Services = () => {
    return (
        <section className="services" id="services">
            <div className="container">
                <h2 className="section-title">Our Services</h2>
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
