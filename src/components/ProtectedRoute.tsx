import React from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../firebase";

interface Props {
  children: JSX.Element;
}

const ProtectedRoute: React.FC<Props> = ({ children }) => {
  const user = auth.currentUser;

  if (!user) {
    // Non connecté → redirige vers la page connexion
    return <Navigate to="/connexion" replace />;
  }

  return children;
};

export default ProtectedRoute;
