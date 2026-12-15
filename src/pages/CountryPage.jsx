import { Link, useParams } from 'react-router-dom';
import { findCountry } from '../data/destinations.js';
import PageHero from '../components/PageHero.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import Card from '../components/Card.jsx';
import NotFound from './NotFound.jsx';

function CountryPage() {
  const { countryId } = useParams();
  const country = findCountry(countryId);

  if (!country) return <NotFound />;

  return (
    <>
      <PageHero
        title={`${country.flag} ${country.name}`}
        subtitle={country.description}
        image={country.heroImage}
      />
      <section className="section">
        <Breadcrumb
          trail={[
            { label: 'Home', to: '/' },
            { label: 'Destinations', to: '/destinations' },
            { label: country.name },
          ]}
        />
        <h2 className="section-title">States &amp; Provinces in {country.name}</h2>
        <div className="card-grid">
          {country.states.map((state) => (
            <Card
              key={state.id}
              image={state.cities[0]?.image}
              title={state.name}
              subtitle={`${state.cities.length} cities covered`}
              description={`Explore top destinations across ${state.cities.map((c) => c.name).join(', ')}.`}
            >
              <Link to={`/destinations/${country.id}/${state.id}`} className="card-link">
                Explore {state.name} →
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}

export default CountryPage;
