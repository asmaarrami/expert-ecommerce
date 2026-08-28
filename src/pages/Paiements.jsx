import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import "../css/paiement.css";

function Paiement() {

  const navigate = useNavigate();

  const [client, setClient] = useState({
    nom: "",
    email: "",
    telephone: "",
    adresse: "",
    ville: "",
    paiement: ""
  });


  // ==========================================
  // CHARGER LES INFORMATIONS DE L'UTILISATEUR
  // ==========================================

  useEffect(() => {

    const utilisateur =
      JSON.parse(localStorage.getItem("user"));

    if (!utilisateur) {

      navigate("/connexion");

      return;

    }

    setClient((ancienClient) => ({
      ...ancienClient,

      nom:
        utilisateur.nom ||
        utilisateur.prenom ||
        "",

      email:
        utilisateur.email ||
        "",

      telephone:
        utilisateur.telephone ||
        ""
    }));

  }, [navigate]);


  // ==========================================
  // MODIFIER LES INFORMATIONS
  // ==========================================

  const modifier = (e) => {

    setClient({
      ...client,
      [e.target.name]: e.target.value
    });

  };


  // ==========================================
  // CONFIRMER LA COMMANDE
  // ==========================================

  const confirmerCommande = async (e) => {

    e.preventDefault();


    // ==========================================
    // RÉCUPÉRER LE PANIER
    // ==========================================

    const panier =
      JSON.parse(localStorage.getItem("panier")) || [];


    // ==========================================
    // RÉCUPÉRER L'UTILISATEUR
    // ==========================================

    const utilisateur =
      JSON.parse(localStorage.getItem("user"));


    // ==========================================
    // VÉRIFIER UTILISATEUR
    // ==========================================

    if (!utilisateur) {

      alert("Vous devez vous connecter.");

      navigate("/connexion");

      return;

    }


    // ==========================================
    // RÉCUPÉRER L'ID UTILISATEUR
    // ==========================================

    const clientId =
      utilisateur._id || utilisateur.id;


    if (!clientId) {

      console.error(
        "Utilisateur enregistré dans localStorage :",
        utilisateur
      );

      alert(
        "Impossible de récupérer votre identifiant utilisateur. Veuillez vous reconnecter."
      );

      localStorage.removeItem("user");

      navigate("/connexion");

      return;

    }


    // ==========================================
    // VÉRIFIER LE PANIER
    // ==========================================

    if (panier.length === 0) {

      alert("Votre panier est vide.");

      navigate("/panier");

      return;

    }


    // ==========================================
    // CALCULER LE TOTAL
    // ==========================================

    const total = panier.reduce(

      (somme, produit) => {

        return (
          somme +
          Number(produit.prix || 0) *
          Number(produit.quantite || 0)
        );

      },

      0

    );


    // ==========================================
    // CRÉER LA COMMANDE
    // ==========================================

    const commande = {

      // IMPORTANT :
      // utiliser clientId et NON utilisateur._id

      clientId: clientId,

      informationsLivraison: {

        nom: client.nom,
        email: client.email,
        telephone: client.telephone,
        adresse: client.adresse,
        ville: client.ville,
        paiement: client.paiement

      },

      produits: panier,

      total: total

    };


    console.log(
      "Commande envoyée au backend :",
      commande
    );


    // ==========================================
    // ENVOYER AU BACKEND
    // ==========================================

    try {

      const response = await fetch(
        "http://localhost:5000/api/orders",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(commande)

        }
      );


      const data =
        await response.json();


      // ==========================================
      // SUCCÈS
      // ==========================================

      if (response.ok) {

  console.log(
    "Commande créée :",
    data.commande
  );

  // Supprimer le panier
  localStorage.removeItem("panier");

  // Aller vers la page confirmation
  navigate("/confirmation", {
    state: {
      commande: data.commande
    }
  });

}


      // ==========================================
      // ERREUR BACKEND
      // ==========================================

      else {

        console.error(
          "Erreur backend :",
          data
        );

        alert(
          data.message ||
          "Impossible de créer la commande."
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

    }

  };


  // ==========================================
  // AFFICHAGE
  // ==========================================

  return (

    <>

      <Header />


      <main className="paiement-page">

        <div className="paiement-container">


          <h1>
            Finaliser ma commande
          </h1>


          <p className="paiement-intro">
            Remplissez vos informations pour
            confirmer votre commande.
          </p>


          <form
            onSubmit={confirmerCommande}
            className="paiement-form"
          >


            {/* ============================
                INFORMATIONS CLIENT
            ============================ */}

            <h2>
              Informations de livraison
            </h2>


            <div className="form-group">

              <label>
                Nom complet
              </label>

              <input
                type="text"
                name="nom"
                value={client.nom}
                onChange={modifier}
                placeholder="Votre nom"
                required
              />

            </div>


            <div className="form-group">

              <label>
                Email
              </label>

              <input
                type="email"
                name="email"
                value={client.email}
                onChange={modifier}
                placeholder="exemple@email.com"
                required
              />

            </div>


            <div className="form-group">

              <label>
                Téléphone
              </label>

              <input
                type="tel"
                name="telephone"
                value={client.telephone}
                onChange={modifier}
                placeholder="Votre numéro de téléphone"
                required
              />

            </div>


            <div className="form-group">

              <label>
                Adresse
              </label>

              <input
                type="text"
                name="adresse"
                value={client.adresse}
                onChange={modifier}
                placeholder="Votre adresse"
                required
              />

            </div>


            <div className="form-group">

              <label>
                Ville
              </label>

              <input
                type="text"
                name="ville"
                value={client.ville}
                onChange={modifier}
                placeholder="Votre ville"
                required
              />

            </div>


            {/* ============================
                PAIEMENT
            ============================ */}

            <div className="form-group">

              <label>
                Mode de paiement
              </label>

              <select
                name="paiement"
                value={client.paiement}
                onChange={modifier}
                required
              >

                <option value="">
                  Choisir un mode de paiement
                </option>

                <option value="livraison">
                  Paiement à la livraison
                </option>
              </select>

            </div>


            {/* ============================
                BOUTON
            ============================ */}

            <button
              type="submit"
              className="btn-confirmer"
            >

              Confirmer la commande

            </button>


          </form>

        </div>

      </main>


      <Footer />

    </>

  );

}

export default Paiement;

