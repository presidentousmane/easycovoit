import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../Shared/Header';
import Footer from '../../Shared/Footer';
import './HomePage.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';

interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    id: 1,
    icon: 'fas fa-life-ring',
    title: 'Service Client 24/24 et 7/7',
    description: 'Assistance et accueil téléphonique 24/7 avec nos experts qui répondent à vos questions.',
  },
  {
    id: 2,
    icon: 'fas fa-bullhorn',
    title: 'Comment proposer un trajet',
    description: 'Permet aux conducteurs de publier une annonce pour trouver des passagers partageant le même trajet.',
  },
  {
    id: 3,
    icon: 'fas fa-eye',
    title: 'Vous pouvez compter sur nous',
    description: 'Nous vous accompagnons dans votre trajet et vous prévenons 20 min avant le départ.',
  },
  {
    id: 4,
    icon: 'fas fa-shield-alt',
    title: 'Sécurité renforcée',
    description: 'Chaque trajet est vérifié et sécurisé pour votre tranquillité tout au long du parcours.',
  },
];

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const depart = (form.depart as HTMLInputElement).value;
    const arrivee = (form.arrivee as HTMLInputElement).value;
    const date = (form.date as HTMLInputElement).value;
    const personnes = (form.personnes as HTMLInputElement).value;
    const bagage = (form.bagage as HTMLInputElement).checked;

    // Navigate de manière sécurisée
    navigate('/trajets', {
      state: { depart, arrivee, date, personnes, bagage },
      replace: false,
    });
  };

  return (
    <div className="home-page">
      <Header />

      {/* Carousel et recherche */}
      <div className="carousel-container">
        <div className="carousel-content">
          <div className="welcome-text">
            <h1>Bienvenue sur <strong>We EasyCovoit!!</strong></h1>
            <p>Et vous, qui allez-vous retrouver ?<br />Choisissez le trajet qui vous convient le mieux.</p>
          </div>

          <div className="search-box">
            <h3><i className="fa fa-road"></i> Où allez-vous ?</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <i className="fa fa-map-marker"></i>
                <input type="text" className="form-control" name="depart" placeholder="Départ" required />
              </div>
              <div className="form-group">
                <i className="fa fa-map-marker"></i>
                <input type="text" className="form-control" name="arrivee" placeholder="Destination" required />
              </div>
              <div className="form-group">
                <i className="fa fa-calendar"></i>
                <input type="date" className="form-control" name="date" required />
              </div>
              <div className="form-group">
                <i className="fa fa-users"></i>
                <input type="number" className="form-control" name="personnes" placeholder="2 Personnes" min={1} defaultValue={2} />
              </div>
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="bagage" name="bagage" />
                <label className="form-check-label" htmlFor="bagage">Bagage Autorisé</label>
              </div>
              <button type="submit" className="btn btn-success w-100 mt-3">Soumettre</button>
            </form>
          </div>
        </div>
      </div>

      {/* Section Features */}
      <section className="features d-flex flex-wrap justify-content-around py-5">
        {features.map(feature => (
          <div className="feature-card" key={feature.id}>
            <div className="icon">
              <i className={feature.icon}></i>
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <a href="/fac" className="a">En savoir plus</a>
          </div>
        ))}
      </section>

      {/* Section Inscription */}
      <section id="sectionMilieu" className="p-5">
        <div className="dark-overlay py-5">
          <div className="container pt-5 inscriremv">
            <h2 className="display-5 d-inline mylead mb-4">
              N'hésitez plus, abonnez vous maintenant !
            </h2>

            <form method="post" action="/presinscription" className="form-inline d-flex flex-wrap align-items-center gap-2">
              <div className="form-group">
                <div className="wrap-input10i">
                  <input className="input10i" type="text" name="nom" placeholder="Nom" />
                  <span className="focus-input10i"></span>
                  <span className="symbol-input10i"><i className="fa fa-user" aria-hidden="true"></i></span>
                </div>
              </div>

              <div className="form-group">
                <div className="wrap-input10i">
                  <input className="input10i" type="email" name="email" placeholder="Email" />
                  <span className="focus-input10i"></span>
                  <span className="symbol-input10i"><i className="fa fa-envelope" aria-hidden="true"></i></span>
                </div>
              </div>

              <button type="submit" className="btn btn-info">Inscrire</button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
