const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  createAdmin,
  getProfile,
  updateProfile,
  getUsers,
  supprimerUser
} = require("../controllers/userController");


// ==========================================
// CLIENT
// ==========================================

// Inscription client
router.post("/register", registerUser);

// Connexion client/admin
router.post("/login", loginUser);


// ==========================================
// ADMIN
// ==========================================

// Récupérer tous les utilisateurs
router.get("/", getUsers);

// Créer un administrateur
router.post("/admin", createAdmin);


// ==========================================
// UTILISATEUR
// ==========================================

// Profil
router.get("/:id", getProfile);

// Modifier profil
router.put("/:id", updateProfile);

// Supprimer
router.delete("/:id", supprimerUser);


module.exports = router;