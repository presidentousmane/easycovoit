import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { collection, query, where, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { Modal, Button, Form, Alert, Card, Row, Col, Badge } from "react-bootstrap";

interface Trajet {
  id: string;
  depart: string;
  arrivee: string;
  date: string;
  statut?: string; // optionnel
}

const MesTrajets: React.FC = () => {
  const [trajets, setTrajets] = useState<Trajet[]>([]);
  const [filteredTrajets, setFilteredTrajets] = useState<Trajet[]>([]);
  const [search, setSearch] = useState("");
  const [filtreStatut, setFiltreStatut] = useState("Tous");
  const [tri, setTri] = useState("date");
  const [alertMessage, setAlertMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [currentTrajet, setCurrentTrajet] = useState<Trajet | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrajets = async () => {
      if (!auth.currentUser) return navigate("/connexion");

      const q = query(collection(db, "trajets"), where("uid", "==", auth.currentUser.uid));
      const querySnapshot = await getDocs(q);

      const data: Trajet[] = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Trajet[];

      setTrajets(data);
      setFilteredTrajets(data);
    };
    fetchTrajets();
  }, [navigate]);

  useEffect(() => {
    let data = [...trajets];

    // 🔍 Recherche
    if (search) {
      data = data.filter(
        (t) =>
          t.depart.toLowerCase().includes(search.toLowerCase()) ||
          t.arrivee.toLowerCase().includes(search.toLowerCase()) ||
          t.date.includes(search)
      );
    }

    // 🎯 Filtre statut
    if (filtreStatut !== "Tous") {
      data = data.filter((t) => t.statut === filtreStatut);
    }

    // ⏳ Tri par date
    if (tri === "date") {
      data.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }

    setFilteredTrajets(data);
  }, [search, filtreStatut, tri, trajets]);

  const supprimerTrajet = async (id: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce trajet ?")) return;
    await deleteDoc(doc(db, "trajets", id));
    setTrajets(trajets.filter((t) => t.id !== id));
    setAlertMessage("✅ Trajet supprimé avec succès !");
    setTimeout(() => setAlertMessage(""), 3000);
  };

  const handleEdit = (trajet: Trajet) => {
    setCurrentTrajet(trajet);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!currentTrajet) return;
    const trajetRef = doc(db, "trajets", currentTrajet.id);
    await updateDoc(trajetRef, {
      depart: currentTrajet.depart,
      arrivee: currentTrajet.arrivee,
      date: currentTrajet.date,
      statut: currentTrajet.statut || "En attente",
    });
    setTrajets(trajets.map((t) => (t.id === currentTrajet.id ? currentTrajet : t)));
    setShowModal(false);
    setAlertMessage("✅ Trajet modifié avec succès !");
    setTimeout(() => setAlertMessage(""), 3000);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <button className="btn btn-secondary" onClick={() => navigate(-1)}>← Retour</button>
        <h2>🚗 Mes trajets</h2>
        <Button onClick={() => navigate("/proposer")} variant="success">Ajouter un trajet</Button>
      </div>

      {alertMessage && <Alert variant="success">{alertMessage}</Alert>}

      {/* 🔍 Barre recherche et filtres */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Control
            type="text"
            placeholder="Rechercher par ville ou date..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
        <Col md={3}>
          <Form.Select value={filtreStatut} onChange={(e) => setFiltreStatut(e.target.value)}>
            <option value="Tous">Tous les statuts</option>
            <option value="Confirmé">Confirmé</option>
            <option value="En attente">En attente</option>
            <option value="Annulé">Annulé</option>
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select value={tri} onChange={(e) => setTri(e.target.value)}>
            <option value="date">Trier par date</option>
          </Form.Select>
        </Col>
      </Row>

      {/* 🃏 Cartes trajets */}
      <Row>
        {filteredTrajets.length === 0 ? (
          <p>Aucun trajet trouvé.</p>
        ) : (
          filteredTrajets.map((trajet) => (
            <Col md={6} key={trajet.id} className="mb-3">
              <Card>
                <Card.Body>
                  <Card.Title>
                    {trajet.depart} ➝ {trajet.arrivee}{" "}
                    <Badge
                      bg={
                        trajet.statut === "Confirmé"
                          ? "success"
                          : trajet.statut === "En attente"
                          ? "warning"
                          : "secondary"
                      }
                    >
                      {trajet.statut || "En attente"}
                    </Badge>
                  </Card.Title>
                  <Card.Text>
                    <strong>Date :</strong> {trajet.date}
                  </Card.Text>
                  <div className="d-flex justify-content-end gap-2">
                    <Button variant="outline-primary" size="sm" onClick={() => handleEdit(trajet)}>
                      Modifier
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => supprimerTrajet(trajet.id)}
                    >
                      Supprimer
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>

      {/* ✏️ Modal modification */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Modifier le trajet</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {currentTrajet && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Départ</Form.Label>
                <Form.Control
                  type="text"
                  value={currentTrajet.depart}
                  onChange={(e) => setCurrentTrajet({ ...currentTrajet, depart: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Arrivée</Form.Label>
                <Form.Control
                  type="text"
                  value={currentTrajet.arrivee}
                  onChange={(e) => setCurrentTrajet({ ...currentTrajet, arrivee: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Date</Form.Label>
                <Form.Control
                  type="date"
                  value={currentTrajet.date}
                  onChange={(e) => setCurrentTrajet({ ...currentTrajet, date: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Statut</Form.Label>
                <Form.Select
                  value={currentTrajet.statut || "En attente"}
                  onChange={(e) => setCurrentTrajet({ ...currentTrajet, statut: e.target.value })}
                >
                  <option value="Confirmé">Confirmé</option>
                  <option value="En attente">En attente</option>
                  <option value="Annulé">Annulé</option>
                </Form.Select>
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

export default MesTrajets;
