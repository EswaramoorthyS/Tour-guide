import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import { agency, faqs } from '../data/site.js';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        title="Contact & Support"
        subtitle="Plan your trip, ask about insurance, or get safety guidance"
        image="https://picsum.photos/seed/contact-wanderly/1600/600"
      />

      <section className="section">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="section-title">Get in Touch</h2>
            <ul className="feature-list">
              <li>Address: {agency.address}</li>
              <li>Phone: {agency.phone}</li>
              <li>WhatsApp: {agency.whatsapp}</li>
              <li>Email: {agency.email}</li>
              <li>24/7 Travel Assistance</li>
            </ul>
            <div className="map-placeholder">Map: {agency.address}</div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2 className="section-title">Send Us a Message</h2>
            <label>
              Full Name
              <input type="text" name="name" required placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" name="email" required placeholder="you@example.com" />
            </label>
            <label>
              Interested Destination
              <input type="text" name="destination" placeholder="e.g. Kerala, India" />
            </label>
            <label>
              Subject
              <select name="subject" defaultValue="Trip Planning">
                <option>Trip Planning</option>
                <option>Travel Insurance</option>
                <option>Safety & Protocols</option>
                <option>Billing & Pricing</option>
                <option>Feedback / Complaint</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              Message
              <textarea name="message" rows={4} placeholder="How can we help?" required />
            </label>
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
            {submitted && <p className="form-success">Thank you! Our travel team will reach out shortly.</p>}
          </form>
        </div>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export default Contact;
