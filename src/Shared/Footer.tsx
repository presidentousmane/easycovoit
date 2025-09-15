import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3 colfooter0">
                        <i className="bi bi-car-front-fill text-primary fs-4"></i>
                            <p>Notre équipe travaille pour vous offrir des conseils fidèles, des offres originales.</p>
                            <p><a href="#fac" className="a">Notre équipe</a></p>
                        </div>
                        <div className="col-md-4 offset-md-1 colfooter1">
                            <h3>Contact</h3>
                            <p><i className="fas fa-map-marker-alt"></i> Université Tertiaire Technologique LOKO Avenue Blanchar Marcory</p>
                            <p><i className="fas fa-phone"></i> Téléphone: 05 66 18 82 10</p>
                            <p><i className="fas fa-envelope"></i> Email: <a href="mailto:support@wegocom.com" className="a">support@EasyCovoit.com</a></p>
                        </div>
                        <div className="col-md-4 footer-links colfooter2">
                            <h3>Liens</h3>
                            <p><a className="scroll-link a" href="#top-content">Accueil</a></p>
                            <p><Link className="nav-link" to="/proposer"><i className="bi bi-plus-circle-fill me-1"></i>Proposer un trajet</Link></p>
                            <p><Link className="nav-link" to="/trajets"><i className="bi bi-search me-1"></i>Rechercher un trajet</Link></p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="row rowfooter">
                    <div className="col-md-6 footer-copyright">
                            &copy; {new Date().getFullYear()}, powered by Ousmane koné
                        </div>
                        <div className="col-md-6 footer-social">
                            <button className="btn btn-link" onClick={() => window.open('https://facebook.com', '_blank')}>
                                <i className="fab fa-facebook-f"></i>
                            </button>
                            <button className="btn btn-link" onClick={() => window.open('https://twitter.com', '_blank')}>
                                <i className="fab fa-twitter"></i>
                            </button>
                            <button className="btn btn-link" onClick={() => window.open('https://plus.google.com', '_blank')}>
                                <i className="fab fa-google-plus-g"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;