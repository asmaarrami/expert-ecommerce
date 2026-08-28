import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import produitsExistants from "../data/products";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/style1.css";

function DetailsProduit() {

  const { id } = useParams();

  const [produit, setProduit] = useState(null);
  // CHARGER LE PRODUIT
  useEffect(() => {
    // Produits ajoutés/modifiés par l'admin
    const produitsAdmin =
      JSON.parse(localStorage.getItem("admin_products")) || [];

    // Chercher d'abord dans admin_products
    let produitTrouve = produitsAdmin.find(
      (p) => String(p.id) === String(id)
    );

    // Si pas trouvé, chercher dans products.js
    if (!produitTrouve) {

      produitTrouve = produitsExistants.find(
        (p) => String(p.id) === String(id)
      );

    }

    setProduit(produitTrouve || null);

  }, [id]);
  // AJOUTER AU PANIER
  function ajouterAuPanier(produit) {

    if (
      produit.stock !== undefined &&
      Number(produit.stock) <= 0
    ) {

      alert("Ce produit est en rupture de stock !");
      return;

    }

    const panier =
      JSON.parse(localStorage.getItem("panier")) || [];


    const produitExiste = panier.find(
      (item) => String(item.id) === String(produit.id)
    );


    if (produitExiste) {

      // Vérifier le stock
      if (
        produit.stock !== undefined &&
        Number(produitExiste.quantite) >=
          Number(produit.stock)
      ) {

        alert("Stock insuffisant !");
        return;

      }

      produitExiste.quantite += 1;

    } else {

      panier.push({
        ...produit,
        quantite: 1,
      });

    }


    localStorage.setItem(
      "panier",
      JSON.stringify(panier)
    );

  }
  // PRODUIT INTROUVABLE
  if (!produit) {

    return (

      <>
        <Header />

        <main className="details-page">

          <div className="details">

            <div className="details-info">

              <h1>
                Produit introuvable
              </h1>

              <p>
                Désolé, ce produit n'existe pas
                ou a été supprimé.
              </p>

              <Link
                to="/produits"
                className="btn-retour"
              >
                ← Retour aux produits
              </Link>

            </div>

          </div>

        </main>

        <Footer />
      </>

    );

  }
  // STOCK
  const rupture =
    produit.stock !== undefined &&
    Number(produit.stock) <= 0;
  // AFFICHAGE
  return (

    <>

      <Header />


      <main className="details-page">

        <div className="details">

          <div className="details-image">

            <img
              src={
                produit.image ||
                "/images/default.jpg"
              }
              alt={produit.nom}
              onError={(e) => {

                e.currentTarget.onerror = null;

                e.currentTarget.src =
                  "/images/default.jpg";

              }}
            />

          </div>
          <div className="details-info">


            {/* CATEGORIE */}

            <span
              className="categorie"
              style={{
                display: "inline-block",
                marginBottom: "10px"
              }}
            >

              {produit.categorie ||
                "Matériel informatique"}

            </span>


            {/* NOM */}

            <h1>
              {produit.nom}
            </h1>


            {/* DESCRIPTION */}

            <p className="details-description">

              {produit.description ||
                "Produit technologique de haute qualité."}

            </p>
            <p>

              📦 <strong>Catégorie :</strong>{" "}

              {produit.categorie ||
                "Matériel informatique"}

            </p>
            <p>

              🏷️ <strong>Marque :</strong>{" "}

              {produit.marque ||
                produit.nom.split(" ")[0]}

            </p>
            <p
              className={
                rupture
                  ? "stock rupture"
                  : "stock disponible"
              }
            >

              {rupture
                ? "❌ Rupture de stock"
                : `✅ Disponible : ${
                    produit.stock !== undefined
                      ? produit.stock
                      : "En stock"
                  }`}

            </p>
            <h2 className="details-prix">

              {produit.prix} DT

            </h2>
            <h3>
              Caractéristiques :
            </h3>


            <ul className="details-list">

              <li>
                Produit de haute qualité
              </li>

              <li>
                Garantie disponible
              </li>

              <li>
                Performance optimale
              </li>

              <li>
                Convient pour usage professionnel
                et personnel
              </li>

            </ul>
            <div className="details-buttons">
              <button
  type="button"
  className="btn-ajouter"
  onClick={() => ajouterAuPanier(produit)}
  disabled={Number(produit.stock) <= 0}
>
  🛒{" "}
  {Number(produit.stock) <= 0
    ? "Rupture de stock"
    : "Ajouter au panier"}
</button>


            </div>


            <Link
              to="/produits"
              className="btn-retour"
            >

              ← Retour aux produits

            </Link>


          </div>

        </div>

      </main>


      <Footer />

    </>

  );

}

export default DetailsProduit;