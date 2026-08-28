import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {

  const utilisateur =
    JSON.parse(localStorage.getItem("user"));

  if (!utilisateur) {
    return <Navigate to="/connexion" replace />;
  }

  if (utilisateur.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default AdminRoute;