import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../css/adminCommandes.css";


function AdminCommandes(){


const [commandes,setCommandes]=useState([]);



const chargerCommandes=()=>{


fetch("http://localhost:5000/api/orders")

.then(res=>res.json())

.then(data=>{

setCommandes(data);

})

.catch(err=>{

console.log(err);

});


};



useEffect(()=>{

chargerCommandes();

},[]);



const changerStatut=async(id,statut)=>{


await fetch(

`http://localhost:5000/api/orders/${id}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

statut:statut

})

}

);


chargerCommandes();


};



const supprimer=async(id)=>{


if(window.confirm("Supprimer cette commande ?")){


await fetch(

`http://localhost:5000/api/orders/${id}`,

{

method:"DELETE"

}

);


chargerCommandes();


}


};



return (

<>


<Header/>


<main className="admin-commandes">


<h1>
Gestion des commandes
</h1>



<div className="admin-container">


{

commandes.map((commande)=>(


<div 
className="admin-card"
key={commande._id}
>


<div className="admin-top">


<h2>

{commande.numeroCommande}

</h2>


<span>

{commande.statut}

</span>


</div>



<div className="client-info">


<h3>
Client
</h3>


<p>
Nom :
{commande.informationsLivraison.nom}
</p>


<p>
Email :
{commande.informationsLivraison.email}
</p>


<p>
Téléphone :
{commande.informationsLivraison.telephone}
</p>


</div>



<div className="actions">


<select

value={commande.statut}

onChange={(e)=>
changerStatut(
commande._id,
e.target.value
)
}

>


<option>
En attente
</option>


<option>
En préparation
</option>


<option>
Expédiée
</option>


<option>
Livrée
</option>


</select>



<button

onClick={()=>
supprimer(commande._id)
}

>

Supprimer

</button>


</div>



<h3>

Total :
{commande.total} DT

</h3>


</div>


))


}


</div>


</main>


<Footer/>


</>

);


}


export default AdminCommandes;