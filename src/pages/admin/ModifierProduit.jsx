import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import "../../css/adminProduits.css";

function ModifierProduit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [produit, setProduit] = useState({
    nom: "",
    prix: "",
    stock: "",
    categorie: "",
    description: "",
    image: ""
  });

  const [chargement, setChargement] = useState(true);
  const [enregistrement, setEnregistrement] = useState(false);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  // =====================================================
  // RÉCUPÉRER LE PRODUIT
  // =====================================================

  useEffect(() => {
    const recupererProduit = async () => {
      try {
        setChargement(true);
        setErreur("");

        if (!id) {
          throw new Error("Identifiant du produit manquant.");
        }

        const response = await fetch(
          `http://localhost:5000/api/products/${id}`
        );

        const texte = await response.text();

        let data;

        try {
          data = JSON.parse(texte);
        } catch {
          console.error("Réponse backend non JSON :", texte);
          throw new Error(
            `Erreur serveur (${response.status}). Vérifiez la route /api/products/${id}`
          );
        }

        console.log("Produit récupéré :", data);

        if (!response.ok) {
          throw new Error(
            data.message || "Produit introuvable."
          );
        }

        // Le backend peut renvoyer :
        // { product: {...} }
        // ou
        // { produit: {...} }
        // ou directement {...}

        const produitData =
          data.product ||
          data.produit ||
          data;

        if (!produitData) {
          throw new Error("Les données du produit sont introuvables.");
        }

        setProduit({
          nom: produitData.nom || "",
          prix: produitData.prix ?? "",
          stock: produitData.stock ?? "",
          categorie: produitData.categorie || "",
          description: produitData.description || "",
          image: produitData.image || ""
        });

      } catch (error) {
        console.error(
          "Erreur récupération produit :",
          error
        );

        setErreur(
          error.message ||
          "Impossible de récupérer le produit."
        );

      } finally {
        setChargement(false);
      }
    };

    recupererProduit();
  }, [id]);

  // =====================================================
  // MODIFIER LES CHAMPS
  // =====================================================

  const changer = (e) => {
    const { name, value } = e.target;

    setProduit((ancienProduit) => ({
      ...ancienProduit,
      [name]: value
    }));
  };

  // =====================================================
  // ENREGISTRER LES MODIFICATIONS
  // =====================================================

  const modifierProduit = async (e) => {
    e.preventDefault();

    setMessage("");
    setErreur("");
    setEnregistrement(true);

    try {
      console.log("Modification du produit :", id);
      console.log("Données envoyées :", produit);

      const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nom: produit.nom,
            prix: Number(produit.prix),
            stock: Number(produit.stock),
            categorie: produit.categorie,
            description: produit.description,
            image: produit.image
          })
        }
      );

      const texte = await response.text();

      let data = {};

      try {
        data = JSON.parse(texte);
      } catch {
        console.error(
          "Réponse backend non JSON :",
          texte
        );

        data = {
          message: texte
        };
      }

      console.log("Réponse backend :", data);

      if (!response.ok) {
        throw new Error(
          data.message ||
          `Erreur serveur (${response.status})`
        );
      }

      setMessage(
        "✅ Produit modifié avec succès !"
      );

      // Retour vers la liste après 1 seconde
      setTimeout(() => {
        navigate("/admin/produits");
      }, 1000);

    } catch (error) {
      console.error(
        "Erreur modification produit :",
        error
      );

      setErreur(
        error.message ||
        "Impossible de modifier le produit."
      );

    } finally {
      setEnregistrement(false);
    }
  };

  // =====================================================
  // CHARGEMENT
  // =====================================================

  if (chargement) {
    return (
      <AdminLayout>
        <div className="modifier-produit-page">
          <div className="modifier-produit-card">
            <h2>Chargement du produit...</h2>
          </div>
        </div>
      </AdminLayout>
    );
  }

  // =====================================================
  // AFFICHAGE
  // =====================================================

  return (
    <AdminLayout>

      <div className="modifier-produit-page">

        <div className="modifier-produit-card">

          <h1>Modifier le produit</h1>

          {/* MESSAGE SUCCÈS */}

          {message && (
            <div className="message-success">
              {message}
            </div>
          )}

          {/* MESSAGE ERREUR */}

          {erreur && (
            <div className="message-error">
              {erreur}
            </div>
          )}

          <form onSubmit={modifierProduit}>

            {/* NOM */}

            <div className="form-group">

              <label htmlFor="nom">
                Nom du produit
              </label>

              <input
                id="nom"
                type="text"
                name="nom"
                value={produit.nom}
                onChange={changer}
                required
              />

            </div>

            {/* PRIX */}

            <div className="form-group">

              <label htmlFor="prix">
                Prix
              </label>

              <input
                id="prix"
                type="number"
                name="prix"
                value={produit.prix}
                onChange={changer}
                min="0"
                step="0.01"
                required
              />

            </div>

            {/* STOCK */}

            <div className="form-group">

              <label htmlFor="stock">
                Stock
              </label>

              <input
                id="stock"
                type="number"
                name="stock"
                value={produit.stock}
                onChange={changer}
                min="0"
                required
              />

            </div>

            {/* CATÉGORIE */}

            <div className="form-group">

              <label htmlFor="categorie">
                Catégorie
              </label>

              <input
                id="categorie"
                type="text"
                name="categorie"
                value={produit.categorie}
                onChange={changer}
                required
              />

            </div>

            {/* DESCRIPTION */}

            <div className="form-group">

              <label htmlFor="description">
                Description
              </label>

              <textarea
                id="description"
                name="description"
                value={produit.description}
                onChange={changer}
                rows="5"
              />

            </div>

            {/* IMAGE */}

            <div className="form-group">

              <label htmlFor="image">
                Image
              </label>

              <input
                id="image"
                type="text"
                name="image"
                value={produit.image}
                onChange={changer}
                placeholder="Exemple : souris.jpg"
              />

            </div>

            {/* BOUTONS */}

            <div className="actions">

              <button
                type="submit"
                className="btn-enregistrer"
                disabled={enregistrement}
              >
                {enregistrement
                  ? "Enregistrement..."
                  : "Enregistrer les modifications"}
              </button>

              <button
                type="button"
                className="btn-annuler"
                onClick={() =>
                  navigate("/admin/produits")
                }
                disabled={enregistrement}
              >
                Annuler
              </button>

            </div>

          </form>

        </div>

      </div>

    </AdminLayout>
  );
}

export default ModifierProduit;
