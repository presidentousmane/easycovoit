import React, { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { db } from '../../firebase';
import { getAuth } from 'firebase/auth';
import {
    collection,
    query,
    where,
    orderBy,
    onSnapshot,
    addDoc,
    serverTimestamp,
} from 'firebase/firestore';

const Conversation: React.FC = () => {
    const { id } = useParams(); // ID de l’autre utilisateur
    const location = useLocation();
    const navigate = useNavigate();

    const searchParams = new URLSearchParams(location.search);
    const trajetId = searchParams.get('trajet');

    const [messages, setMessages] = useState<any[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true); // Indicateur de chargement
    const [error, setError] = useState<string | null>(null); // Gestion des erreurs

    const auth = getAuth();
    const user = auth.currentUser;

    // ✅ Vérification si l'utilisateur est connecté
    useEffect(() => {
        if (!user) {
            alert("⚠️ Vous devez être connecté pour accéder à cette conversation.");
            navigate('/login');
        }
    }, [user, navigate]);

    // ✅ Chargement des messages en temps réel
    useEffect(() => {
        if (!user || !id || !trajetId) {
            setError("Informations manquantes : utilisateur ou trajet introuvable.");
            setLoading(false);
            return;
        }

        const messagesRef = collection(db, 'messages');
        const q = query(
            messagesRef,
            where('trajetId', '==', trajetId),
            where('senderId', 'in', [user.uid, id]),
            orderBy('timestamp')
        );

        const unsubscribe = onSnapshot(
            q,
            (snapshot) => {
                const msgs: any[] = [];
                snapshot.forEach((doc) => {
                    msgs.push({ id: doc.id, ...doc.data() });
                });
                setMessages(msgs);
                setLoading(false); // Fin du chargement
            },
            (err) => {
                console.error("Erreur lors du chargement des messages :", err);
                setError("Impossible de charger les messages. Veuillez réessayer.");
                setLoading(false);
            }
        );

        return () => unsubscribe(); // Nettoyage de l'abonnement
    }, [user, id, trajetId]);

    // ✅ Envoi d’un nouveau message
    const handleSendMessage = async () => {
        if (!newMessage.trim() || !user || !trajetId || !id) return;

        try {
            await addDoc(collection(db, 'messages'), {
                trajetId,
                senderId: user.uid,
                receiverId: id,
                text: newMessage.trim(),
                timestamp: serverTimestamp(),
            });
            setNewMessage(''); // Réinitialisation du champ
        } catch (err) {
            console.error("Erreur lors de l'envoi du message :", err);
            alert("Erreur lors de l'envoi du message. Veuillez réessayer.");
        }
    };

    if (error) {
        return <div className="container py-4"><p className="text-danger">{error}</p></div>;
    }

    return (
        <div className="container py-4">
            <h2>Conversation avec {id}</h2>

            {/* ✅ Affichage des messages ou de l'indicateur de chargement */}
            <div
                className="border p-3 mb-3"
                style={{ maxHeight: '400px', overflowY: 'auto' }}
            >
                {loading ? (
                    <p>Chargement des messages...</p>
                ) : (
                    messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`mb-2 ${
                                msg.senderId === user?.uid ? 'text-end' : 'text-start'
                            }`}
                        >
                            <small
                                className={`d-inline-block p-2 rounded ${
                                    msg.senderId === user?.uid
                                        ? 'bg-primary text-white'
                                        : 'bg-light text-dark'
                                }`}
                            >
                                {msg.text}
                            </small>
                        </div>
                    ))
                )}
            </div>

            {/* ✅ Champ pour envoyer un nouveau message */}
            <div className="d-flex">
                <label htmlFor="new-message" className="visually-hidden">
                    Nouveau message
                </label>
                <input
                    id="new-message"
                    className="form-control me-2"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Votre message..."
                />
                <button
                    className="btn btn-primary"
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                >
                    Envoyer
                </button>
            </div>
        </div>
    );
};

export default Conversation;