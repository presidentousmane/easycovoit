import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import Header from "../../Shared/Header";
import Footer from "../../Shared/Footer";

// --- Types ---
interface DemandeTrajet {
  id: string;
  depart: string;
  arrivee: string;
  date: string;
  places: number;
  info?: string;
  demandeurNom?: string;
  demandeurContact?: string;
  demandeurPhoto?: string;
}

// --- Composant principal ---
const ListeDemandes: React.FC = () => {
  const [demandes, setDemandes] = useState<DemandeTrajet[]>([]);
  const [loading, setLoading] = useState(true);

  // Récupération des demandes
  useEffect(() => {
    const fetchDemandes = async () => {
      try {
        const snapshot = await getDocs(collection(db, "demandes"));
        const liste = snapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() } as DemandeTrajet)
        );
        setDemandes(liste);
      } catch (error) {
        console.error("Erreur de chargement des demandes :", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDemandes();
  }, []);

  // --- Composant carte Demande ---
  const DemandeCard: React.FC<{ demande: DemandeTrajet }> = ({ demande }) => {
    return (
      <div className="col-md-4 mb-3" key={demande.id}>
        <div className="card shadow-sm p-3 h-100">
          {/* Infos trajet */}
          <h5 className="fw-bold">
            🚗 {demande.depart} ➜ {demande.arrivee}
          </h5>
          <p className="text-muted">
            📅 {demande.date} | 👥 {demande.places} places
          </p>
          {demande.info && <p className="small">ℹ️ {demande.info}</p>}

          {/* Infos demandeur */}
          <div className="d-flex align-items-center mt-3">
            <img
              src={demande.demandeurPhoto || "/default-avatar.png"}
              alt={demande.demandeurNom || "Demandeur"}
              className="rounded-circle me-2"
              width={40}
              height={40}
            />
            <div>
              <strong>{demande.demandeurNom || "Utilisateur inconnu"}</strong>
              <p className="m-0 small">📞 {demande.demandeurContact || "N/A"}</p>
            </div>
          </div>

          {/* Boutons action */}
          <div className="mt-3 d-flex gap-2">
            <a
              href={`tel:${demande.demandeurContact || ""}`}
              className="btn btn-sm btn-success flex-fill"
            >
              📞 Appeler
            </a>
            <a
              href={`mailto:${demande.demandeurContact || "contact@example.com"}`}
              className="btn btn-sm btn-info flex-fill"
            >
              ✉️ Envoyer un mail
            </a>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <Header />
      <div className="container py-4">
        <h2 className="mb-4 text-center">📋 Demandes de trajet</h2>

        {/* Loading */}
        {loading && <p className="text-center">⏳ Chargement des demandes...</p>}

        {/* Aucune demande */}
        {!loading && demandes.length === 0 && (
          <p className="text-center text-muted">
            Aucune demande pour l’instant 🚫
          </p>
        )}

        {/* Liste */}
        <div className="row">
          {demandes.map((d) => (
            <DemandeCard key={d.id} demande={d} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ListeDemandes;
