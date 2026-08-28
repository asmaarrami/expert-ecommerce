import { BrowserRouter, Routes, Route } from "react-router-dom";

// ================= CLIENT =================

import Accueil from "./pages/Accueil";
import Produits from "./pages/Produits";
import Panier from "./pages/Panier";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import DetailsProduit from "./pages/DetailsProduit";
import Profile from "./pages/Profile";
import ModifierProfil from "./pages/ModifierProfil";
import MesCommandes from "./pages/MesCommandes";
import DetailsCommande from "./pages/DetailsCommande";
import Paiement from "./pages/Paiements";
import Confirmation from "./pages/Confirmation";

import PanierFlottant from "./components/PanierFlottant";

// ================= ADMIN =================

import AdminRoute from "./pages/admin/AdminRoute";

import Dashboard from "./pages/admin/Dashboard";
import ProduitsAdmin from "./pages/admin/ProduitsAdmin";
import AjouterProduit from "./pages/admin/AjouterProduit";
import ModifierProduit from "./pages/admin/ModifierProduit";
import CommandesAdmin from "./pages/admin/CommandesAdmin";
import DetailCommandeAdmin from "./pages/admin/DetailCommandeAdmin";
import ClientsAdmin from "./pages/admin/ClientsAdmin";
import CategoriesAdmin from "./pages/admin/CategoriesAdmin";
import AdminsAdmin from "./pages/admin/AdminsAdmin";
import ProfilAdmin from "./pages/admin/ProfilAdmin";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* =====================================================
            CLIENT
        ===================================================== */}

        <Route
          path="/"
          element={<Accueil />}
        />

        <Route
          path="/produits"
          element={<Produits />}
        />

        <Route
          path="/detailsproduit/:id"
          element={<DetailsProduit />}
        />

        <Route
          path="/panier"
          element={<Panier />}
        />

        <Route
          path="/connexion"
          element={<Connexion />}
        />

        <Route
          path="/inscription"
          element={<Inscription />}
        />

        <Route
          path="/paiement"
          element={<Paiement />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/modifierprofil"
          element={<ModifierProfil />}
        />

        <Route
          path="/commandes"
          element={<MesCommandes />}
        />

        <Route
          path="/detailscommande/:id"
          element={<DetailsCommande />}
        />

        <Route
          path="/confirmation"
          element={<Confirmation />}
        />


        {/* =====================================================
            ADMIN
        ===================================================== */}

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Dashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/produits"
          element={
            <AdminRoute>
              <ProduitsAdmin />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/produits/ajouter"
          element={
            <AdminRoute>
              <AjouterProduit />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/produits/modifier/:id"
          element={
            <AdminRoute>
              <ModifierProduit />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/commandes"
          element={
            <AdminRoute>
              <CommandesAdmin />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/commandes/:id"
          element={
            <AdminRoute>
              <DetailCommandeAdmin />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/clients"
          element={
            <AdminRoute>
              <ClientsAdmin />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <AdminRoute>
              <CategoriesAdmin />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/admins"
          element={
            <AdminRoute>
              <AdminsAdmin />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/profil"
          element={
            <AdminRoute>
              <ProfilAdmin />
            </AdminRoute>
          }
        />

      </Routes>


      {/* =====================================================
          PANIER FLOTTANT
      ===================================================== */}

      <PanierFlottant />

    </BrowserRouter>
  );
}


export default App;