const express = require("express");

const router = express.Router();

const {
  creerCommande,
  getMesCommandes,
  getToutesLesCommandes,
  getCommandeById,
  modifierStatut,
  supprimerCommande,
} = require("../controllers/orderController");

// ======================================
// CLIENT
// ======================================

// Créer une commande
router.post("/", creerCommande);

// Afficher les commandes d'un client
router.get("/client/:id", getMesCommandes);

// ======================================
// ADMIN
// ======================================

// Afficher toutes les commandes
router.get("/", getToutesLesCommandes);

// Afficher une commande par son ID
router.get("/:id", getCommandeById);

// Modifier le statut
router.put("/:id", modifierStatut);

// Supprimer une commande
router.delete("/:id", supprimerCommande);

module.exports = router;
