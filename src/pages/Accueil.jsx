import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/style1.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
function Accueil() {
  const [recherche, setRecherche] = useState("");
  const navigate = useNavigate();
  const handleRecherche = (e) => {
    e.preventDefault(); 
    if (recherche.trim() !== "") {
      navigate(`/produits?search=${encodeURIComponent(recherche)}`);
    }
  };
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-content">
            <span>TECHNOLOGIE & INFORMATIQUE</span>
            <h1>
              Tout votre matériel informatique
            </h1>
            <p>
              Découvrez les meilleurs produits informatiques
              au meilleur prix.
            </p>
          
          </div>
          <div className="imageaccueil">
            <img
              src="/images/acc.jpeg"
              alt="Matériel informatique"
            />
          </div>
        </section>
        <section className="section">
          <h2>Nos catégories</h2>
          <div className="categories">
            <div className="category">
              <h3>Ordinateurs</h3>
              <p>PC et ordinateurs portables</p>
            </div>
            <div className="category">
              <h3>Imprimantes</h3>
              <p>Imprimantes 3D et laser</p>
            </div>
            <div className="category">
              <h3>Smartphones</h3>
              <p>Produits pour smartphones</p>
            </div>
            <div className="category">
              <h3>Accessoires</h3>
              <p>Claviers, souris et casques</p>
            </div>
          </div>
        </section>
        <section className="section">
          <h2>Produits populaires</h2>
          <div className="products">
            <div className="product">
              <img
                src="/images/pc-portable-lenovo.jpg"
                alt="PC Portable Lenovo"
              />
              <h3>PC Portable Lenovo</h3>
              <p className="prix">1 280 DT</p>
              <Link to="/detailsproduit/1">
                Voir le produit
              </Link>
            </div>
            <div className="product">
              <img
                src="/images/impri can.jpg"
                alt="Imprimante Canon"
              />
              <h3>Imprimante Canon</h3>
              <p className="prix">550 DT</p>
              <Link to="/detailsproduit/15">
                Voir le produit
              </Link>
            </div>
            <div className="product">

              <img
                src="/images/samsung.jpeg"
                alt="Smartphone Samsung"
              />

              <h3>Samsung Galaxy S26 Ultra</h3>

              <p className="prix">7 999 DT</p>

              <Link to="/detailsproduit/22">
                Voir le produit
              </Link>

            </div>


            <div className="product">

              <img
                src="/images/clavier1.jpeg"
                alt="Clavier informatique"
              />

              <h3>Clavier Dell</h3>

              <p className="prix">15 DT</p>

              <Link to="/detailsproduit/35">
                Voir le produit
              </Link>

            </div>

          </div>

        </section>

      </main>

      <Footer />

    </>
  );
}

export default Accueil;