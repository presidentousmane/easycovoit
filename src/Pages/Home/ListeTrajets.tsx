import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../Shared/Header";
import Footer from "../../Shared/Footer";
import { collection, getDocs, doc, getDoc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { getAuth } from "firebase/auth";
import "bootstrap/dist/css/bootstrap.min.css";

interface User {
  prenom: string;
  phone?: string;
  email?: string;
  photoURL?: string;
}

interface Trajet {
  id: string;
  conducteurId: string | null;
  depart: string;
  arrivee: string;
  date: string;
  heure: string;
  places: number;
  prix: number;
  info?: string;
  conducteur?: User;
}

const ListeTrajets: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [trajets, setTrajets] = useState<Trajet[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const auth = getAuth();
  const userId = auth.currentUser?.uid;

  const { depart, arrivee, date } = location.state || {};

  useEffect(() => {
    const fetchTrajets = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "trajets"));
        let liste: Trajet[] = querySnapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          conducteurId: docSnap.data().conducteurId ?? null,
          depart: docSnap.data().depart || "",
          arrivee: docSnap.data().arrivee || "",
          date: docSnap.data().date || "",
          heure: docSnap.data().heure || "",
          places: docSnap.data().places || 0,
          prix: docSnap.data().prix || 0,
          info: docSnap.data().info || "",
          conducteur: { prenom: "Inconnu" },
        }));

        const trajetsAvecConducteurs = await Promise.all(
          liste.map(async (trajet) => {
            if (trajet.conducteurId) {
              try {
                const userDoc = await getDoc(doc(db, "users", trajet.conducteurId));
                trajet.conducteur = userDoc.exists()
                  ? (userDoc.data() as User)
                  : { prenom: "Supprimé" };
              } catch (err) {
                console.warn("Erreur récupération conducteur:", err);
                trajet.conducteur = { prenom: "Erreur" };
              }
            }
            return trajet;
          })
        );

        let filtres = trajetsAvecConducteurs;
        if (depart || arrivee || date) {
          filtres = filtres.filter((trajet) => {
            return (
              (!depart || (trajet.depart && trajet.depart.toLowerCase().includes(depart.toLowerCase()))) &&
              (!arrivee || (trajet.arrivee && trajet.arrivee.toLowerCase().includes(arrivee.toLowerCase()))) &&
              (!date || trajet.date === date)
            );
          });
        }

        setTrajets(filtres);
      } catch (error) {
        console.error("Erreur lors de la récupération des trajets :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrajets();
  }, [depart, arrivee, date]);

  const handleVoirDetails = (trajet: Trajet) => {
    navigate("/details", { state: trajet });
  };

  const handleSupprimerMonTrajet = async (trajetId: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce trajet ?")) return;
    try {
      await deleteDoc(doc(db, "trajets", trajetId));
      setTrajets((prev) => prev.filter((t) => t.id !== trajetId));
      alert("Votre trajet a été supprimé !");
    } catch (err) {
      console.error("Erreur lors de la suppression :", err);
      alert("Impossible de supprimer le trajet.");
    }
  };

  const handleModifierMonTrajet = (trajet: Trajet) => {
    navigate("/modifier-trajet", { state: trajet });
  };

  return (
    <div>
      <Header />
      <main className="container py-4">
        <h2 className="mb-4 text-center">🛣️ Résultats de recherche</h2>

        <div style={{ minHeight: "200px" }}>
          {loading && (
            <div className="d-flex justify-content-center align-items-center" role="status" aria-live="polite">
              <div className="spinner-border text-primary" aria-hidden="true" />
              <span className="ms-2">Chargement...</span>
            </div>
          )}

          {!loading && trajets.length === 0 && <p className="text-center">Aucun trajet trouvé pour ces critères.</p>}

          {!loading && trajets.length > 0 && (
            <div className="row">
              {trajets.map((t) => (
                <div className="col-md-4 mb-4" key={t.id}>
                  <div
                    className={`card shadow-sm h-100 position-relative ${
                      t.conducteurId === userId ? "border border-primary" : ""
                    }`}
                  >
                    {t.conducteurId === userId && (
                      <span className="badge bg-primary position-absolute m-2">Votre trajet</span>
                    )}

                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title">{t.depart} ➜ {t.arrivee}</h5>
                      <p className="card-text">
                        <strong>Date:</strong> {t.date}<br />
                        <strong>Heure:</strong> {t.heure}<br />
                        <strong>Places:</strong> {t.places}<br />
                        <strong>Prix:</strong> {t.prix} FCFA<br />
                        {t.info && <><strong>Infos:</strong> {t.info}<br /></>}

                        {t.conducteur && (
                          <>
                            <hr />
                            <strong>Conducteur:</strong> {t.conducteur.prenom || "Inconnu"}<br />
                            {t.conducteur.phone && <small className="text-muted">📞 {t.conducteur.phone}</small>}<br />
                            {t.conducteur.email && <small className="text-muted">✉️ {t.conducteur.email}</small>}
                          </>
                        )}
                      </p>

                      {t.conducteur && (
                        <div className="mt-auto d-flex flex-wrap gap-2">
                          {t.conducteur.phone && (
                            <>
                              <a href={`tel:${t.conducteur.phone}`} className="btn btn-sm btn-success flex-grow-1">Appeler</a>
                              <a href={`sms:${t.conducteur.phone}`} className="btn btn-sm btn-warning flex-grow-1">SMS</a>
                            </>
                          )}
                          {t.conducteur.email && (
                            <a href={`mailto:${t.conducteur.email}`} className="btn btn-sm btn-info text-white flex-grow-1">Email</a>
                          )}
                        </div>
                      )}

                      <button className="btn btn-primary w-100 mt-3" onClick={() => handleVoirDetails(t)}>
                        Voir les détails
                      </button>

                      {t.conducteurId === userId && (
                        <>
                          <button
                            className="btn btn-sm btn-warning w-100 mt-2"
                            onClick={() => handleModifierMonTrajet(t)}
                          >
                            Modifier
                          </button>
                          <button
                            className="btn btn-sm btn-danger w-100 mt-2"
                            onClick={() => handleSupprimerMonTrajet(t.id)}
                          >
                            Supprimer
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ListeTrajets;
