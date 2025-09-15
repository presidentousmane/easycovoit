import React, { useEffect, useState } from 'react';
import { db } from '../../firebase';
import { getAuth } from 'firebase/auth';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { Link } from 'react-router-dom';

// Interface pour typer les conversations
interface Conversation {
    id: string;
    lastMessage: string;
    timestamp: Date;
    trajetId: string;
}

const Messagerie: React.FC = () => {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const auth = getAuth();
    const user = auth.currentUser;

    useEffect(() => {
        if (!user) return;

        // Écoutez les messages où l'utilisateur est soit l'expéditeur, soit le destinataire
        const messagesRef = collection(db, 'messages');
        const qSent = query(messagesRef, where('senderId', '==', user.uid), orderBy('timestamp', 'desc'));
        const qReceived = query(messagesRef, where('receiverId', '==', user.uid), orderBy('timestamp', 'desc'));

        // Utilisation de Map pour gérer les conversations uniques et le tri
        const convMap = new Map<string, Conversation>();
        const sortAndSetConversations = () => {
            setConversations(
                Array.from(convMap.values()).sort(
                    (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
                )
            );
        };

        const unsubscribeSent = onSnapshot(qSent, (snapshot) => {
            snapshot.docChanges().forEach(change => {
                const data = change.doc.data();
                const convId = data.receiverId;
                const timestamp = data.timestamp?.toDate() || new Date();

                if (!convMap.has(convId) || timestamp > (convMap.get(convId)?.timestamp || new Date(0))) {
                    convMap.set(convId, {
                        id: convId,
                        lastMessage: data.text,
                        timestamp: timestamp,
                        trajetId: data.trajetId,
                    });
                }
            });
            sortAndSetConversations();
        });

        const unsubscribeReceived = onSnapshot(qReceived, (snapshot) => {
            snapshot.docChanges().forEach(change => {
                const data = change.doc.data();
                const convId = data.senderId;
                const timestamp = data.timestamp?.toDate() || new Date();
                
                if (!convMap.has(convId) || timestamp > (convMap.get(convId)?.timestamp || new Date(0))) {
                    convMap.set(convId, {
                        id: convId,
                        lastMessage: data.text,
                        timestamp: timestamp,
                        trajetId: data.trajetId,
                    });
                }
            });
            sortAndSetConversations();
        });

        return () => {
            unsubscribeSent();
            unsubscribeReceived();
        };
    }, [user]);

    if (!user) {
        return <p>Veuillez vous connecter pour accéder à la messagerie.</p>;
    }

    return (
        <div className="container py-4">
            <h2>Mes conversations</h2>
            {conversations.length === 0 ? (
                <p>Vous n’avez encore aucune conversation.</p>
            ) : (
                <ul className="list-group">
                    {conversations.map((conv) => (
                        <li key={conv.id} className="list-group-item d-flex justify-content-between align-items-center">
                            <div>
                                <strong>Avec :</strong> {conv.id} <br />
                                <small>
                                    Dernier message : {conv.lastMessage} <br />
                                    <span className="text-muted">
                                        {conv.timestamp.toLocaleString()}
                                    </span>
                                </small>
                            </div>
                            <Link
                                className="btn btn-primary"
                                to={`/conversation/${conv.id}?trajet=${conv.trajetId}`}
                            >
                                Ouvrir
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Messagerie;