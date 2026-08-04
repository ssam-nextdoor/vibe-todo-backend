const express = require("express");
const cors = require("cors");
const todoRoutes = require("./routers/todoRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Mongo Todo List API" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/todos", todoRoutes);

module.exports = app;
