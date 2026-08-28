const User = require("../models/User");
const bcrypt = require("bcrypt");
// INSCRIPTION CLIENT
const registerUser = async (req, res) => {
  try {
    const {
      nom,
      prenom,
      email,
      telephone,
      password
    } = req.body;
    // Vérifier si l'email existe
    const userExiste = await User.findOne({ email });
    if (userExiste) {
      return res.status(400).json({
        message: "Cet email existe déjà."
      });
    }
    // Crypter le mot de passe
    const passwordCrypte = await bcrypt.hash(password, 10);
    // Créer un CLIENT
    const user = new User({
      nom,
      prenom,
      email,
      telephone,
      password: passwordCrypte,
      role: "client"
    });
    await user.save();
    res.status(201).json({
      message: "Compte créé avec succès !",
      user: {
        _id: user._id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        telephone: user.telephone,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Erreur inscription :", error);
    res.status(500).json({
      message: error.message
    });
  }
};
// CONNEXION
const loginUser = async (req, res) => {
  try {
    const {
      email,
      password
    } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "Email incorrect"
      });
    }
    const passwordCorrect =
      await bcrypt.compare(
        password,
        user.password
      );
    if (!passwordCorrect) {
      return res.status(400).json({
        message: "Mot de passe incorrect"
      });
    }
    res.json({
      message: "Connexion réussie",

      user: {
        _id: user._id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        telephone: user.telephone,
        adresse: user.adresse,
        avatar: user.avatar,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Erreur connexion :", error);

    res.status(500).json({
      message: error.message
    });
  }
};
// CRÉER UN ADMINISTRATEUR
const createAdmin = async (req, res) => {
  try {

    const {
      nom,
      prenom,
      email,
      password
    } = req.body;

    // Vérifier email
    const userExiste =
      await User.findOne({ email });

    if (userExiste) {
      return res.status(400).json({
        message: "Cet email existe déjà."
      });
    }

    // Crypter le mot de passe
    const passwordCrypte =
      await bcrypt.hash(password, 10);
    // Créer ADMIN
    const admin = new User({
      nom,
      prenom,
      email,
      password: passwordCrypte,
      role: "admin"
    });

    await admin.save();

    res.status(201).json({

      success: true,

      message:
        "Administrateur créé avec succès.",

      user: {
        _id: admin._id,
        nom: admin.nom,
        prenom: admin.prenom,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    console.error(
      "Erreur création admin :",
      error
    );
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
// AFFICHER LE PROFIL
const getProfile = async (req, res) => {
  try {
    const user =
      await User.findById(
        req.params.id
      ).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "Utilisateur introuvable"
      });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// MODIFIER LE PROFIL
const updateProfile = async (req, res) => {
  try {
    const user =
      await User.findByIdAndUpdate(
        req.params.id,
        {
          nom: req.body.nom,
          prenom: req.body.prenom,
          telephone: req.body.telephone,
          adresse: req.body.adresse,
          avatar: req.body.avatar
        },
        {
          new: true
        }
      ).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "Client introuvable"
      });
    }
    res.json({
      message: "Profil modifié avec succès",
      user
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};
// AFFICHER TOUS LES UTILISATEURS
const getUsers = async (req, res) => {
  try {
    const users =
      await User.find()
        .select("-password")
        .sort({
          dateCreation: -1
        });
    res.status(200).json(users);
  } catch (error) {
    console.error(
      "Erreur récupération utilisateurs :",
      error
    );
    res.status(500).json({
      success: false,
      message:
        "Impossible de récupérer les utilisateurs."
    });
  }
};
// SUPPRIMER UN UTILISATEUR
const supprimerUser = async (req, res) => {
  try {
    const user =
      await User.findByIdAndDelete(
        req.params.id
      );
    if (!user) {
      return res.status(404).json({
        message: "Utilisateur introuvable"
      });
    }
    res.status(200).json({
      success: true,
      message:
        "Utilisateur supprimé avec succès"
    });
  } catch (error) {
    console.error(
      "Erreur suppression utilisateur :",
      error
    );
    res.status(500).json({
      success: false,
      message:
        "Impossible de supprimer l'utilisateur."
    });
  }
};
const supprimerAdmin = async (req, res) => {
  try {

    const { id } = req.params;

    const admin = await User.findById(id);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Administrateur introuvable"
      });
    }

    if (admin.role !== "admin") {
      return res.status(400).json({
        success: false,
        message: "Cet utilisateur n'est pas un administrateur"
      });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Administrateur supprimé avec succès"
    });

  } catch (error) {

    console.error("Erreur suppression admin :", error);

    res.status(500).json({
      success: false,
      message: "Erreur serveur lors de la suppression"
    });
  }
};
// EXPORT
module.exports = {
  registerUser,
  loginUser,
  createAdmin,
  getProfile,
  updateProfile,
  getUsers,
  supprimerUser,
  supprimerAdmin
};