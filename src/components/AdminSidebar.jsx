import { NavLink, useNavigate } from "react-router-dom";

function AdminSidebar() {
  const navigate = useNavigate();

  const deconnexion = () => {
    localStorage.removeItem("user");
    navigate("/connexion");
  };

  return (
    <aside className="admin-sidebar">

      <div className="admin-logo">
        <h2>EXPERT</h2>
        <span>Administration</span>
      </div>

      <nav>

        <NavLink to="/admin">
          📊 Dashboard
        </NavLink>

        <NavLink to="/admin/produits">
          📦 Produits
        </NavLink>

        <NavLink to="/admin/commandes">
          🛒 Commandes
        </NavLink>

        <NavLink to="/admin/clients">
          👥 Clients
        </NavLink>

        <NavLink to="/admin/categories">
          📁 Catégories
        </NavLink>

        <NavLink to="/admin/admins">
          👨‍💼 Administrateurs
        </NavLink>

        <NavLink to="/admin/profil">
          👤 Mon profil
        </NavLink>

      </nav>

      <button
        className="admin-logout"
        onClick={deconnexion}
      >
        🚪 Déconnexion
      </button>

    </aside>
  );
}

export default AdminSidebar;