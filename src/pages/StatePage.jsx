import { Link, useParams } from 'react-router-dom';
import { findCountry, findState } from '../data/destinations.js';
import PageHero from '../components/PageHero.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import Card from '../components/Card.jsx';
import NotFound from './NotFound.jsx';

function StatePage() {
  const { countryId, stateId } = useParams();
  const country = findCountry(countryId);
  const state = findState(countryId, stateId);

  if (!country || !state) return <NotFound />;

  return (
    <>
      <PageHero
        title={state.name}
        subtitle={`${country.flag} ${country.name}`}
        image={state.cities[0]?.image}
      />
      <section className="section">
        <Breadcrumb
          trail={[
            { label: 'Home', to: '/' },
            { label: 'Destinations', to: '/destinations' },
            { label: country.name, to: `/destinations/${country.id}` },
            { label: state.name },
          ]}
        />
        <h2 className="section-title">Cities in {state.name}</h2>
        <div className="card-grid">
          {state.cities.map((city) => (
            <Card
              key={city.id}
              image={city.image}
              title={city.name}
              subtitle={`${city.places.length} top places to visit`}
              description={city.description}
            >
              <Link to={`/destinations/${country.id}/${state.id}/${city.id}`} className="card-link">
                See Top 10 Places →
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}

export default StatePage;
