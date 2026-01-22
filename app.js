const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

/* Health check */
app.get("/health", (req, res) => {
  res.json({
    status: "Backend is running",
    time: new Date(),
    hostname: require("os").hostname()
  });
});

/* Sample API */
app.get("/api/cars", (req, res) => {
  res.json([
    { id: 1, name: "BMW", price: 50000 },
    { id: 2, name: "Audi", price: 55000 },
    { id: 3, name: "Tesla", price: 70000 }
  ]);
});

/* Root */
app.get("/", (req, res) => {
  res.send("Backend API is live 🚀");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
