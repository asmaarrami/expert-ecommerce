const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const app = express();
//MIDDLEWARES
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
//ROUTES
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
/* ==========================================
   PAGE TEST
========================================== */

app.get("/", (req, res) => {
  res.send("API Expert Ecommerce fonctionne ✅");
});

/* ==========================================
   CONNEXION MONGODB
========================================== */

mongoose
  .connect("mongodb://127.0.0.1:27017/expert-ecommerce")

  .then(() => {
    console.log("MongoDB connecté ✅");
  })

  .catch((error) => {
    console.log(error);
  });

/* ==========================================
   LANCEMENT SERVEUR
========================================== */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
