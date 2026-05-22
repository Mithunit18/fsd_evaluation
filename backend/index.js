import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./config/db.js"
import ItemRoute from "./routes/itemRoute.js"

const app = express();
app.use(cors());
app.use(express.json());
dotenv.config();

app.use("/api",ItemRoute);

const PORT = 5000;

app.listen(PORT, (req,res) => {
    console.log(`backend is running..! ${PORT}`);
})
