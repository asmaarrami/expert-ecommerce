const Order = require("../models/Order");
exports.creerCommande = async (req, res) => {
  try {
    const numero = "CMD-" + Date.now();
    const nouvelleCommande = new Order({
      clientId: req.body.clientId,
      numeroCommande: numero,
      informationsLivraison: req.body.informationsLivraison,          
      produits: req.body.produits,
      total: req.body.total,
      statut: "En attente",
    });
    // Enregistrer dans MongoDB
    await nouvelleCommande.save();
    res.status(201).json({
      success: true,
      message: "Commande enregistrée avec succès.",
      commande: nouvelleCommande,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Afficher les commandes d'un client 
exports.getMesCommandes = async (req, res) => {
  try {
    const commandes = await Order.find({
      clientId: req.params.id,
    }).sort({
      dateCommande: -1,
    });
    res.status(200).json(commandes);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Afficher toutes les commandes (Admin)
exports.getToutesLesCommandes = async (req, res) => {
  try {
    const commandes = await Order.find()
      .populate("clientId", "nom email")
      .sort({
        dateCommande: -1,
      });
    res.status(200).json(commandes);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Modifier le statut d'une commande
exports.modifierStatut = async (req, res) => {
  try {
    const commande = await Order.findByIdAndUpdate(
      req.params.id,
      {
        statut: req.body.statut,
      },
      {
        new: true,
      }
    );
    if (!commande) {
      return res.status(404).json({
        message: "Commande introuvable",
      });
    }
    res.json({
      success: true,
      message: "Statut modifié",
      commande,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Supprimer une commande
exports.supprimerCommande = async (req, res) => {
  try {
    const commande = await Order.findByIdAndDelete(req.params.id);

    if (!commande) {
      return res.status(404).json({
        message: "Commande introuvable",
      });
    }
    res.json({
      success: true,
      message: "Commande supprimée",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// detail d'une commande
exports.getCommandeById = async (req, res) => {
  try {
    const commande = await Order.findById(req.params.id).populate(
      "clientId",
      "nom prenom email telephone"
    );
    if (!commande) {
      return res.status(404).json({
        message: "Commande introuvable",
      });
    }
    res.status(200).json(commande);
  } catch (error) {
    console.error("Erreur récupération commande :", error);
    res.status(500).json({
      message: error.message,
    });
  }
};
