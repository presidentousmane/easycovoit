import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../Shared/Header';
import Footer from '../../Shared/Footer';
import './ProposerTrajet.css';
import { addDoc, collection } from "firebase/firestore";
import { auth, db } from "../../firebase";
import 'bootstrap/dist/css/bootstrap.min.css';

const ProposerTrajet: React.FC = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const form = e.currentTarget; // Récupération du formulaire
        const user = auth.currentUser;

        // ✅ Vérification si l'utilisateur est connecté
        if (!user) {
            alert("⚠️ Vous devez être connecté pour publier un trajet !");
            console.error("Erreur: Aucun utilisateur connecté.");
            setLoading(false);
            return;
        }

        // ✅ Validation des champs du formulaire
        const depart = (form.elements.namedItem("depart") as HTMLInputElement).value.trim();
        const arrivee = (form.elements.namedItem("arrive") as HTMLInputElement).value.trim();
        const date = (form.elements.namedItem("date") as HTMLInputElement).value;
        const heure = (form.elements.namedItem("time") as HTMLInputElement).value;
        const places = parseInt((form.elements.namedItem("disponible") as HTMLInputElement).value, 10);
        const prix = parseFloat((form.elements.namedItem("prix") as HTMLInputElement).value);
        const info = (form.elements.namedItem("info") as HTMLTextAreaElement).value.trim();

        if (!depart || !arrivee || !date || !heure || isNaN(places) || isNaN(prix)) {
            alert("⚠️ Veuillez remplir tous les champs correctement.");
            setLoading(false);
            return;
        }

        const trajet = {
            depart,
            arrivee,
            date,
            heure,
            places,
            prix,
            info,
            conducteurId: user.uid, // ✅ garanti non null
            createdAt: new Date().toISOString(), // Ajout d'un timestamp
        };

        // ✅ Debug logs
        console.log("Utilisateur connecté :", user.uid, user.email);
        console.log("Trajet à publier :", trajet);

        try {
            await addDoc(collection(db, "trajets"), trajet);
            alert("🚗 Trajet publié avec succès !");
            navigate('/trajets');
        } catch (err: any) {
            console.error("Erreur lors de la publication :", err);
            alert("Erreur lors de la publication : " + (err.message || "Erreur inconnue."));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="proposer-trajet-page">
            <Header />
            <main className="proposer-main">
                <div className="form-card">
                    <h2>Proposer un trajet</h2>
                    <form
                        className="trajet-form"
                        onSubmit={handleSubmit}
                        aria-busy={loading} // Accessibilité
                    >
                        <div className="form-group">
                            <label htmlFor="depart">Ville de départ</label>
                            <input
                                type="text"
                                id="depart"
                                name="depart"
                                placeholder="Ex: Abidjan"
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="arrive">Ville d’arrivée</label>
                            <input
                                type="text"
                                id="arrive"
                                name="arrive"
                                placeholder="Ex: Yamoussoukro"
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="date">Date du trajet</label>
                                <input
                                    type="date"
                                    id="date"
                                    name="date"
                                    required
                                    disabled={loading}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="time">Heure de départ</label>
                                <input
                                    type="time"
                                    id="time"
                                    name="time"
                                    required
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="disponible">Places disponibles</label>
                                <input
                                    type="number"
                                    id="disponible"
                                    name="disponible"
                                    min="1"
                                    required
                                    disabled={loading}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="prix">Prix par personne (FCFA)</label>
                                <input
                                    type="number"
                                    id="prix"
                                    name="prix"
                                    min="0"
                                    step="0.01"
                                    required
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="info">Informations complémentaires</label>
                            <textarea
                                id="info"
                                name="info"
                                placeholder="Ex : Pause prévue à mi-chemin, sac à dos seulement..."
                                disabled={loading}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-submit"
                            disabled={loading}
                        >
                            {loading ? (
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="spinner-border spinner-border-sm text-light me-2" role="status" />
                                    Publication en cours...
                                </div>
                            ) : (
                                "🚗 Publier le trajet"
                            )}
                        </button>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ProposerTrajet;