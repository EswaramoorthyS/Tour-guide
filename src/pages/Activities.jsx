import PageHero from '../components/PageHero.jsx';
import Card from '../components/Card.jsx';
import { activities, travelerPersonas } from '../data/activities.js';

function Activities() {
  return (
    <>
      <PageHero
        title="Activities"
        subtitle="Explore and enjoy every destination — adventure, culture, water, and more"
        image="https://picsum.photos/seed/activities-hero/1600/600"
      />

      <section className="section">
        <h2 className="section-title">Explore &amp; Enjoy With Us</h2>
        <div className="persona-grid">
          <div className="persona-card">
            <img src={travelerPersonas.boy.image} alt={travelerPersonas.boy.name} />
            <h4>{travelerPersonas.boy.name}</h4>
            <p>{travelerPersonas.boy.role}</p>
            <p className="persona-quote">
              "From off-road rides to trekking trails — I always check the safety protocol before I go."
            </p>
          </div>
          <div className="persona-card">
            <img src={travelerPersonas.girl.image} alt={travelerPersonas.girl.name} />
            <h4>{travelerPersonas.girl.name}</h4>
            <p>{travelerPersonas.girl.role}</p>
            <p className="persona-quote">
              "Museums and heritage sites are my favorite — I make sure to follow site etiquette and keep my
              travel insurance handy."
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <h2 className="section-title">Things To Do</h2>
        <div className="card-grid">
          {activities.map((activity) => (
            <Card key={activity.id} image={activity.image} title={activity.name} description={activity.description}>
              <p className="card-note">Best at: {activity.bestFor.join(', ')}</p>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}

export default Activities;
