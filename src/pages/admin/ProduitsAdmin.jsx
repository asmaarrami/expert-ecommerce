import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import "../../css/adminProduits.css";

function ProduitsAdmin() {

  const [produits, setProduits] = useState([]);
  const [recherche, setRecherche] = useState("");

  useEffect(() => {

    const data =
      JSON.parse(localStorage.getItem("admin_products")) || [];

    setProduits(data);

  }, []);

  const supprimerProduit = (id) => {

    if (!window.confirm("Supprimer ce produit ?")) {
      return;
    }

    const nouveauxProduits =
      produits.filter(produit => produit.id !== id);

    setProduits(nouveauxProduits);

    localStorage.setItem(
      "admin_products",
      JSON.stringify(nouveauxProduits)
    );
  };

  const produitsFiltres = produits.filter(produit =>
    produit.nom
      ?.toLowerCase()
      .includes(recherche.toLowerCase())
  );

  return (
    <AdminLayout>

      <div className="admin-list-header">

        <div>
          <h2>Gestion des produits</h2>
          <p>Gérer les produits de la boutique.</p>
        </div>

        <Link
          to="/admin/produits/ajouter"
          className="admin-btn"
        >
          + Ajouter un produit
        </Link>

      </div>

      <div className="admin-search">
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={recherche}
          onChange={(e) =>
            setRecherche(e.target.value)
          }
        />
      </div>

      <div className="admin-table-container">

        <table className="admin-table">

          <thead>
            <tr>
              <th>Image</th>
              <th>Produit</th>
              <th>Prix</th>
              <th>Stock</th>
              <th>Catégorie</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {produitsFiltres.map(produit => (

              <tr key={produit.id}>

                <td>
                  <img
                    src={produit.image}
                    alt={produit.nom}
                    className="admin-product-image"
                  />
                </td>

                <td>{produit.nom}</td>

                <td>
                  {produit.prix} DT
                </td>

                <td>
                  {produit.stock ?? 0}
                </td>

                <td>
                  {produit.categorie || "Non définie"}
                </td>

                <td className="actions">

                  <Link
                    to={`/admin/produits/modifier/${produit.id}`}
                    className="edit-btn"
                  >
                    Modifier
                  </Link>

                  <button
                    onClick={() =>
                      supprimerProduit(produit.id)
                    }
                    className="delete-btn"
                  >
                    Supprimer
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

        {produitsFiltres.length === 0 && (
          <p className="empty">
            Aucun produit trouvé.
          </p>
        )}

      </div>

    </AdminLayout>
  );
}

export default ProduitsAdmin;