require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connecté"))
  .catch((err) => console.log("Erreur MongoDB :", err));

// Routes API
const userRoutes = require("./routes/users");
app.use("/api/users", userRoutes);

// Servir le frontend React (production)
app.use(express.static(path.join(__dirname, "../frontend/build")));
app.get("*splat", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/build/index.html"));
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});