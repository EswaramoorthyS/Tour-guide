import { useParams } from 'react-router-dom';
import { findCountry, findState, findCity } from '../data/destinations.js';
import PageHero from '../components/PageHero.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import MapView from '../components/MapView.jsx';
import NotFound from './NotFound.jsx';

function CityPage() {
  const { countryId, stateId, cityId } = useParams();
  const country = findCountry(countryId);
  const state = findState(countryId, stateId);
  const city = findCity(countryId, stateId, cityId);

  if (!country || !state || !city) return <NotFound />;

  return (
    <>
      <PageHero title={city.name} subtitle={`${state.name}, ${country.name}`} image={city.image} />
      <section className="section">
        <Breadcrumb
          trail={[
            { label: 'Home', to: '/' },
            { label: 'Destinations', to: '/destinations' },
            { label: country.name, to: `/destinations/${country.id}` },
            { label: state.name, to: `/destinations/${country.id}/${state.id}` },
            { label: city.name },
          ]}
        />
        <p className="section-text">{city.description}</p>

        <h2 className="section-title">Map of Top 10 Places</h2>
        <p className="section-note center">Zoom in or out and click a marker to see place details.</p>
        <MapView center={[city.lat, city.lng]} places={city.places} />
      </section>

      <section className="section section-alt">
        <h2 className="section-title">Top 10 Places to Visit in {city.name}</h2>
        <div className="place-list">
          {city.places.map((place) => (
            <div key={place.id} className="place-row">
              <img src={`https://picsum.photos/seed/${place.image}/400/280`} alt={place.name} loading="lazy" className="place-image" />
              <div className="place-info">
                <span className="place-rank">#{place.rank}</span>
                <h3>{place.name}</h3>
                <p className="place-category">{place.category}</p>
                <p>{place.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default CityPage;
