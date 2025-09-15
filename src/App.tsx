import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './Pages/Home/HomePage';
import ProposerTrajet from './Pages/Home/ProposerTrajet';
import ListeTrajets from './Pages/Home/ListeTrajets';
import DetailsTrajet from './Pages/Home/DetailsTrajet';
import Connexion from './Pages/Home/Connexion';
import Inscription from './Pages/Home/Inscription';
import Messagerie from './Pages/Home/Messagerie';
import Conversation from './Pages/Home/Conversation';
import ModifierTrajet from './Pages/Home/ModifierTrajet'; // ✅ Import ajouté
import ProposerDemande from './Pages/Home/ProposerDemande';
import ListeDemandes from './Pages/Home/ListeDemandes';

import MonCompte from "./Pages/MonCompte";
import MesTrajets from "./Pages/MesTrajets";
import MesDemandes from "./Pages/MesDemandes";

const App: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/proposer" element={<ProposerTrajet />} />
                <Route path="/trajets" element={<ListeTrajets />} />
                <Route path="/details" element={<DetailsTrajet />} />
                <Route path="/modifier-trajet" element={<ModifierTrajet />} /> {/* ✅ Route ajoutée */}
                <Route path="/proposer-demande" element={<ProposerDemande />} />
                <Route path="/demandes" element={<ListeDemandes />} />
                <Route path="/connexion" element={<Connexion />} />
                <Route path="/inscription" element={<Inscription />} />
                <Route path="/messagerie" element={<Messagerie />} />
                <Route path="/conversation/:id" element={<Conversation />} />
                <Route path="/mon-compte" element={<MonCompte />} />
                <Route path="/mes-trajets" element={<MesTrajets />} />
                <Route path="/mes-demandes" element={<MesDemandes />} />
            </Routes>
        </Router>
    );
};

export default App;
