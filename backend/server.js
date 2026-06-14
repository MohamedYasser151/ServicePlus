const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let workers = [];

app.get("/api/workers", (req, res) => {
  res.json(workers);
});

app.post("/api/workers", (req, res) => {
  const worker = {
    id: Date.now(),
    ...req.body,
  };

  workers.push(worker);

  res.status(201).json(worker);
});

app.listen(5000, () => {
  console.log("Server Running");
});