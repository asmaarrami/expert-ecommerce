import "../css/produit.css";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import produitsExistants from "../data/products";

function Produits() {
  const [search, setSearch] = useState("");
  const [produits, setProduits] = useState([]);
  // CHARGER TOUS LES PRODUITS
  useEffect(() => {
    const produitsAdmin =
      JSON.parse(localStorage.getItem("admin_products"));
    if (!produitsAdmin) {
      localStorage.setItem(
        "admin_products",
        JSON.stringify(produitsExistants)
      );

      setProduits(produitsExistants);
    } else {
      setProduits(produitsAdmin);
    }
  }, []);
  // AJOUTER AU PANIER
  function ajouterAuPanier(produit) {

  // Vérifier le stock
  if (
    produit.stock !== undefined &&
    Number(produit.stock) <= 0
  ) {
    alert("Ce produit est en rupture de stock !");
    return;
  }
  // Récupérer le panier
  const panier =
    JSON.parse(
      localStorage.getItem("panier")
    ) || [];


  // Chercher si le produit existe déjà
  const produitExiste = panier.find(
    (item) => item.id === produit.id
  );
  // PRODUIT DÉJÀ DANS LE PANIER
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


    // Augmenter la quantité
    produitExiste.quantite += 1;

  }
  else {

    panier.push({
      ...produit,
      quantite: 1
    });

  }
  localStorage.setItem(
    "panier",
    JSON.stringify(panier)
  );

  window.dispatchEvent(
    new Event("panierModifie")
  );
}
  const produitsFiltres = produits.filter((produit) =>
    produit.nom
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );
  return (
    <>
      <Header />

      <main className="produits-page">

        {/* TITRE */}
        <section className="produits-header">
          <h1>Nos Produits</h1>

          <p>
            Découvrez notre sélection de matériel
            informatique et d'accessoires technologiques.
          </p>
        </section>

        {/* RECHERCHE */}
        <div className="search-box">

          <span className="search-icon">
            🔍
          </span>

          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          {search && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setSearch("")}
            >
              ✕
            </button>
          )}

        </div>

        {/* RESULTAT */}
        {search && (
          <p className="resultat-recherche">
            {produitsFiltres.length} produit
            {produitsFiltres.length > 1 ? "s" : ""}
            {" "}trouvé
            {produitsFiltres.length > 1 ? "s" : ""}
            {" "}pour « {search} »
          </p>
        )}

        {/* LISTE */}
        <section className="produits-container">

          {produitsFiltres.length === 0 ? (

            <div className="aucun-resultat">

              <div className="aucun-icon">
                🔍
              </div>

              <h2>
                Aucun produit trouvé
              </h2>

              <p>
                Aucun produit ne correspond à votre
                recherche.
              </p>

              <button
                onClick={() => setSearch("")}
                className="btn-reset-search"
              >
                Voir tous les produits
              </button>

            </div>

          ) : (

            produitsFiltres.map((produit) => {

              const rupture =
                produit.stock !== undefined &&
                Number(produit.stock) <= 0;

              return (
                <article
                  className="produit-card"
                  key={produit.id}
                >

                  {/* IMAGE */}
                  <div className="produit-image">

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

                  {/* INFORMATIONS */}
                  <div className="produit-info">

                    {/* CATEGORIE */}
                    {produit.categorie && (
                      <span className="categorie">
                        {produit.categorie}
                      </span>
                    )}

                    {/* NOM */}
                    <h2>
                      {produit.nom}
                    </h2>

                    {/* DESCRIPTION */}
                    <p className="description">
                      {produit.description ||
                        "Produit technologique de qualité."}
                    </p>

                    {/* PRIX */}
                    <div className="prix">
                      {produit.prix} DT
                    </div>

                    {/* STOCK */}
                    {produit.stock !== undefined && (
                      <p
                        className={
                          rupture
                            ? "stock rupture"
                            : "stock disponible"
                        }
                      >
                        <span className="stock-point"></span>

                        {rupture
                          ? "Rupture de stock"
                          : `Stock disponible : ${produit.stock}`}
                      </p>
                    )}

                    {/* BOUTONS */}
                    <div className="produit-buttons">

                      <Link
                        to={`/Detailsproduit/${produit.id}`}
                        className="btn-details"
                      >
                        Voir les détails
                      </Link>

                      <button
                        type="button"
                        className="btn-panier"
                        onClick={() =>
                          ajouterAuPanier(produit)
                        }
                        disabled={rupture}
                      >
                        {rupture
                          ? "Rupture de stock"
                          : "Ajouter au panier"}
                      </button>

                    </div>

                  </div>

                </article>
              );
            })
          )}

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Produits;