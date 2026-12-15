import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { insurancePlans, claimSteps, emergencyContacts } from '../data/insurance.js';

function Insurance() {
  return (
    <>
      <PageHero
        title="Travel Insurance"
        subtitle="Protect your trip — medical, cancellation, baggage, and adventure cover"
        image="https://picsum.photos/seed/insurance-hero/1600/600"
      />

      <section className="section">
        <h2 className="section-title">Choose a Plan</h2>
        <div className="card-grid">
          {insurancePlans.map((plan) => (
            <div key={plan.id} className="plan-card">
              <h3>{plan.name}</h3>
              <p className="plan-price">{plan.price}</p>
              <ul className="feature-list">
                {plan.coverage.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn-primary">
                Get This Plan
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">How to File a Claim</h2>
        <ol className="claim-steps">
          {claimSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="section">
        <h2 className="section-title">Emergency Contacts</h2>
        <div className="feature-grid">
          {emergencyContacts.map((c) => (
            <div key={c.label} className="feature-item">
              <h4>{c.label}</h4>
              <p>{c.value}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Insurance;
