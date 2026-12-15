import { Link } from 'react-router-dom';
import { countries, allCities } from '../data/destinations.js';
import { activities } from '../data/activities.js';
import { agency } from '../data/site.js';
import Card from '../components/Card.jsx';

function Home() {
  const featuredCities = allCities().slice(0, 3);

  return (
    <>
      <section className="hero" style={{ backgroundImage: 'url(https://picsum.photos/seed/world-hero/1600/900)' }}>
        <div className="hero-overlay">
          <h1>{agency.name}</h1>
          <p className="hero-tagline">{agency.tagline}</p>
          <p className="hero-sub">
            Worldwide Destinations • Country → State → City Guides • Interactive Maps • Activities • Travel
            Safety &amp; Insurance
          </p>
          <div className="hero-actions">
            <Link to="/destinations" className="btn btn-primary">
              Explore Destinations
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Plan My Trip
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Countries We Cover</h2>
        <p className="section-text">
          Drill down from country, to state, to city — each city page lists the top 10 places to visit with
          an interactive map you can zoom into.
        </p>
        <div className="card-grid">
          {countries.map((country) => (
            <Card
              key={country.id}
              image={country.heroImage}
              title={`${country.flag} ${country.name}`}
              subtitle={`${country.continent} · ${country.states.length} states covered`}
              description={country.description}
            >
              <Link to={`/destinations/${country.id}`} className="card-link">
                Explore {country.name} →
              </Link>
            </Card>
          ))}
        </div>
        <div className="center">
          <Link to="/destinations" className="btn btn-primary">
            View All Destinations
          </Link>
        </div>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">Featured Cities</h2>
        <div className="card-grid">
          {featuredCities.map(({ country, state, city }) => (
            <Card
              key={city.id}
              image={city.image}
              title={city.name}
              subtitle={`${state.name}, ${country.name}`}
              description={city.description}
            >
              <Link to={`/destinations/${country.id}/${state.id}/${city.id}`} className="card-link">
                See Top 10 Places →
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Popular Activities</h2>
        <div className="card-grid">
          {activities.slice(0, 3).map((a) => (
            <Card key={a.id} image={a.image} title={a.name} description={a.description} />
          ))}
        </div>
        <div className="center">
          <Link to="/activities" className="btn btn-outline">
            See All Activities
          </Link>
        </div>
      </section>

      <section className="section section-alt promo-banner">
        <h2>Travel Prepared, Travel Safe</h2>
        <p>Review riding safety, health guidelines, government protocols, and insurance plans before you go.</p>
        <div className="hero-actions">
          <Link to="/safety" className="btn btn-primary">
            Safety &amp; Protocols
          </Link>
          <Link to="/insurance" className="btn btn-outline-dark">
            Travel Insurance
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
