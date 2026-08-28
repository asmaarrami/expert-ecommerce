import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../css/panierFlottant.css";

function PanierFlottant() {
  const navigate = useNavigate();
  const location = useLocation();

  const [nombreProduits, setNombreProduits] = useState(0);

  // =====================================================
  // ACTUALISER LE PANIER
  // =====================================================

  const actualiserPanier = () => {
    const panierSauvegarde = localStorage.getItem("panier");

    // Panier supprimé
    if (!panierSauvegarde) {
      setNombreProduits(0);
      return;
    }

    try {
      const panier = JSON.parse(panierSauvegarde);

      // Panier vide
      if (!Array.isArray(panier) || panier.length === 0) {
        setNombreProduits(0);
        return;
      }

      // Calcul du nombre total
      const total = panier.reduce((somme, produit) => {
        return somme + Number(produit.quantite || 1);
      }, 0);

      setNombreProduits(total);

    } catch (error) {
      console.error("Erreur lecture panier :", error);
      setNombreProduits(0);
    }
  };

  // =====================================================
  // SURVEILLER LES MODIFICATIONS
  // =====================================================

  useEffect(() => {
    actualiserPanier();

    window.addEventListener(
      "panierModifie",
      actualiserPanier
    );

    window.addEventListener(
      "storage",
      actualiserPanier
    );

    return () => {
      window.removeEventListener(
        "panierModifie",
        actualiserPanier
      );

      window.removeEventListener(
        "storage",
        actualiserPanier
      );
    };
  }, []);

  // =====================================================
  // VÉRIFIER À CHAQUE CHANGEMENT DE PAGE
  // =====================================================

  useEffect(() => {
    actualiserPanier();
  }, [location.pathname]);

  // =====================================================
  // SI PANIER VIDE → PAS D'ICÔNE
  // =====================================================

  if (nombreProduits <= 0) {
    return null;
  }

  // =====================================================
  // AFFICHER L'ICÔNE
  // =====================================================

  return (
    <button
      className="panier-flottant"
      onClick={() => navigate("/panier")}
      title="Voir mon panier"
      type="button"
    >
      <span className="icone-panier">
        🛒
      </span>

      <span className="badge-panier">
        {nombreProduits}
      </span>
    </button>
  );
}

export default PanierFlottant;