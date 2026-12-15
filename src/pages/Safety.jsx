import PageHero from '../components/PageHero.jsx';
import { safetyCategories } from '../data/safety.js';
import { travelerPersonas } from '../data/activities.js';

function Safety() {
  return (
    <>
      <PageHero
        title="Safety & Protocols"
        subtitle="Riding, health, government, and museum guidelines for every trip"
        image="https://picsum.photos/seed/safety-hero/1600/600"
      />

      <section className="section">
        <div className="persona-banner">
          <img src={travelerPersonas.boy.image} alt={travelerPersonas.boy.name} />
          <img src={travelerPersonas.girl.image} alt={travelerPersonas.girl.name} />
          <p>
            Our travelers {travelerPersonas.boy.name} and {travelerPersonas.girl.name} follow these protocols
            on every trip — so should you.
          </p>
        </div>

        {safetyCategories.map((category) => (
          <div key={category.id} className="safety-block">
            <img src={category.image} alt={category.name} className="safety-image" loading="lazy" />
            <div className="safety-content">
              <h2 className="section-title left">{category.name}</h2>
              <ul className="feature-list">
                {category.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

export default Safety;
