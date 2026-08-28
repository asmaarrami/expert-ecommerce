import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

function Header() {

  const navigate = useNavigate();

  const utilisateur = localStorage.getItem("user");


  const ouvrirProfil = () => {

    if(utilisateur) {
      navigate("/profile");
    } 
    else {
      navigate("/connexion");
    }

  };


  return (
    <header>

      <Link to="/">
        <img
          src="/images/logo.jpeg"
          alt="Logo EXPERT"
          className="logo"
        />
      </Link>


      <nav>

        <Link to="/">Accueil</Link>

        <Link to="/produits">
          Produits
        </Link>

        <Link to="/panier">
          Panier
        </Link>


        <Link to="/connexion">
          Connexion
        </Link>


        {/* ICON PROFIL */}
        <button 
          className="profile-icon"
          onClick={ouvrirProfil}
        >

          <FaUserCircle />

        </button>


      </nav>

    </header>
  );
}

export default Header;