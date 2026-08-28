import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import "../css/style.css";

function Connexion() {

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [message, setMessage] = useState("");

const navigate = useNavigate();

const handleSubmit = async (e) => {
e.preventDefault();


try {

  const response = await fetch(
    "http://localhost:5000/api/auth/login",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        email: email,
        password: password
      })
    }
  );

  const data = await response.json();

  if (response.ok) {

    // Enregistrer l'utilisateur connecté
    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );

    setMessage("Connexion réussie !");

    // Redirection selon le rôle
    setTimeout(() => {

      if (data.user.role === "admin") {

        // ==========================
        // ADMIN
        // ==========================
        navigate("/admin");

      } else {

        // ==========================
        // CLIENT
        // ==========================
        navigate("/profile");

      }

    }, 1000);

  } else {

    setMessage(
      data.message ||
      "Email ou mot de passe incorrect"
    );

  }

} catch (error) {

  console.log(error);

  setMessage(
    "Erreur de connexion au serveur"
  );
}


};

return (
<> <Header />

  <main>

    <div className="box">

      <h1>
        Connexion
      </h1>

      {message && (
        <p className="success-message">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <label htmlFor="email">
          Email
        </label>

        <input
          type="email"
          id="email"
          placeholder="Votre email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <label htmlFor="password">
          Mot de passe
        </label>

        <input
          type="password"
          id="password"
          placeholder="Votre mot de passe"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        <button type="submit">
          Se connecter
        </button>

      </form>

      <p className="link-text">

        Vous n'avez pas de compte ?{" "}

        <Link to="/inscription">
          Créer un compte
        </Link>

      </p>

    </div>

  </main>
</>

);
}

export default Connexion;
