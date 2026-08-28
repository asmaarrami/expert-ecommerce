const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// ==========================================
// CONNEXION
// POST /api/auth/login
// ==========================================

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifier que les champs existent
    if (!email || !password) {
      return res.status(400).json({
        message: "Email et mot de passe obligatoires"
      });
    }

    // Chercher l'utilisateur dans MongoDB
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect"
      });
    }

    // Comparer le mot de passe avec le hash MongoDB
    const passwordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordCorrect) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect"
      });
    }

    // Connexion réussie
    res.status(200).json({
      message: "Connexion réussie",

      user: {
        id: user._id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        telephone: user.telephone,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Erreur connexion :", error);

    res.status(500).json({
      message: "Erreur serveur"
    });
  }
});

module.exports = router;