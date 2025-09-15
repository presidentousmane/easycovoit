import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, NavDropdown, Container, Button } from 'react-bootstrap';
import { auth, db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';

const Header: React.FC = () => {
  const [initiale, setInitiale] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const user = auth.currentUser;
      if (user) {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data.prenom) {
            setInitiale(data.prenom.charAt(0).toUpperCase());
          } else {
            setInitiale(user.email?.charAt(0).toUpperCase() ?? null);
          }
        } else {
          setInitiale(user.email?.charAt(0).toUpperCase() ?? null);
        }
      }
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setInitiale(null);
    navigate('/connexion');
  };

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold d-flex align-items-center gap-2">
          <i className="bi bi-car-front-fill text-primary fs-4"></i> EasyCovoit
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              <i className="bi bi-house-door-fill me-1"></i>Accueil
            </Nav.Link>
            <Nav.Link as={Link} to="/proposer">
              <i className="bi bi-plus-circle-fill me-1"></i>Proposer un trajet
            </Nav.Link>
            <Nav.Link as={Link} to="/trajets">
              <i className="bi bi-search me-1"></i>Rechercher un trajet
            </Nav.Link>
            <Nav.Link as={Link} to="/proposer-demande">
              <i className="bi bi-pencil-square me-1"></i>Faire une demande
            </Nav.Link>
            <Nav.Link as={Link} to="/demandes">
              <i className="bi bi-people-fill me-1"></i>Voir les demandes
            </Nav.Link>
            <Nav.Link as={Link} to="#">
              <i className="bi bi-envelope-fill me-1"></i>Contact
            </Nav.Link>
          </Nav>

          {initiale ? (
            <Nav>
              <NavDropdown
                title={
                  <span className="btn btn-primary rounded-circle d-flex justify-content-center align-items-center"
                        style={{ width: '40px', height: '40px', fontSize: '1.2rem' }}>
                    {initiale}
                  </span>
                }
                align="end"
                id="user-dropdown"
              >
                <NavDropdown.Item onClick={() => navigate('/mon-compte')}>
                  <i className="bi bi-person-fill me-2"></i>Mon compte
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => navigate('/mes-trajets')}>
                  <i className="bi bi-list-ul me-2"></i>Mes trajets
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => navigate('/mes-demandes')}>
                  <i className="bi bi-list-check me-2"></i>Mes demandes
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout} className="text-danger">
                  <i className="bi bi-box-arrow-right me-2"></i>Déconnexion
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          ) : (
            <div className="d-flex gap-2">
              <Button variant="outline-primary" onClick={() => navigate('/connexion')}>
                <i className="bi bi-box-arrow-in-right me-1"></i>Connexion
              </Button>
              <Button variant="primary" onClick={() => navigate('/inscription')}>
                <i className="bi bi-person-plus-fill me-1"></i>Inscription
              </Button>
            </div>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
