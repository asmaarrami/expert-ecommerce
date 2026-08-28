import { Link } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

function DetailsCommande() {

return (
<> <Header />


  <main>

    <div className="order-details">

      <h1>Détails de la commande</h1>

      <div className="box">

        <h2>
          Commande #EXP001
        </h2>

        <p>
          Date : 04/08/2026
        </p>

        <p>
          Statut : Confirmée
        </p>

        <hr />

        <div className="order-product">

          <img
            src="/images/pc-portable-lenovo.jpg"
            alt="PC Lenovo"
          />

          <div>
            <h3>PC Portable Lenovo</h3>
            <p>Quantité : 1</p>
            <p>Prix : 1 280 DT</p>
          </div>

        </div>

        <hr />

        <h2>
          Total : 1 280 DT
        </h2>

        <Link
          to="/mes-commandes"
          className="btn"
        >
          Retour aux commandes
        </Link>

      </div>

    </div>

  </main>

  <Footer />
</>

);
}

export default DetailsCommande;
