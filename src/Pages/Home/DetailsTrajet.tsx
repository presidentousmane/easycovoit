// src/components/Trajets/DetailsTrajet.tsx
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Header from "../../Shared/Header";
import Footer from "../../Shared/Footer";
import { db } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import "bootstrap-icons/font/bootstrap-icons.css";

interface Trajet {
  id: string;
  conducteurId: string | null;
  depart: string;
  arrivee: string;
  date: any; // string ou Firestore Timestamp
  heure: string;
  places: number;
  prix: number;
  info?: string;
}

const DetailsTrajet: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const trajet = location.state as Trajet | undefined;

  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSendMessage = async () => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      alert("Vous devez être connecté pour envoyer un message.");
      return;
    }

    if (!message.trim()) {
      alert("Le message ne peut pas être vide.");
      return;
    }

    if (!trajet || !trajet.conducteurId) {
      alert("Impossible de trouver le conducteur pour ce trajet.");
      return;
    }

    if (trajet.conducteurId === user.uid) {
      alert("Vous ne pouvez pas vous envoyer un message à vous-même.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "messages"), {
        trajetId: trajet.id,
        senderId: user.uid,
        receiverId: trajet.conducteurId,
        text: message,
        timestamp: serverTimestamp(),
      });
      setSuccess(true);
      setMessage("");
    } catch (error) {
      console.error("Erreur lors de l'envoi du message :", error);
      alert("Erreur lors de l'envoi du message. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (success) {
      timer = setTimeout(() => {
        navigate("/messagerie");
      }, 2500);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [success, navigate]);

  const formatDate = (date: any) => {
    if (!date) return "";
    const jsDate = date?.toDate ? date.toDate() : new Date(date);
    return jsDate.toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (timeString: string) => timeString;

  if (!trajet) {
    return (
      <div className="min-vh-100 d-flex flex-column">
        <Header />
        <main className="container py-5 flex-grow-1">
          <div className="text-center">
            <div className="alert alert-warning" role="alert">
              <i className="bi bi-exclamation-triangle me-2"></i>
              Aucun détail de trajet disponible.
            </div>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/trajets")}
            >
              <i className="bi bi-arrow-left me-2"></i>
              Retour aux trajets
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Header />
      <main className="container py-5 flex-grow-1">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none">
                <i className="bi bi-house me-1"></i>Accueil
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link to="/trajets" className="text-decoration-none">
                <i className="bi bi-list me-1"></i>Trajets
              </Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Détails du trajet
            </li>
          </ol>
        </nav>

        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex align-items-center mb-3">
              <div className="bg-primary rounded-circle p-3 me-3">
                <i className="bi bi-car-front text-white fs-4"></i>
              </div>
              <div>
                <h1 className="h2 mb-0">Détails du trajet</h1>
                <p className="text-muted mb-0">
                  <i className="bi bi-calendar-event me-1"></i>
                  {formatDate(trajet.date)} à {formatTime(trajet.heure)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          {/* Infos principales */}
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-header bg-primary text-white">
                <h3 className="h5 mb-0">
                  <i className="bi bi-info-circle me-2"></i>
                  Informations du trajet
                </h3>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <i className="bi bi-geo-alt text-primary fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Départ</small>
                        <strong>{trajet.depart}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <i className="bi bi-geo-alt-fill text-success fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Destination</small>
                        <strong>{trajet.arrivee}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <i className="bi bi-calendar-date text-info fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Date</small>
                        <strong>{formatDate(trajet.date)}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <i className="bi bi-clock text-warning fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Heure</small>
                        <strong>{formatTime(trajet.heure)}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <i className="bi bi-people text-danger fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Places disponibles</small>
                        <strong>{trajet.places} place(s)</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center p-3 bg-light rounded">
                      <i className="bi bi-currency-exchange text-success fs-4 me-3"></i>
                      <div>
                        <small className="text-muted d-block">Prix par personne</small>
                        <strong>{trajet.prix} FCFA</strong>
                      </div>
                    </div>
                  </div>
                </div>
                {trajet.info && (
                  <div className="mt-4">
                    <h5 className="mb-3">
                      <i className="bi bi-chat-text me-2"></i>
                      Informations complémentaires
                    </h5>
                    <div className="p-3 bg-light rounded">
                      <p className="mb-0">{trajet.info}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Contact conducteur */}
            <div className="text-center mb-4">
              <button
                className="btn btn-primary btn-lg px-5"
                onClick={() => setShowForm(true)}
                disabled={showForm}
              >
                <i className="bi bi-chat-dots me-2"></i>
                Contacter le conducteur
              </button>
            </div>

            {/* Bloc message (formulaire + succès) */}
            {showForm && (
              <div className="card shadow-sm border-0 mb-4">
                <div className={`card-header ${success ? "bg-success text-white" : "bg-success text-white"}`}>
                  <h4 className="h6 mb-0">
                    <i className="bi bi-envelope me-2"></i>
                    {success ? "Message envoyé" : "Envoyer un message au conducteur"}
                  </h4>
                </div>
                <div className="card-body">
                  {success ? (
                    <div className="alert alert-success mb-0">
                      <i className="bi bi-check-circle-fill me-2 fs-4"></i>
                      Message envoyé avec succès !<br />
                      Vous allez être redirigé vers votre messagerie...
                    </div>
                  ) : (
                    <>
                      <div className="mb-3">
                        <label htmlFor="message" className="form-label">Votre message</label>
                        <textarea
                          className="form-control"
                          id="message"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Décrivez votre demande, posez vos questions..."
                          maxLength={500}
                        />
                        <div className="form-text text-end">
                          {message.length}/500 caractères
                        </div>
                      </div>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-success flex-grow-1"
                          onClick={handleSendMessage}
                          disabled={loading || !message.trim()}
                        >
                          {loading ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2"></span>
                              Envoi...
                            </>
                          ) : (
                            <>
                              <i className="bi bi-send me-2"></i>
                              Envoyer
                            </>
                          )}
                        </button>
                        <button
                          className="btn btn-outline-secondary"
                          onClick={() => setShowForm(false)}
                        >
                          <i className="bi bi-x-circle me-2"></i>
                          Annuler
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-header bg-info text-white">
                <h4 className="h6 mb-0">
                  <i className="bi bi-lightning me-2"></i>
                  Actions rapides
                </h4>
              </div>
              <div className="card-body">
                <div className="d-grid gap-2">
                  <button className="btn btn-outline-primary" onClick={() => navigate("/trajets")}>
                    <i className="bi bi-search me-2"></i>
                    Rechercher d'autres trajets
                  </button>
                  <button className="btn btn-outline-success" onClick={() => navigate("/proposer")}>
                    <i className="bi bi-plus-circle me-2"></i>
                    Proposer un trajet
                  </button>
                  <button className="btn btn-outline-info" onClick={() => navigate("/messagerie")}>
                    <i className="bi bi-chat-square-text me-2"></i>
                    Voir mes messages
                  </button>
                </div>
              </div>
            </div>
            <div className="card shadow-sm border-0">
              <div className="card-header bg-warning text-dark">
                <h4 className="h6 mb-0">
                  <i className="bi bi-shield-check me-2"></i>
                  Conseils de sécurité
                </h4>
              </div>
              <div className="card-body">
                <ul className="list-unstyled mb-0">
                  <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Vérifiez le profil du conducteur</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Privilégiez les trajets notés</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Échangez avant le départ</li>
                  <li><i className="bi bi-check-circle text-success me-2"></i>Respectez les horaires convenus</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DetailsTrajet;
