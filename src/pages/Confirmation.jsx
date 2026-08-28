import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link, useLocation } from "react-router-dom";
import "../css/style1.css";

function Confirmation() {

const location = useLocation();

// Récupérer la commande envoyée par Paiement
const commande = location.state?.commande;

return (
<> <Header />

  <main className="confirmation-page">

    <div className="confirmation-box">

      {/* Icône succès */}
      <div className="success-icon">
        ✓
      </div>

      <h1>
        Commande confirmée !
      </h1>

      <p>
        Merci pour votre achat.
      </p>

      <p>
        Votre commande a été enregistrée avec succès.
      </p>

      {/* Numéro de commande */}
      {commande && (
        <div className="confirmation-numero">

          <span>
            Numéro de commande
          </span>

          <strong>
            {commande.numeroCommande ||
              `#${commande._id?.slice(-6).toUpperCase()}`}
          </strong>

        </div>
      )}

      <div className="confirmation-buttons">

        <Link to="/commandes">
          <button className="btn-commandes">
            Voir mes commandes
          </button>
        </Link>

        <Link to="/produits">
          <button className="btn-produits">
            Continuer mes achats
          </button>
        </Link>

      </div>

    </div>

  </main>

  <Footer />
</>


);
}

export default Confirmation;
