import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import "../../css/adminAdmins.css";

function AdminsAdmin() {

  const [admins, setAdmins] = useState([]);

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  // ==========================================
  // CHARGER LES ADMINS
  // ==========================================

  const chargerAdmins = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/users"
      );

      const data = await response.json();

      if (response.ok) {

        const seulementAdmins =
          data.filter(
            user => user.role === "admin"
          );

        setAdmins(seulementAdmins);

      } else {

        console.error(data);

        alert(
          data.message ||
          "Impossible de récupérer les administrateurs."
        );
      }

    } catch (error) {

      console.error(
        "Erreur récupération admins :",
        error
      );

      alert(
        "Impossible de contacter le serveur."
      );
    }
  };

  // ==========================================
  // CHARGEMENT INITIAL
  // ==========================================

  useEffect(() => {

    chargerAdmins();

  }, []);

  // ==========================================
  // MODIFIER FORMULAIRE
  // ==========================================

  const modifier = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  // ==========================================
  // AJOUTER ADMIN
  // ==========================================

  const ajouterAdmin = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await fetch(
        "http://localhost:5000/api/users/admin",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            nom: form.nom,
            prenom: form.prenom,
            email: form.email,
            password: form.password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {

        alert(
          data.message ||
          "Impossible de créer l'administrateur."
        );

        return;
      }

      alert(
        "Administrateur créé avec succès ✅"
      );

      // Vider formulaire
      setForm({
        nom: "",
        prenom: "",
        email: "",
        password: ""
      });

      // Recharger automatiquement
      await chargerAdmins();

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

  // ==========================================
  // SUPPRIMER ADMIN
  // ==========================================

  const supprimerAdmin = async (id) => {

    const confirmation = window.confirm(
      "Voulez-vous vraiment supprimer cet administrateur ?"
    );

    if (!confirmation) {
      return;
    }

    try {

      const response = await fetch(
        `http://localhost:5000/api/users/${id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok) {

        alert(
          data.message ||
          "Impossible de supprimer cet administrateur."
        );

        return;
      }

      alert(
        "Administrateur supprimé avec succès ✅"
      );

      // Supprimer directement de l'affichage
      setAdmins(
        anciensAdmins =>
          anciensAdmins.filter(
            admin => admin._id !== id
          )
      );

    } catch (error) {

      console.error(
        "Erreur suppression admin :",
        error
      );

      alert(
        "Impossible de contacter le serveur."
      );
    }
  };

  return (

    <AdminLayout>

      <div className="admin-page">

        <h2 className="admin-title">
          Administrateurs
        </h2>


        {/* =====================================
            FORMULAIRE
        ===================================== */}

        <div className="admin-form-container">

          <div className="admin-form-header">

            <h3>
              Nouvel administrateur
            </h3>

            <p>
              Créer un compte administrateur
            </p>

          </div>


          <form onSubmit={ajouterAdmin}>

            <div className="input-group">

              <label>
                Nom
              </label>

              <input
                type="text"
                name="nom"
                placeholder="Entrer le nom"
                value={form.nom}
                onChange={modifier}
                required
              />

            </div>


            <div className="input-group">

              <label>
                Prénom
              </label>

              <input
                type="text"
                name="prenom"
                placeholder="Entrer le prénom"
                value={form.prenom}
                onChange={modifier}
                required
              />

            </div>


            <div className="input-group">

              <label>
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="exemple@gmail.com"
                value={form.email}
                onChange={modifier}
                required
              />

            </div>


            <div className="input-group">

              <label>
                Mot de passe
              </label>

              <input
                type="password"
                name="password"
                placeholder="Créer un mot de passe"
                value={form.password}
                onChange={modifier}
                required
              />

            </div>


            <button
              className="btn-add-admin"
              type="submit"
              disabled={loading}
            >

              {loading
                ? "Création..."
                : "+ Ajouter administrateur"}

            </button>

          </form>

        </div>


        {/* =====================================
            LISTE DES ADMINS
        ===================================== */}

        <div className="admin-table-container">

          <h3 className="table-title">
            Liste des administrateurs
          </h3>


          {admins.length === 0 ? (

            <p className="empty">
              Aucun administrateur trouvé.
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
                    Rôle
                  </th>

                  <th>
                    Actions
                  </th>

                </tr>

              </thead>


              <tbody>

                {admins.map((admin) => (

                  <tr key={admin._id}>

                    <td>
                      {admin.nom}
                    </td>

                    <td>
                      {admin.prenom}
                    </td>

                    <td>
                      {admin.email}
                    </td>

                    <td>

                      <span className="role-admin">
                        Administrateur
                      </span>

                    </td>

                    <td>

                      <button
                        className="btn-delete-admin"
                        onClick={() =>
                          supprimerAdmin(admin._id)
                        }
                      >
                         Supprimer
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>

    </AdminLayout>
  );
}

export default AdminsAdmin;