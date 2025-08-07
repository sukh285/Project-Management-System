import app from "./app.js";
import dotenv from "dotenv";
import connectDB from "./db/index.js";
import express from "express";

dotenv.config({
  path: "./.env",
});
const PORT = process.env.PORT || 8000;

//Added json parsing ability to backend
app.use(express.json());

//This is future functionalities section to be implemented later

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((error) => {
    console.error("Db Connection Failed", error);
    process.exit(1);
  });
