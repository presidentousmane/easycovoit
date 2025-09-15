import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { collection, query, where, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { Modal, Button, Form } from "react-bootstrap";

interface Demande {
  id: string;
  depart: string;
  arrivee: string;
  date: string;
}

const MesDemandes: React.FC = () => {
  const [demandes, setDemandes] = useState<Demande[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [currentDemande, setCurrentDemande] = useState<Demande | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDemandes = async () => {
      const user = auth.currentUser;
      if (!user) {
        navigate("/connexion");
        return;
      }
      const q = query(collection(db, "demandes"), where("uid", "==", user.uid));
      const querySnapshot = await getDocs(q);
      setDemandes(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Demande)));
    };
    fetchDemandes();
  }, [navigate]);

  const handleDelete = async (id: string) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette demande ?")) {
      await deleteDoc(doc(db, "demandes", id));
      setDemandes(demandes.filter(d => d.id !== id));
    }
  };

  const handleEdit = (demande: Demande) => {
    setCurrentDemande(demande);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!currentDemande) return;
    const demandeRef = doc(db, "demandes", currentDemande.id);
    await updateDoc(demandeRef, {
      depart: currentDemande.depart,
      arrivee: currentDemande.arrivee,
      date: currentDemande.date
    });
    setDemandes(demandes.map(d => d.id === currentDemande.id ? currentDemande : d));
    setShowModal(false);
    setCurrentDemande(null);
  };

  return (
    <div className="container mt-4">
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>← Retour</button>
      <h2>Mes demandes</h2>
      {demandes.length === 0 ? (
        <p>Vous n’avez fait aucune demande.</p>
      ) : (
        <ul className="list-group">
          {demandes.map(demande => (
            <li key={demande.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <strong>{demande.depart}</strong> → <strong>{demande.arrivee}</strong>
                <br /><small>Date : {demande.date}</small>
              </div>
              <div className="d-flex gap-2">
                <Button size="sm" variant="primary" onClick={() => handleEdit(demande)}>Modifier</Button>
                <Button size="sm" variant="danger" onClick={() => handleDelete(demande.id)}>Supprimer</Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Modifier la demande</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {currentDemande && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Départ</Form.Label>
                <Form.Control
                  type="text"
                  value={currentDemande.depart}
                  onChange={(e) => setCurrentDemande({ ...currentDemande, depart: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Arrivée</Form.Label>
                <Form.Control
                  type="text"
                  value={currentDemande.arrivee}
                  onChange={(e) => setCurrentDemande({ ...currentDemande, arrivee: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Date</Form.Label>
                <Form.Control
                  type="date"
                  value={currentDemande.date}
                  onChange={(e) => setCurrentDemande({ ...currentDemande, date: e.target.value })}
                />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Annuler</Button>
          <Button variant="success" onClick={handleSave}>Enregistrer</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default MesDemandes;
