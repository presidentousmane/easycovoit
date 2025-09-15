import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import Header from "../../Shared/Header";
import Footer from "../../Shared/Footer";

const ModifierTrajet: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const trajet = location.state;

  // ✅ Redirection automatique si pas de trajet
  useEffect(() => {
    if (!trajet) {
      navigate("/trajets"); // redirige vers la liste des trajets
    }
  }, [trajet, navigate]);

  // ✅ Hooks toujours déclarés au sommet
  const [depart, setDepart] = useState(trajet?.depart || "");
  const [arrivee, setArrivee] = useState(trajet?.arrivee || "");
  const [date, setDate] = useState(trajet?.date || "");
  const [heure, setHeure] = useState(trajet?.heure || "");
  const [places, setPlaces] = useState(trajet?.places || 0);
  const [prix, setPrix] = useState(trajet?.prix || 0);
  const [info, setInfo] = useState(trajet?.info || "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!trajet) return;
      const trajetRef = doc(db, "trajets", trajet.id);
      await updateDoc(trajetRef, { depart, arrivee, date, heure, places, prix, info });
      alert("Trajet modifié avec succès !");
      navigate("/trajets"); // revenir à la liste
    } catch (err) {
      console.error("Erreur modification :", err);
      alert("Impossible de modifier le trajet.");
    }
  };

  // ✅ Affichage conditionnel pendant que la redirection se fait
  if (!trajet) {
    return <p className="text-center mt-5">Redirection vers la liste des trajets...</p>;
  }

  return (
    <>
      <Header />
      <div className="container py-4">
        <h2 className="mb-4 text-center">Modifier votre trajet</h2>
        <form onSubmit={handleSubmit}>
          <input className="form-control mb-2" value={depart} onChange={e => setDepart(e.target.value)} placeholder="Départ" required />
          <input className="form-control mb-2" value={arrivee} onChange={e => setArrivee(e.target.value)} placeholder="Arrivée" required />
          <input className="form-control mb-2" type="date" value={date} onChange={e => setDate(e.target.value)} required />
          <input className="form-control mb-2" type="time" value={heure} onChange={e => setHeure(e.target.value)} required />
          <input className="form-control mb-2" type="number" value={places} onChange={e => setPlaces(Number(e.target.value))} placeholder="Places" required />
          <input className="form-control mb-2" type="number" value={prix} onChange={e => setPrix(Number(e.target.value))} placeholder="Prix" required />
          <textarea className="form-control mb-2" value={info} onChange={e => setInfo(e.target.value)} placeholder="Infos supplémentaires" />
          <button className="btn btn-success w-100" type="submit">Enregistrer les modifications</button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default ModifierTrajet;
