import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import "../../css/adminCommandeDetail.css";

function DetailCommandeAdmin() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [commande, setCommande] = useState(null);
  const [loading, setLoading] = useState(true);


  // ==========================================
  // CHARGER LA COMMANDE
  // ==========================================

  useEffect(() => {

    const chargerCommande = async () => {

      try {

        const response = await fetch(
          `http://localhost:5000/api/orders/${id}`
        );

        const data = await response.json();

        if (response.ok) {

          setCommande(data);

        } else {

          console.error(
            "Erreur récupération commande :",
            data
          );

          alert(
            data.message ||
            "Commande introuvable."
          );

        }

      } catch (error) {

        console.error(
          "Erreur serveur :",
          error
        );

        alert(
          "Impossible de contacter le serveur."
        );

      } finally {

        setLoading(false);

      }

    };


    chargerCommande();

  }, [id]);


  // ==========================================
  // CHARGEMENT
  // ==========================================

  if (loading) {

    return (

      <AdminLayout>

        <div className="commande-detail-loading">

          <div className="loading-spinner"></div>

          <p>
            Chargement de la commande...
          </p>

        </div>

      </AdminLayout>

    );

  }


  // ==========================================
  // COMMANDE INTROUVABLE
  // ==========================================

  if (!commande) {

    return (

      <AdminLayout>

        <div className="commande-detail-empty">

          <h2>
            Commande introuvable
          </h2>

          <button
            className="btn-retour"
            onClick={() =>
              navigate("/admin/commandes")
            }
          >
            Retour aux commandes
          </button>

        </div>

      </AdminLayout>

    );

  }


  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <AdminLayout>

      <div className="commande-detail-page">


        {/* ==================================
            EN-TÊTE
        ================================== */}

        <div className="commande-detail-header">

          <div>

            <button
              className="btn-retour"
              onClick={() =>
                navigate("/admin/commandes")
              }
            >
              ← Retour aux commandes
            </button>

            <h2>
              Détails de la commande
            </h2>

            <p className="commande-numero">

              {commande.numeroCommande ||
                `#${commande._id
                  .slice(-6)
                  .toUpperCase()}`}

            </p>

          </div>


          <span
            className={`detail-statut statut-${(
              commande.statut ||
              "En attente"
            )
              .toLowerCase()
              .replaceAll(" ", "-")}`}
          >

            {commande.statut ||
              "En attente"}

          </span>

        </div>


        {/* ==================================
            INFORMATIONS CLIENT
        ================================== */}

        <div className="detail-card">

          <h3>
            Informations client
          </h3>


          <div className="client-detail-grid">

            <div>

              <span>
                Nom
              </span>

              <strong>
                {commande.informationsLivraison?.nom ||
                  commande.clientId?.nom ||
                  "Non disponible"}
              </strong>

            </div>


            <div>

              <span>
                Email
              </span>

              <strong>
                {commande.informationsLivraison?.email ||
                  commande.clientId?.email ||
                  "Non disponible"}
              </strong>

            </div>


            <div>

              <span>
                Téléphone
              </span>

              <strong>
                {commande.informationsLivraison?.telephone ||
                  "Non disponible"}
              </strong>

            </div>


            <div>

              <span>
                Ville
              </span>

              <strong>
                {commande.informationsLivraison?.ville ||
                  "Non disponible"}
              </strong>

            </div>


            <div className="adresse-client">

              <span>
                Adresse
              </span>

              <strong>
                {commande.informationsLivraison?.adresse ||
                  "Non disponible"}
              </strong>

            </div>


            <div>

              <span>
                Paiement
              </span>

              <strong>
                {commande.informationsLivraison?.paiement ===
                "livraison"
                  ? "Paiement à la livraison"
                  : commande.informationsLivraison?.paiement ===
                    "carte"
                  ? "Carte bancaire"
                  : commande.informationsLivraison?.paiement ||
                    "Non disponible"}
              </strong>

            </div>

          </div>

        </div>


        {/* ==================================
            PRODUITS
        ================================== */}

        <div className="detail-card">

          <div className="produits-header">

            <div>

              <h3>
                Articles commandés
              </h3>

              <p>
                {commande.produits?.length || 0} article(s)
              </p>

            </div>

          </div>


          <div className="produits-commandes">

            {commande.produits &&
            commande.produits.length > 0 ? (

              commande.produits.map(
                (produit, index) => {

                  const prix =
                    Number(produit.prix || 0);

                  const quantite =
                    Number(produit.quantite || 0);

                  const sousTotal =
                    prix * quantite;


                  return (

                    <div
                      className="produit-commande"
                      key={
                        produit.produitId ||
                        index
                      }
                    >


                      {/* PHOTO */}

                      <div className="produit-image-container">

                        {produit.image ? (

                          <img
                            src={
                              produit.image.startsWith("/")
                                ? produit.image
                                : `/images/${produit.image}`
                            }
                            alt={
                              produit.nom ||
                              "Produit"
                            }
                            className="produit-image"
                            onError={(e) => {

                              e.target.style.display =
                                "none";

                              e.target.parentElement
                                .classList.add(
                                  "image-error"
                                );

                            }}
                          />

                        ) : (

                          <div className="no-image">
                            📦
                          </div>

                        )}

                      </div>


                      {/* INFORMATIONS */}

                      <div className="produit-informations">

                        <h4>
                          {produit.nom ||
                            "Produit sans nom"}
                        </h4>

                        <p className="produit-reference">

                          Référence :
                          {" "}
                          {produit.produitId ||
                            "N/A"}

                        </p>

                      </div>


                      {/* PRIX UNITAIRE */}

                      <div className="produit-prix">

                        <span>
                          Prix unitaire
                        </span>

                        <strong>
                          {prix.toFixed(2)} DT
                        </strong>

                      </div>


                      {/* QUANTITÉ */}

                      <div className="produit-quantite">

                        <span>
                          Quantité
                        </span>

                        <strong>
                          {quantite}
                        </strong>

                      </div>


                      {/* SOUS TOTAL */}

                      <div className="produit-total">

                        <span>
                          Sous-total
                        </span>

                        <strong>
                          {sousTotal.toFixed(2)} DT
                        </strong>

                      </div>

                    </div>

                  );

                }

              )

            ) : (

              <p className="empty">
                Aucun produit dans cette commande.
              </p>

            )}

          </div>


          {/* ==================================
              TOTAL
          ================================== */}

          <div className="commande-total-section">

            <span>
              Total de la commande
            </span>

            <strong>
              {Number(
                commande.total || 0
              ).toFixed(2)} DT
            </strong>

          </div>

        </div>


        {/* ==================================
            DATE
        ================================== */}

        <div className="commande-date">

          Commande passée le{" "}

          <strong>

            {commande.dateCommande
              ? new Date(
                  commande.dateCommande
                ).toLocaleString("fr-FR")
              : "Date non disponible"}

          </strong>

        </div>

      </div>

    </AdminLayout>

  );

}

export default DetailCommandeAdmin;
