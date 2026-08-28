import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import "../css/commandes.css";

function MesCommandes() {

  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();


  // ==========================================
  // CHARGER LES COMMANDES
  // ==========================================

  useEffect(() => {

    const utilisateur =
      JSON.parse(localStorage.getItem("user"));


    // Vérifier connexion
    if (!utilisateur) {

      navigate("/connexion");

      return;

    }


    // Vérifier ID
    const clientId =
      utilisateur._id || utilisateur.id;


    if (!clientId) {

      alert(
        "Impossible de récupérer votre identifiant."
      );

      localStorage.removeItem("user");

      navigate("/connexion");

      return;

    }


    // Récupérer les commandes MongoDB
    fetch(
      `http://localhost:5000/api/orders/client/${clientId}`
    )

      .then((res) => {

        if (!res.ok) {

          throw new Error(
            "Impossible de récupérer les commandes."
          );

        }

        return res.json();

      })

      .then((data) => {

        console.log(
          "Commandes du client :",
          data
        );

        setCommandes(data);

      })

      .catch((error) => {

        console.error(
          "Erreur commandes :",
          error
        );

      })

      .finally(() => {

        setLoading(false);

      });

  }, [navigate]);


  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <>

      <Header />


      <main className="commandes-container">

        <h1>
          Mes commandes
        </h1>


        {/* CHARGEMENT */}

        {loading && (

          <p className="aucune-commande">
            Chargement de vos commandes...
          </p>

        )}


        {/* AUCUNE COMMANDE */}

        {!loading &&
          commandes.length === 0 && (

            <div className="aucune-commande">

              <h2>
                Vous n'avez aucune commande.
              </h2>

              <p>
                Découvrez nos produits et passez
                votre première commande.
              </p>

              <button
                className="btn-continuer"
                onClick={() =>
                  navigate("/produits")
                }
              >
                Voir les produits
              </button>

            </div>

          )}


        {/* COMMANDES */}

        {!loading &&
          commandes.length > 0 && (

            <div className="commandes-liste">

              {commandes.map(
                (commande) => (

                  <div
                    className="commande-card"
                    key={commande._id}
                  >

                    {/* =========================
                        HEADER COMMANDE
                    ========================== */}

                    <div className="commande-header">

                      <div>

                        <h2>
                          Commande{" "}

                          {commande.numeroCommande ||
                            `#${commande._id
                              .slice(-6)
                              .toUpperCase()}`}
                        </h2>

                        <small>

                          {commande.dateCommande
                            ? new Date(
                                commande.dateCommande
                              ).toLocaleDateString(
                                "fr-FR"
                              )
                            : ""}

                        </small>

                      </div>


                      <span
                        className={`statut statut-${(
                          commande.statut ||
                          "En attente"
                        )
                          .toLowerCase()
                          .replaceAll(
                            " ",
                            "-"
                          )}`}
                      >

                        {commande.statut ||
                          "En attente"}

                      </span>

                    </div>


                    {/* =========================
                        PRODUITS
                    ========================== */}

                    <div className="commande-produits">

                      {commande.produits &&
                        commande.produits.map(
                          (produit, index) => {

                            const imageSrc =
                              produit.image
                                ?.startsWith(
                                  "/images/"
                                )
                                ? produit.image
                                : `/images/${produit.image}`;


                            return (

                              <div
                                className="commande-produit"
                                key={
                                  produit.produitId ||
                                  index
                                }
                              >

                                <img
                                  src={imageSrc}
                                  alt={
                                    produit.nom ||
                                    "Produit"
                                  }
                                  className="commande-image"
                                  onError={(e) => {
                                    e.target.src =
                                      "/images/default.jpg";
                                  }}
                                />


                                <div className="produit-info">

                                  <h3>
                                    {produit.nom}
                                  </h3>

                                  <p>
                                    Prix :{" "}
                                    <strong>
                                      {Number(
                                        produit.prix ||
                                        0
                                      ).toFixed(2)}{" "}
                                      DT
                                    </strong>
                                  </p>

                                  <p>
                                    Quantité :{" "}
                                    <strong>
                                      {produit.quantite ||
                                        1}
                                    </strong>
                                  </p>

                                </div>


                                <div className="produit-sous-total">

                                  {(
                                    Number(
                                      produit.prix ||
                                      0
                                    ) *
                                    Number(
                                      produit.quantite ||
                                      1
                                    )
                                  ).toFixed(2)}{" "}
                                  DT

                                </div>

                              </div>

                            );

                          }
                        )}

                    </div>


                    {/* =========================
                        FOOTER COMMANDE
                    ========================== */}

                    <div className="commande-footer">

                      <div>

                        <span>
                          Total de la commande
                        </span>

                        <strong>
                          {Number(
                            commande.total ||
                            0
                          ).toFixed(2)}{" "}
                          DT
                        </strong>

                      </div>


                      

                    </div>

                  </div>

                )
              )}

            </div>

          )}

      </main>


      <Footer />

    </>

  );

}

export default MesCommandes;