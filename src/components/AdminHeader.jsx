import { useNavigate } from "react-router-dom";

function AdminHeader() {

  const navigate = useNavigate();

  const utilisateur =
    JSON.parse(localStorage.getItem("user")) || {};

  return (
    <header className="admin-header">

      <div>
        <h1>Administration</h1>
      </div>

      <div className="admin-user">

        <div className="admin-avatar">
          {utilisateur.prenom
            ? utilisateur.prenom.charAt(0).toUpperCase()
            : "A"}
        </div>

        <div>
          <strong>
            {utilisateur.prenom || "Administrateur"}
          </strong>

          <small>Administrateur</small>
        </div>

        <button
          onClick={() => navigate("/")}
          title="Voir le site"
        >
          🌐
        </button>

      </div>

    </header>
  );
}

export default AdminHeader;