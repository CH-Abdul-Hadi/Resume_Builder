import "dotenv/config";
import { app } from "./src/app.js";
import express from "express";

export const app = express();

app.get("/", (req, res) => {
  res.send("hello world");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`this app is running on port http://localhost:${port}`);
});
