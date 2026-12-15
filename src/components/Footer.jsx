import { Link } from 'react-router-dom';
import { agency, navLinks } from '../data/site.js';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h3>{agency.name}</h3>
          <p>{agency.tagline}</p>
          <p>{agency.address}</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li>Phone: {agency.phone}</li>
            <li>WhatsApp: {agency.whatsapp}</li>
            <li>Email: {agency.email}</li>
            <li>24/7 Travel Assistance</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Travel Essentials</h4>
          <ul>
            <li><Link to="/safety">Safety & Protocols</Link></li>
            <li><Link to="/insurance">Travel Insurance</Link></li>
            <li><Link to="/activities">Activities</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} {agency.name}. All rights reserved. Travel the world, safely.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
