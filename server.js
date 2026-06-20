require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const authRoutes = require("./routers/authRouters");

const app = express();

app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log("MongoDB Error:", err.message);
  });

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("JWT Auth API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});