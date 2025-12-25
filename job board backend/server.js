import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";
import jobRoutes from "./routes/jobRoutes.js";


dotenv.config();
connectDB();


const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/jobs", jobRoutes);


app.listen(5000, () => console.log("Server running on port 5000"));