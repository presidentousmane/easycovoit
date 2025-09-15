import React, { useEffect, useState } from "react";
import { auth, db, storage } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useNavigate } from "react-router-dom";

const MonCompte: React.FC = () => {
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const user = auth.currentUser;
      if (!user) {
        navigate("/connexion");
        return;
      }
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setPrenom(data.prenom || "");
        setNom(data.nom || "");
        setPhotoUrl(data.photoUrl || null);
      }
    };
    fetchUser();
  }, [navigate]);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !auth.currentUser) return;
    const file = e.target.files[0];
    const storageRef = ref(storage, `users/${auth.currentUser.uid}/${file.name}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    setPhotoUrl(url);
    await updateDoc(doc(db, "users", auth.currentUser.uid), { photoUrl: url });
  };

  const handleSave = async () => {
    if (!auth.currentUser) return;
    await updateDoc(doc(db, "users", auth.currentUser.uid), { prenom, nom });
    alert("Modifications enregistrées !");
  };

  return (
    <div className="container mt-4">
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>← Retour</button>
      <h2>Mon compte</h2>
      <div className="mb-3">
        <label>Prénom</label>
        <input type="text" className="form-control" value={prenom} onChange={e => setPrenom(e.target.value)} />
      </div>
      <div className="mb-3">
        <label>Nom</label>
        <input type="text" className="form-control" value={nom} onChange={e => setNom(e.target.value)} />
      </div>
      <div className="mb-3">
        <label>Email</label>
        <input type="email" className="form-control" value={auth.currentUser?.email ?? ""} readOnly />
      </div>
      <div className="mb-3">
        <label>Photo de profil</label>
        <input type="file" className="form-control" onChange={handlePhotoChange} />
        {photoUrl && <img src={photoUrl} alt="Profil" className="mt-2 rounded-circle" style={{ width: "100px" }} />}
      </div>
      <button className="btn btn-primary" onClick={handleSave}>Enregistrer les modifications</button>
    </div>
  );
};

export default MonCompte;
