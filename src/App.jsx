import { Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Destinations from './pages/Destinations.jsx';
import CountryPage from './pages/CountryPage.jsx';
import StatePage from './pages/StatePage.jsx';
import CityPage from './pages/CityPage.jsx';
import Activities from './pages/Activities.jsx';
import Safety from './pages/Safety.jsx';
import Insurance from './pages/Insurance.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  return (
    <div className="site">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:countryId" element={<CountryPage />} />
          <Route path="/destinations/:countryId/:stateId" element={<StatePage />} />
          <Route path="/destinations/:countryId/:stateId/:cityId" element={<CityPage />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/insurance" element={<Insurance />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
