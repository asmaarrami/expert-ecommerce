import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import "../../css/adminDashboard.css";

function Dashboard() {

  const [produits, setProduits] = useState([]);
  const [commandes, setCommandes] = useState([]);
  const [clients, setClients] = useState([]);

  const [loading, setLoading] = useState(true);


  // ==========================================
  // CHARGER LES DONNÉES
  // ==========================================

  useEffect(() => {

    const chargerDashboard = async () => {

      try {

        // ==========================================
        // PRODUITS
        // ==========================================

        const produitsStorage =
          JSON.parse(
            localStorage.getItem("admin_products")
          ) || [];

        setProduits(produitsStorage);


        // ==========================================
        // CLIENTS DEPUIS MONGODB
        // ==========================================

        const responseClients = await fetch(
          "http://localhost:5000/api/users"
        );

        const dataClients =
          await responseClients.json();


        if (responseClients.ok) {

          const clientsSeulement =
            dataClients.filter(
              user => user.role !== "admin"
            );

          setClients(clientsSeulement);

        } else {

          console.error(
            "Erreur récupération clients :",
            dataClients
          );

        }


        // ==========================================
        // COMMANDES DEPUIS MONGODB
        // ==========================================

        const responseCommandes =
          await fetch(
            "http://localhost:5000/api/orders"
          );

        const dataCommandes =
          await responseCommandes.json();


        if (responseCommandes.ok) {

          setCommandes(dataCommandes);

        } else {

          console.error(
            "Erreur récupération commandes :",
            dataCommandes
          );

        }


      } catch (error) {

        console.error(
          "Erreur Dashboard :",
          error
        );

      } finally {

        setLoading(false);

      }

    };


    chargerDashboard();

  }, []);


  // ==========================================
  // COMMANDES LIVRÉES
  // ==========================================

  const commandesLivrees =
    commandes.filter(
      commande =>
        commande.statut === "Livrée"
    );


  // ==========================================
  // CHIFFRE D'AFFAIRES
  // UNIQUEMENT COMMANDES LIVRÉES
  // ==========================================

  const chiffreAffaires =
    commandesLivrees.reduce(
      (total, commande) =>
        total +
        Number(commande.total || 0),
      0
    );


  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <AdminLayout>

      <div className="admin-page-title">

        <h2>
          Tableau de bord
        </h2>

        <p>
          Bienvenue dans l'administration de EXPERT.
        </p>

      </div>


      {/* =====================================
          STATISTIQUES
      ===================================== */}

      {loading ? (

        <div className="dashboard-loading">
          Chargement du tableau de bord...
        </div>

      ) : (

        <div className="dashboard-stats">


          {/* PRODUITS */}

          <div className="stat-card">

            <span>
              📦
            </span>

            <div>

              <h3>
                Produits
              </h3>

              <strong>
                {produits.length}
              </strong>

            </div>

          </div>


          {/* CLIENTS */}

          <div className="stat-card">

            <span>
              👥
            </span>

            <div>

              <h3>
                Clients
              </h3>

              <strong>
                {clients.length}
              </strong>

            </div>

          </div>


          {/* COMMANDES */}

          <div className="stat-card">

            <span>
              🛒
            </span>

            <div>

              <h3>
                Commandes
              </h3>

              <strong>
                {commandes.length}
              </strong>

            </div>

          </div>


          {/* COMMANDES LIVRÉES */}

          <div className="stat-card">

            <span>
              🚚
            </span>

            <div>

              <h3>
                Commandes livrées
              </h3>

              <strong>
                {commandesLivrees.length}
              </strong>

            </div>

          </div>


          {/* CHIFFRE AFFAIRES */}

          <div className="stat-card">

            <span>
              💰
            </span>

            <div>

              <h3>
                Chiffre d'affaires
              </h3>

              <strong>
                {chiffreAffaires.toFixed(2)} DT
              </strong>

            </div>

          </div>


        </div>

      )}


      {/* =====================================
          DERNIÈRES COMMANDES
      ===================================== */}

      <div className="dashboard-table">

        <h3>
          Dernières commandes
        </h3>


        {loading ? (

          <p className="empty">
            Chargement...
          </p>

        ) : commandes.length === 0 ? (

          <p className="empty">
            Aucune commande pour le moment.
          </p>

        ) : (

          <table>

            <thead>

              <tr>

                <th>
                  Commande
                </th>

                <th>
                  Client
                </th>

                <th>
                  Total
                </th>

                <th>
                  Statut
                </th>

              </tr>

            </thead>


            <tbody>

              {commandes
                .slice()
                .sort(
                  (a, b) =>
                    new Date(
                      b.dateCommande || 0
                    ) -
                    new Date(
                      a.dateCommande || 0
                    )
                )
                .slice(0, 5)
                .map(
                  (commande, index) => (

                    <tr
                      key={
                        commande._id ||
                        index
                      }
                    >

                      {/* NUMÉRO */}

                      <td>

                        <strong>

                          {commande.numeroCommande ||
                            `#${commande._id
                              ?.slice(-6)
                              .toUpperCase()}`}

                        </strong>

                      </td>


                      {/* CLIENT */}

                      <td>

                        {commande.informationsLivraison
                          ?.nom ||
                          commande.clientId
                            ?.nom ||
                          "Client"}

                      </td>


                      {/* TOTAL */}

                      <td>

                        <strong>

                          {Number(
                            commande.total || 0
                          ).toFixed(2)}

                          {" "}DT

                        </strong>

                      </td>


                      {/* STATUT */}

                      <td>

                        <span
                          className={`dashboard-statut statut-${(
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

                      </td>

                    </tr>

                  )
                )}

            </tbody>

          </table>

        )}

      </div>

    </AdminLayout>

  );

}

export default Dashboard;

