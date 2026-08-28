import { useState } from "react";
import "../css/style.css";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";

function Inscription() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nom,
            prenom,
            email,
            telephone,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        navigate("/connexion");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Erreur de connexion au serveur.");
    }
  };

  return (
    <>
      <Header />

      <main>
        <div className="box">

          <h1>Créer un compte</h1>

          <form onSubmit={handleSubmit}>

            <label>Nom</label>
            <input
              type="text"
              placeholder="Votre nom"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              required
            />

            <label>Prénom</label>
            <input
              type="text"
              placeholder="Votre prénom"
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              required
            />

            <label>Email</label>
            <input
              type="email"
              placeholder="Votre email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Téléphone</label>
            <input
              type="tel"
              placeholder="Votre téléphone"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              required
            />

            <label>Mot de passe</label>
            <input
              type="password"
              placeholder="Votre mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <label>Confirmer le mot de passe</label>
            <input
              type="password"
              placeholder="Confirmer le mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button type="submit">
              S'inscrire
            </button>

          </form>

          <p className="link-text">
            Vous avez déjà un compte ?{" "}
            <Link to="/connexion">
              Se connecter
            </Link>
          </p>

        </div>
      </main>
    </>
  );
}

export default Inscription;