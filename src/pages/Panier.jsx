import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/style1.css";

import Header from "../components/Header";
import Footer from "../components/Footer";

function Panier() {
  const [panier, setPanier] = useState([]);

  // Charger le panier depuis localStorage
  useEffect(() => {
    const panierSauvegarde =
      JSON.parse(localStorage.getItem("panier")) || [];

    setPanier(panierSauvegarde);
    window.dispatchEvent(new Event("panierModifie"));
  }, []);

  // Modifier la quantité
  function modifierQuantite(id, changement) {
    const nouveauPanier = panier
      .map((produit) => {
        if (produit.id === id) {
          return {
            ...produit,
            quantite: produit.quantite + changement,
          };
        }

        return produit;
      })
      .filter((produit) => produit.quantite > 0);

    setPanier(nouveauPanier);

    localStorage.setItem(
      "panier",
      JSON.stringify(nouveauPanier)
    );
    window.dispatchEvent(new Event("panierModifie"));
  }

  // Supprimer un produit
  function supprimerProduit(id) {
    const nouveauPanier = panier.filter(
      (produit) => produit.id !== id
    );

    setPanier(nouveauPanier);

    localStorage.setItem(
      "panier",
      JSON.stringify(nouveauPanier)
    );
      window.dispatchEvent(new Event("panierModifie"));

  }

  // Vider le panier
  function viderPanier() {
    setPanier([]);
    localStorage.removeItem("panier");
    window.dispatchEvent(new Event("panierModifie"));

  }

  // Calcul du sous-total
  const sousTotal = panier.reduce(
    (somme, produit) =>
      somme +
      Number(produit.prix) * Number(produit.quantite),
    0
  );

  // Frais de livraison
  const livraison = panier.length > 0 ? 7 : 0;

  // Total
  const total = sousTotal + livraison;

  return (
    <>
      {/* ==============================
          HEADER
          ============================== */}

      <Header />

      {/* ==============================
          PAGE PANIER
          ============================== */}

      <div className="panier-page">

        {/* Titre */}

        <div className="panier-header">

          <h1>Mon Panier</h1>

          <p>
            Vérifiez vos produits avant de passer votre commande.
          </p>

        </div>

        {/* ==============================
            PANIER VIDE
            ============================== */}

        {panier.length === 0 ? (

          <div className="panier-vide">

            <div className="panier-vide-icon">
              🛒
            </div>

            <h2>
              Votre panier est vide
            </h2>

            <p>
              Vous n'avez encore ajouté aucun produit.
            </p>

            <Link
              to="/produits"
              className="btn-continuer"
            >
              Voir les produits
            </Link>

          </div>

        ) : (

          /* ==============================
             PANIER AVEC PRODUITS
             ============================== */

          <div className="panier-content">

            {/* Liste des produits */}

            <div className="panier-produits">

              {panier.map((produit) => (

                <div
                  className="panier-produit"
                  key={produit.id}
                >

                  {/* Image */}

                  <div className="panier-image">

                    <img
                      src={produit.image}
                      alt={produit.nom}
                    />

                  </div>

                  {/* Informations */}

                  <div className="panier-info">

                    <h2>
                      {produit.nom}
                    </h2>

                    <p>
                      {produit.prix} DT / unité
                    </p>

                    {/* Quantité */}

                    <div className="quantite">

                      <button
                        type="button"
                        onClick={() =>
                          modifierQuantite(
                            produit.id,
                            -1
                          )
                        }
                      >
                        −
                      </button>

                      <span>
                        {produit.quantite}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          modifierQuantite(
                            produit.id,
                            1
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>

                  {/* Prix */}

                  <div className="panier-prix">

                    <strong>
                      {produit.prix *
                        produit.quantite}{" "}
                      DT
                    </strong>

                    <button
                      type="button"
                      className="btn-supprimer"
                      onClick={() =>
                        supprimerProduit(
                          produit.id
                        )
                      }
                    >
                      🗑 Supprimer
                    </button>

                  </div>

                </div>

              ))}

              {/* Vider le panier */}

              <button
                type="button"
                className="btn-vider"
                onClick={viderPanier}
              >
                Vider le panier
              </button>

            </div>

            {/* ==============================
                RÉSUMÉ
                ============================== */}

            <div className="panier-resume">

              <h2>
                Résumé de la commande
              </h2>

              <div className="resume-ligne">

                <span>
                  Sous-total
                </span>

                <strong>
                  {sousTotal} DT
                </strong>

              </div>

              <div className="resume-ligne">

                <span>
                  Livraison
                </span>

                <strong>
                  {livraison} DT
                </strong>

              </div>

              <hr />

              <div className="resume-total">

                <span>
                  Total
                </span>

                <strong>
                  {total} DT
                </strong>

              </div>

              {/* Paiement */}

              <Link
                to="/paiement"
                className="btn-paiement"
              >
                Procéder au paiement
              </Link>

              {/* Continuer les achats */}

              <Link
                to="/produits"
                className="btn-continuer"
              >
                Continuer mes achats
              </Link>

            </div>

          </div>
        )}

      </div>

      {/* ==============================
          FOOTER
          ============================== */}

      <Footer />

    </>
  );
}

export default Panier;
