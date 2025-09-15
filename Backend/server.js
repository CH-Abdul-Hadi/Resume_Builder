import "dotenv/config";
import express from "express";
// import { app } from "./src/app.js";
import { connectDb } from "./config/db.js";

const app = express(); 

connectDb();

app.get("/", (req, res) => {
  res.send("hello world");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`this app is running on port http://localhost:${port}`);
});
