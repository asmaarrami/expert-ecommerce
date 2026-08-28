import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import "../../css/adminCategories.css";

function CategoriesAdmin() {

  const [categories, setCategories] = useState([]);
  const [nouvelleCategorie, setNouvelleCategorie] =
    useState("");

  useEffect(() => {

    const data =
      JSON.parse(localStorage.getItem("categories")) ||
      [
        "Ordinateurs",
        "PC Gamer",
        "Écrans",
        "Claviers",
        "Souris",
        "Accessoires"
      ];

    setCategories(data);

    localStorage.setItem(
      "categories",
      JSON.stringify(data)
    );

  }, []);

  const ajouter = () => {

    if (!nouvelleCategorie.trim()) {
      return;
    }

    const nouvelles = [
      ...categories,
      nouvelleCategorie
    ];

    setCategories(nouvelles);

    localStorage.setItem(
      "categories",
      JSON.stringify(nouvelles)
    );

    setNouvelleCategorie("");
  };

  const supprimer = (categorie) => {

    const nouvelles =
      categories.filter(c => c !== categorie);

    setCategories(nouvelles);

    localStorage.setItem(
      "categories",
      JSON.stringify(nouvelles)
    );
  };

  return (
    <AdminLayout>

      <h2 className="admin-title">
        Gestion des catégories
      </h2>

      <div className="category-form">

        <input
          value={nouvelleCategorie}
          onChange={e =>
            setNouvelleCategorie(e.target.value)
          }
          placeholder="Nouvelle catégorie"
        />

        <button onClick={ajouter}>
          Ajouter
        </button>

      </div>

      <div className="categories-list">

        {categories.map(categorie => (

          <div
            className="category-item"
            key={categorie}
          >

            <span>{categorie}</span>

            <button
              onClick={() =>
                supprimer(categorie)
              }
            >
              Supprimer
            </button>

          </div>

        ))}

      </div>

    </AdminLayout>
  );
}

export default CategoriesAdmin;