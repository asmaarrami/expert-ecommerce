import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import "../../css/adminProfil.css";

function ProfilAdmin() {

  const [admin, setAdmin] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: ""
  });

  useEffect(() => {

    const utilisateur =
      JSON.parse(localStorage.getItem("user"));

    if (utilisateur) {
      setAdmin(utilisateur);
    }

  }, []);

  const modifier = (e) => {

    e.preventDefault();

    localStorage.setItem(
      "user",
      JSON.stringify({
        ...admin,
        role: "admin"
      })
    );

    alert("Profil modifié avec succès.");

  };

  return (
    <AdminLayout>

      <h2 className="admin-title">
        Mon profil
      </h2>

      <div className="admin-form-container">

        <form onSubmit={modifier}>

          <label>Nom</label>

          <input
            value={admin.nom}
            onChange={e =>
              setAdmin({
                ...admin,
                nom: e.target.value
              })
            }
          />

          <label>Prénom</label>

          <input
            value={admin.prenom}
            onChange={e =>
              setAdmin({
                ...admin,
                prenom: e.target.value
              })
            }
          />

          <label>Email</label>

          <input
            type="email"
            value={admin.email}
            onChange={e =>
              setAdmin({
                ...admin,
                email: e.target.value
              })
            }
          />

          <label>Téléphone</label>

          <input
            value={admin.telephone || ""}
            onChange={e =>
              setAdmin({
                ...admin,
                telephone: e.target.value
              })
            }
          />

          <button type="submit">
            Enregistrer
          </button>

        </form>

      </div>

    </AdminLayout>
  );
}

export default ProfilAdmin;