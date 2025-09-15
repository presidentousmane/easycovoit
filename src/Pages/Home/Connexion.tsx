import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../firebase";
import Header from "../../Shared/Header";
import Footer from "../../Shared/Footer";
import "bootstrap/dist/css/bootstrap.min.css";

const Connexion: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Connexion email + mot de passe
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.target as HTMLFormElement;
    const email = (form.email as HTMLInputElement).value;
    const password = (form.password as HTMLInputElement).value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err: any) {
      setError("Email ou mot de passe invalide");
    } finally {
      setLoading(false);
    }
  };

  // Connexion avec Google
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await signInWithPopup(auth, googleProvider);
      navigate("/");
    } catch (err: any) {
      setError("Erreur lors de la connexion Google");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />
      <main className="container py-4">
        <h2>Connexion</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            disabled={loading}
            className="form-control mb-2"
          />
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            required
            disabled={loading}
            className="form-control mb-3"
          />
          <button
            type="submit"
            className="btn btn-primary w-100 mb-3"
            disabled={loading}
          >
            {loading ? (
              <div className="d-flex align-items-center justify-content-center">
                <div
                  className="spinner-border spinner-border-sm text-light me-2"
                  role="status"
                ></div>
                Connexion en cours...
              </div>
            ) : (
              "Se connecter"
            )}
          </button>
        </form>

        <div className="separator text-center my-3">— ou —</div>

        <button
          onClick={handleGoogleLogin}
          className="btn btn-danger w-100"
          disabled={loading}
        >
          <i className="bi bi-google me-2"></i> Se connecter avec Google
        </button>
      </main>
      <Footer />
    </div>
  );
};

export default Connexion;
