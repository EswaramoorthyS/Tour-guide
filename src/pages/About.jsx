import PageHero from '../components/PageHero.jsx';
import { staff, agency } from '../data/site.js';

function About() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle={`The story behind ${agency.name}`}
        image="https://picsum.photos/seed/about-wanderly/1600/600"
      />

      <section className="section">
        <h2 className="section-title">Our Story</h2>
        <p className="section-text">
          {agency.name} was founded to make world travel easier to plan and safer to enjoy. We organize
          destinations by country, state, and city, so you can go from "where should I go" to a confirmed
          itinerary in minutes — complete with maps, activities, and the safety information you need.
        </p>
        <p className="section-text">
          Every destination in our guide is backed by local safety protocols, health guidance, and insurance
          options, so you can focus on the experience, not the logistics.
        </p>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">Why Travel With Us</h2>
        <div className="feature-grid">
          <div className="feature-item">
            <h4>Structured Destination Guides</h4>
            <p>Country → State → City, with the top 10 places to visit in every city.</p>
          </div>
          <div className="feature-item">
            <h4>Interactive Maps</h4>
            <p>Zoomable maps pinned with every recommended place, right on the city page.</p>
          </div>
          <div className="feature-item">
            <h4>Safety-First Guidance</h4>
            <p>Riding, health, government, and museum protocols for every trip.</p>
          </div>
          <div className="feature-item">
            <h4>Insurance Built In</h4>
            <p>Compare and choose a travel insurance plan before you book.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Meet Our Team</h2>
        <div className="staff-grid">
          {staff.map((member) => (
            <div key={member.id} className="staff-card">
              <img src={member.image} alt={member.name} loading="lazy" />
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default About;
