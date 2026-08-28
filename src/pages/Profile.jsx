import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/profile.css";
import { useNavigate, Link } from "react-router-dom";

function Profile() {

const navigate = useNavigate();
const [client, setClient] = useState(null);

useEffect(() => {

const utilisateur =
  JSON.parse(localStorage.getItem("user"));

// Vérifier si l'utilisateur est connecté
if (!utilisateur) {
  navigate("/connexion");
  return;
}

// Si c'est un admin, il ne doit pas accéder
// à l'espace client
if (utilisateur.role === "admin") {
  navigate("/admin");
  return;
}

// Récupérer les informations du client
setClient(utilisateur);


}, [navigate]);

// Déconnexion
function logout() {


localStorage.removeItem("user");

navigate("/connexion");

}

// Chargement
if (!client) {
return ( <div className="profile-page"> <div className="client-card"> <p>Chargement...</p> </div> </div>
);
}

return (
<> <Header />

  <main className="profile-page">

    <div className="client-card">

      {/* =========================
          HEADER
      ========================= */}

      <div className="profile-header">

        <h1>
          Mon Profil
        </h1>

        <p>
          Gérez vos informations personnelles
        </p>

      </div>


      {/* =========================
          AVATAR
      ========================= */}

      <div className="avatar-wrapper">

        <img
          src="/images/avatar.jpg"
          alt="Photo de profil"
          className="profile-avatar"
        />

      </div>


      {/* =========================
          INFORMATIONS
      ========================= */}

      <form>

        <div className="input-group">

          <label htmlFor="nom">
            Nom
          </label>

          <input
            id="nom"
            type="text"
            value={client.nom || ""}
            readOnly
          />

        </div>


        <div className="input-group">

          <label htmlFor="prenom">
            Prénom
          </label>

          <input
            id="prenom"
            type="text"
            value={client.prenom || ""}
            readOnly
          />

        </div>


        <div className="input-group">

          <label htmlFor="email">
            Email
          </label>

          <input
            id="email"
            type="email"
            value={client.email || ""}
            readOnly
          />

        </div>


        <div className="input-group">

          <label htmlFor="telephone">
            Téléphone
          </label>

          <input
            id="telephone"
            type="text"
            value={client.telephone || ""}
            readOnly
          />

        </div>


        {/* =========================
            MODIFIER
        ========================= */}

        <Link
          to="/modifierprofil"
          className="edit-btn"
        >
          Modifier mon profil
        </Link>

      </form>


      {/* =========================
          MENU
      ========================= */}

      <div className="profile-buttons">

        <Link to="/commandes">
          <button type="button">
            📦 Mes commandes
          </button>
        </Link>

        <Link to="/panier">
          <button type="button">
            🛒 Mon panier
          </button>
        </Link>

      </div>


      {/* =========================
          DECONNEXION
      ========================= */}

      <button
        type="button"
        className="logout-btn"
        onClick={logout}
      >
        Se déconnecter
      </button>

    </div>

  </main>

  <Footer />
</>


);
}

export default Profile;
