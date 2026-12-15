import { Link } from 'react-router-dom';
import { countries } from '../data/destinations.js';
import PageHero from '../components/PageHero.jsx';
import Card from '../components/Card.jsx';

function Destinations() {
  return (
    <>
      <PageHero
        title="Destinations"
        subtitle="Pick a country to start exploring — state by state, city by city"
        image="https://picsum.photos/seed/destinations-hero/1600/600"
      />
      <section className="section">
        <div className="card-grid">
          {countries.map((country) => (
            <Card
              key={country.id}
              image={country.heroImage}
              title={`${country.flag} ${country.name}`}
              subtitle={`${country.continent} · ${country.states.length} states · ${country.states.reduce((n, s) => n + s.cities.length, 0)} cities`}
              description={country.description}
            >
              <Link to={`/destinations/${country.id}`} className="card-link">
                Explore {country.name} →
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}

export default Destinations;
