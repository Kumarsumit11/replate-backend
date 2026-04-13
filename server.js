const express = require("express");
const cors = require("cors");
require("./db");
const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/auth");
const foodRoutes = require("./routes/food");
const requestRoutes = require("./routes/request");

app.get("/", (req, res) => {
  res.send("Replate Backend Running 🚀");
});

app.use("/api/auth", authRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/request", requestRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});