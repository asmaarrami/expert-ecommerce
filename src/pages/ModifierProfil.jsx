import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import "../css/profile.css";


function ModifierProfil() {


  const navigate = useNavigate();


  const utilisateur =
    JSON.parse(localStorage.getItem("user"));


  const [image, setImage] = useState(null);


  const [form, setForm] = useState({

    nom: "",
    prenom: "",
    telephone: "",
    adresse: "",
    avatar: ""

  });



  // Charger les informations du client

  useEffect(() => {


    if (!utilisateur) {

      navigate("/connexion");
      return;

    }



    fetch(
      `http://localhost:5000/api/users/${utilisateur._id}`
    )


      .then(res => res.json())


      .then(data => {


        setForm({

          nom: data.nom || "",

          prenom: data.prenom || "",

          telephone: data.telephone || "",

          adresse: data.adresse || "",

          avatar: data.avatar || ""


        });


      })


      .catch(error => {

        console.log(error);

      });



  }, []);



  // Modifier les champs

  function changer(e) {


    setForm({

      ...form,

      [e.target.name]: e.target.value

    });


  }




  // Sauvegarder les modifications

  async function sauvegarder(e) {


    e.preventDefault();



    const formData = new FormData();



    formData.append("nom", form.nom);

    formData.append("prenom", form.prenom);

    formData.append("telephone", form.telephone);

    formData.append("adresse", form.adresse);



    if (image) {

      formData.append("avatar", image);

    }




    try {


      const response = await fetch(

        `http://localhost:5000/api/users/${utilisateur._id}`,

        {

          method: "PUT",

          body: formData

        }

      );




      const data = await response.json();




      if (response.ok) {


        localStorage.setItem(

          "user",

          JSON.stringify(data.user)

        );



        alert("Profil modifié avec succès ✅");



        navigate("/profile");


      } else {


        alert(data.message);


      }




    } catch (error) {


      console.log(error);

      alert("Erreur serveur");


    }



  }





  return (

    <>


      <Header />



      <main className="profile-page">


        <div className="client-card">



          <h1>
            ✏️ Modifier mon profil
          </h1>




          <form onSubmit={sauvegarder}>


            <img

              src={
                form.avatar ||
                "/images/avatar.jpg"
              }

              alt="Avatar"

              className="profile-avatar"

            />




            <input

              type="text"

              name="nom"

              value={form.nom}

              onChange={changer}

              placeholder="Nom"

            />




            <input

              type="text"

              name="prenom"

              value={form.prenom}

              onChange={changer}

              placeholder="Prénom"

            />




            <input

              type="text"

              name="telephone"

              value={form.telephone}

              onChange={changer}

              placeholder="Téléphone"

            />




            <input

              type="text"

              name="adresse"

              value={form.adresse}

              onChange={changer}

              placeholder="Adresse"

            />




            <input

              type="file"

              accept="image/*"

              onChange={(e) =>
                setImage(e.target.files[0])
              }

            />
            <button className="edit-btn">
              💾 Enregistrer
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
export default ModifierProfil;