import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import "../../css/AjouterProduit.css";

function AjouterProduit() {
const navigate = useNavigate();

const [produit, setProduit] = useState({
nom: "",
prix: "",
categorie: "",
description: "",
stock: "",
image: ""
});

// =====================================================
// MODIFIER LES CHAMPS
// =====================================================

const handleChange = (e) => {
setProduit({
...produit,
[e.target.name]: e.target.value
});
};

// =====================================================
// AJOUTER LE PRODUIT
// =====================================================

const ajouterProduit = (e) => {
e.preventDefault();

// Récupérer les produits déjà enregistrés
const produitsExistants =
  JSON.parse(localStorage.getItem("admin_products")) || [];

// Créer le nouveau produit
const nouveauProduit = {
  id: Date.now(),

  nom: produit.nom.trim(),

  prix: Number(produit.prix),

  categorie: produit.categorie.trim(),

  description: produit.description.trim(),

  stock: Number(produit.stock),

  // Exemple : /images/jbl.jpeg
  image: produit.image.trim()
};

// Ajouter le nouveau produit
const nouveauxProduits = [
  ...produitsExistants,
  nouveauProduit
];

// Sauvegarder dans localStorage
localStorage.setItem(
  "admin_products",
  JSON.stringify(nouveauxProduits)
);

alert("Produit ajouté avec succès !");

// Retour vers la liste des produits
navigate("/admin/produits");


};

// =====================================================
// AFFICHAGE
// =====================================================

return ( <AdminLayout>

  <div className="admin-form-container">

    <h1>Ajouter un produit</h1>

    <form onSubmit={ajouterProduit}>

      {/* =========================
          NOM
      ========================== */}

      <div>
        <label htmlFor="nom">
          Nom du produit
        </label>

        <input
          id="nom"
          type="text"
          name="nom"
          value={produit.nom}
          onChange={handleChange}
          placeholder="Ex : JBL PartyBox 710"
          required
        />
      </div>


      {/* =========================
          PRIX
      ========================== */}

      <div>
        <label htmlFor="prix">
          Prix (DT)
        </label>

        <input
          id="prix"
          type="number"
          name="prix"
          value={produit.prix}
          onChange={handleChange}
          placeholder="Ex : 350"
          min="0"
          step="0.01"
          required
        />
      </div>


      {/* =========================
          CATEGORIE
      ========================== */}

      <div>
        <label htmlFor="categorie">
          Catégorie
        </label>

        <input
          id="categorie"
          type="text"
          name="categorie"
          value={produit.categorie}
          onChange={handleChange}
          placeholder="Ex : Audio"
          required
        />
      </div>


      {/* =========================
          DESCRIPTION
      ========================== */}

      <div>
        <label htmlFor="description">
          Description
        </label>

        <textarea
          id="description"
          name="description"
          value={produit.description}
          onChange={handleChange}
          placeholder="Décrire le produit..."
          required
        />
      </div>


      {/* =========================
          STOCK
      ========================== */}

      <div>
        <label htmlFor="stock">
          Stock
        </label>

        <input
          id="stock"
          type="number"
          name="stock"
          value={produit.stock}
          onChange={handleChange}
          placeholder="Ex : 10"
          min="0"
          required
        />
      </div>


      {/* =========================
          IMAGE
      ========================== */}

      <div>
        <label htmlFor="image">
          Image du produit
        </label>

        <input
          id="image"
          type="text"
          name="image"
          value={produit.image}
          onChange={handleChange}
          placeholder="/images/jbl.jpeg"
        />

        <small className="image-help">
          Exemple : /images/jbl.jpeg
        </small>
      </div>


      {/* =========================
          BOUTON
      ========================== */}

      <button type="submit">
        📦 Ajouter le produit
      </button>

    </form>

  </div>

</AdminLayout>


);
}

export default AjouterProduit;
