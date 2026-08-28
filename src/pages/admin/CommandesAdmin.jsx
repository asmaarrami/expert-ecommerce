import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import "../../css/adminCommandes.css";

function CommandesAdmin() {

  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Stocker les statuts modifiés avant l'enregistrement
  const [statutsModifies, setStatutsModifies] = useState({});

  // Pour savoir quelle commande est en cours d'enregistrement
  const [enregistrement, setEnregistrement] = useState(null);


  // ==========================================
  // CHARGER LES COMMANDES
  // ==========================================

  const chargerCommandes = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/orders"
      );

      const data = await response.json();

      if (response.ok) {

        setCommandes(data);

      } else {

        console.error(
          "Erreur récupération commandes :",
          data
        );

        alert(
          data.message ||
          "Impossible de récupérer les commandes."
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


  useEffect(() => {

    chargerCommandes();

  }, []);


  // ==========================================
  // CHANGER LE STATUT TEMPORAIREMENT
  // ==========================================

  const changerStatut = (id, nouveauStatut) => {

    setStatutsModifies((anciensStatuts) => ({

      ...anciensStatuts,

      [id]: nouveauStatut

    }));

  };


  // ==========================================
  // ENREGISTRER LE STATUT
  // ==========================================

  const enregistrerStatut = async (id) => {

    const commande =
      commandes.find(
        (commande) =>
          commande._id === id
      );


    if (!commande) {

      return;

    }


    const nouveauStatut =
      statutsModifies[id] ||
      commande.statut ||
      "En attente";


    // Éviter une requête inutile
    if (
      nouveauStatut === commande.statut
    ) {

      alert(
        "Aucune modification à enregistrer."
      );

      return;

    }


    setEnregistrement(id);


    try {

      const response = await fetch(
        `http://localhost:5000/api/orders/${id}`,
        {

          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            statut: nouveauStatut
          })

        }
      );


      const data =
        await response.json();


      // ==========================================
      // SUCCÈS
      // ==========================================

      if (response.ok) {

        // Mettre à jour la commande
        setCommandes((ancienneListe) =>

          ancienneListe.map(
            (commande) =>

              commande._id === id
                ? {
                    ...commande,
                    statut: nouveauStatut
                  }
                : commande

          )

        );


        // Supprimer le statut temporaire
        setStatutsModifies((anciensStatuts) => {

          const copie = {
            ...anciensStatuts
          };

          delete copie[id];

          return copie;

        });


        alert(
          "Statut enregistré avec succès ✅"
        );

      } else {

        console.error(
          "Erreur modification statut :",
          data
        );

        alert(
          data.message ||
          "Impossible de modifier le statut."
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

      setEnregistrement(null);

    }

  };


  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <AdminLayout>

      <div className="admin-list-header">

        <div>

          <h2>
            Gestion des commandes
          </h2>

          <p>
            Consulter et gérer les commandes clients.
          </p>

        </div>

      </div>


      <div className="admin-table-container">

        {loading ? (

          <p className="empty">
            Chargement des commandes...
          </p>

        ) : commandes.length === 0 ? (

          <p className="empty">
            Aucune commande.
          </p>

        ) : (

          <table className="admin-table">

            <thead>

              <tr>

                <th>
                  Commande
                </th>

                <th>
                  Client
                </th>

                <th>
                  Date
                </th>

                <th>
                  Total
                </th>

                <th>
                  Statut
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {commandes.map((commande) => {

                const statutActuel =
                  commande.statut ||
                  "En attente";

                const statutTemporaire =
                  statutsModifies[
                    commande._id
                  ] ||
                  statutActuel;

                const modification =
                  statutTemporaire !==
                  statutActuel;


                return (

                  <tr
                    key={commande._id}
                  >

                    {/* ==========================
                        NUMERO COMMANDE
                    ========================== */}

                    <td>

                      <strong className="numero-commande">

                        {commande.numeroCommande ||
                          `#${commande._id
                            .slice(-6)
                            .toUpperCase()}`}

                      </strong>

                    </td>


                    {/* ==========================
                        CLIENT
                    ========================== */}

                    <td>

                      <div className="client-commande">

                        <strong>

                          {commande.clientId?.nom ||
                            commande.informationsLivraison?.nom ||
                            "Client"}

                        </strong>


                        {commande.clientId?.email && (

                          <small>
                            {commande.clientId.email}
                          </small>

                        )}

                      </div>

                    </td>


                    {/* ==========================
                        DATE
                    ========================== */}

                    <td>

                      {commande.dateCommande

                        ? new Date(
                            commande.dateCommande
                          ).toLocaleDateString(
                            "fr-FR"
                          )

                        : commande.createdAt

                        ? new Date(
                            commande.createdAt
                          ).toLocaleDateString(
                            "fr-FR"
                          )

                        : "Non disponible"

                      }

                    </td>


                    {/* ==========================
                        TOTAL
                    ========================== */}

                    <td>

                      <strong className="commande-total">

                        {Number(
                          commande.total || 0
                        ).toFixed(2)}

                        {" "}DT

                      </strong>

                    </td>


                    {/* ==========================
                        STATUT
                    ========================== */}

                    <td>

                      <div className="statut-container">

                        <select
                          className={`statut-select statut-${statutTemporaire
                            .toLowerCase()
                            .replaceAll(
                              " ",
                              "-"
                            )}`}

                          value={
                            statutTemporaire
                          }

                          onChange={(e) =>
                            changerStatut(
                              commande._id,
                              e.target.value
                            )
                          }
                        >

                          <option value="En attente">
                            En attente
                          </option>

                          <option value="En préparation">
                            En préparation
                          </option>

                          <option value="Expédiée">
                            Expédiée
                          </option>

                          <option value="Livrée">
                            Livrée
                          </option>

                          <option value="Annulée">
                            Annulée
                          </option>

                        </select>


                        {/* ======================
                            BOUTON ENREGISTRER
                        ====================== */}

                        {modification && (

                          <button
                            type="button"
                            className="btn-enregistrer-statut"

                            onClick={() =>
                              enregistrerStatut(
                                commande._id
                              )
                            }

                            disabled={
                              enregistrement ===
                              commande._id
                            }
                          >

                            {enregistrement ===
                            commande._id

                              ? "Enregistrement..."

                              : "Enregistrer"

                            }

                          </button>

                        )}

                      </div>

                    </td>


                    {/* ==========================
                        ACTION
                    ========================== */}

                    <td>

                      <Link
                        to={`/admin/commandes/${commande._id}`}
                        className="edit-btn"
                      >
                        Détails
                      </Link>

                    </td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        )}

      </div>

    </AdminLayout>

  );

}

export default CommandesAdmin;

