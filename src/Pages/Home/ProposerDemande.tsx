import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../Shared/Header';
import Footer from '../../Shared/Footer';
import { addDoc, collection } from "firebase/firestore";
import { auth, db } from "../../firebase";
import 'bootstrap/dist/css/bootstrap.min.css';
import './ProposerDemande.css'; // tu peux réutiliser le même CSS

const ProposerDemande: React.FC = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const form = e.currentTarget;
        const user = auth.currentUser;

        if (!user) {
            alert("⚠️ Vous devez être connecté pour publier une demande !");
            setLoading(false);
            return;
        }

        const depart = (form.elements.namedItem("depart") as HTMLInputElement).value.trim();
        const arrivee = (form.elements.namedItem("arrive") as HTMLInputElement).value.trim();
        const date = (form.elements.namedItem("date") as HTMLInputElement).value;
        const heure = (form.elements.namedItem("time") as HTMLInputElement).value;
        const info = (form.elements.namedItem("info") as HTMLTextAreaElement).value.trim();

        if (!depart || !arrivee || !date || !heure) {
            alert("⚠️ Veuillez remplir tous les champs requis.");
            setLoading(false);
            return;
        }

        const demande = {
            depart,
            arrivee,
            date,
            heure,
            info,
            demandeurId: user.uid,
            createdAt: new Date().toISOString(),
        };

        try {
            await addDoc(collection(db, "demandes"), demande);
            alert("✅ Demande envoyée avec succès !");
            navigate('/'); // tu peux rediriger où tu veux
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
                    <h2>Proposer une demande de trajet</h2>
                    <form
                        className="trajet-form"
                        onSubmit={handleSubmit}
                        aria-busy={loading}
                    >
                        <div className="form-group">
                            <label htmlFor="depart">Ville de départ</label>
                            <input type="text" id="depart" name="depart" placeholder="Ex: Abidjan" required disabled={loading}/>
                        </div>
                        <div className="form-group">
                            <label htmlFor="arrive">Ville d’arrivée</label>
                            <input type="text" id="arrive" name="arrive" placeholder="Ex: Yamoussoukro" required disabled={loading}/>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="date">Date</label>
                                <input type="date" id="date" name="date" required disabled={loading}/>
                            </div>
                            <div className="form-group">
                                <label htmlFor="time">Heure</label>
                                <input type="time" id="time" name="time" required disabled={loading}/>
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="info">Informations complémentaires</label>
                            <textarea id="info" name="info" placeholder="Ex: Je préfère un trajet sans pause, sac à dos..." disabled={loading}/>
                        </div>
                        <button type="submit" className="btn-submit" disabled={loading}>
                            {loading ? "Envoi en cours..." : "📩 Envoyer la demande"}
                        </button>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ProposerDemande;
