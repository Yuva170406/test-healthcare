import React from 'react';

const Navbar = () => {
    return (
        <nav className="navbar glass">
            <div className="container navbar-content">
                <a href="#" className="logo">HealthCare+</a>
                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#appointment">Book Now</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
