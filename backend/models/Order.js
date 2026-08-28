const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    // ==========================================
    // CLIENT
    // ==========================================

    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },


    // ==========================================
    // NUMERO DE COMMANDE
    // ==========================================

    numeroCommande: {
      type: String,
      unique: true,
      required: true,
    },


    // ==========================================
    // INFORMATIONS DE LIVRAISON
    // ==========================================

    informationsLivraison: {
      nom: {
        type: String,
        required: true,
      },

      email: {
        type: String,
        required: true,
      },

      telephone: {
        type: String,
        required: true,
      },

      adresse: {
        type: String,
        required: true,
      },

      ville: {
        type: String,
        required: true,
      },

      paiement: {
        type: String,
        required: true,
      },
    },


    // ==========================================
    // PRODUITS COMMANDES
    // ==========================================

    produits: [
      {
        produitId: {
          type: String,
        },

        nom: {
          type: String,
        },

        image: {
          type: String,
        },

        prix: {
          type: Number,
        },

        quantite: {
          type: Number,
        },
      },
    ],


    // ==========================================
    // TOTAL
    // ==========================================

    total: {
      type: Number,
      required: true,
    },


    // ==========================================
    // STATUT
    // ==========================================

    statut: {
      type: String,

      enum: [
        "En attente",
        "En préparation",
        "Expédiée",
        "Livrée",
        "Annulée",
      ],

      default: "En attente",
    },


    // ==========================================
    // DATE
    // ==========================================

    dateCommande: {
      type: Date,
      default: Date.now,
    },
  },

  {
    // Créé automatiquement :
    // createdAt
    // updatedAt
    timestamps: true,
  }
);


module.exports = mongoose.model("Order", orderSchema);