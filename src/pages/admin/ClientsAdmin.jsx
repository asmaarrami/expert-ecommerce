import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import "../../css/adminClient.css";

function ClientsAdmin() {

  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);


  // ==========================================
  // CHARGER LES CLIENTS DEPUIS MONGODB
  // ==========================================

  const chargerClients = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/users"
      );

      const data = await response.json();

      if (response.ok) {

        // Ne garder que les clients
        const clientsSeulement =
          data.filter(
            user => user.role !== "admin"
          );

        setClients(clientsSeulement);

      } else {

        console.error(
          "Erreur récupération clients :",
          data
        );

        alert(
          data.message ||
          "Impossible de récupérer les clients."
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

    chargerClients();

  }, []);


  // ==========================================
  // SUPPRIMER CLIENT
  // ==========================================

  const supprimerClient = async (id) => {

    if (
      !window.confirm(
        "Voulez-vous vraiment supprimer ce client ?"
      )
    ) {
      return;
    }


    try {

      const response = await fetch(
        `http://localhost:5000/api/users/${id}`,
        {
          method: "DELETE"
        }
      );


      const data =
        await response.json();


      if (response.ok) {

        // Supprimer immédiatement de l'affichage
        setClients(
          ancienneListe =>
            ancienneListe.filter(
              client =>
                client._id !== id
            )
        );

        alert(
          "Client supprimé avec succès."
        );

      } else {

        alert(
          data.message ||
          "Impossible de supprimer le client."
        );

      }

    } catch (error) {

      console.error(
        "Erreur suppression client :",
        error
      );

      alert(
        "Impossible de contacter le serveur."
      );

    }

  };


  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <AdminLayout>

      <div className="admin-client-page">

        <div className="admin-list-header">

          <div>

            <h2>
              Gestion des clients
            </h2>

            <p>
              Consulter et gérer les comptes clients.
            </p>

          </div>

          <div className="client-count">

            {clients.length}

            <span>
              client{clients.length > 1 ? "s" : ""}
            </span>

          </div>

        </div>


        <div className="admin-table-container">

          {loading ? (

            <p className="empty">
              Chargement des clients...
            </p>

          ) : clients.length === 0 ? (

            <p className="empty">
              Aucun client enregistré.
            </p>

          ) : (

            <table className="admin-table">

              <thead>

                <tr>

                  <th>
                    Nom
                  </th>

                  <th>
                    Prénom
                  </th>

                  <th>
                    Email
                  </th>

                  <th>
                    Téléphone
                  </th>

                  <th>
                    Rôle
                  </th>

                  <th>
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {clients.map(
                  client => (

                    <tr
                      key={client._id}
                    >

                      <td>
                        {client.nom || "-"}
                      </td>

                      <td>
                        {client.prenom || "-"}
                      </td>

                      <td>
                        {client.email || "-"}
                      </td>

                      <td>
                        {client.telephone || "-"}
                      </td>

                      <td>

                        <span className="role-client">
                          Client
                        </span>

                      </td>

                      <td>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            supprimerClient(
                              client._id
                            )
                          }
                        >
                          Supprimer
                        </button>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          )}

        </div>

      </div>

    </AdminLayout>

  );

}

export default ClientsAdmin;