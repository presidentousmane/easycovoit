import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, db, googleProvider } from "../../firebase";
import { doc, setDoc } from "firebase/firestore";
import Header from "../../Shared/Header";
import Footer from "../../Shared/Footer";
import "./Inscription.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Inscription: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sexe, setSexe] = useState("homme");
  const [photoURL, setPhotoURL] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.target as HTMLFormElement;
    const email = (form.email as HTMLInputElement).value;
    const password = (form.password as HTMLInputElement).value;
    const phone = (form.phone as HTMLInputElement).value;
    const prenom = (form.prenom as HTMLInputElement).value;

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // Sauvegarde complète des infos dans Firestore
      await setDoc(doc(db, "users", user.uid), {
        prenom,
        email,
        phone,
        sexe,
        photoURL,
        date_inscription: new Date().toISOString(),
      });

      navigate("/connexion");
    } catch (err: any) {
      setError("Erreur lors de l'inscription : " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      await setDoc(doc(db, "users", user.uid), {
        prenom: user.displayName || "",
        email: user.email,
        phone: "",
        sexe: "homme",
        photoURL: user.photoURL || "",
        date_inscription: new Date().toISOString(),
      });

      navigate("/");
    } catch (err: any) {
      setError("Erreur Google : " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="inscription-page">
      <Header />
      <main className="inscription-container">
        <h2 className="text-center">Inscription</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit} className="inscription-form">
          <input
            type="text"
            name="prenom"
            placeholder="Prénom"
            required
            className="form-control mb-2"
            disabled={loading}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="form-control mb-2"
            disabled={loading}
          />
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            required
            className="form-control mb-2"
            disabled={loading}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Téléphone"
            required
            className="form-control mb-2"
            disabled={loading}
          />

          <select
            className="form-control mb-2"
            value={sexe}
            onChange={e => setSexe(e.target.value)}
          >
            <option value="homme">Homme</option>
            <option value="femme">Femme</option>
          </select>

          <input
            type="text"
            placeholder="URL de votre photo"
            value={photoURL}
            onChange={e => setPhotoURL(e.target.value)}
            className="form-control mb-2"
          />

          <button
            type="submit"
            className="btn btn-primary w-100 mb-3"
            disabled={loading}
          >
            {loading ? "Inscription en cours..." : "S'inscrire"}
          </button>
        </form>

        <div className="separator text-center my-3">— ou —</div>

        <button
          onClick={handleGoogleSignUp}
          className="btn btn-danger w-100"
          disabled={loading}
        >
          <i className="bi bi-google me-2"></i> S'inscrire avec Google
        </button>
      </main>
      <Footer />
    </div>
  );
};

export default Inscription;
