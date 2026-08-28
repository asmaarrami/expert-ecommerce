const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
// Remplace par ton URL MongoDB
const MONGO_URI = "mongodb://127.0.0.1:27017/expert-ecommerce";
const User = require("./models/User");
async function createAdmin() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connecté");
    const email = "admin@expert.tn";
    const adminExiste = await User.findOne({ email });
    if (adminExiste) {
      console.log("Cet administrateur existe déjà.");
      process.exit();
    }
    const passwordHash = await bcrypt.hash(
      "Admin1234",
      10
    );
    const admin = new User({
      nom: "Admin",
      prenom: "Expert",
      email: email,
      telephone: "22123456",
      password: passwordHash,
      role: "admin"
    });
    await admin.save();
    console.log("Administrateur créé avec succès !");
    console.log("Email : admin@expert.tn");
    console.log("Mot de passe : Admin1234");
    process.exit();
  } catch (error) {
    console.error(
      "Erreur création admin :",
      error
    );
    process.exit(1);
  }
}
createAdmin();