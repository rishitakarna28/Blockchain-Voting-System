import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import electionRoutes from "./routes/electionRoutes.js";


dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());
app.use("/api/elections", electionRoutes);

app.get("/", (req, res) => {

    res.json({

        message: "Blockchain Voting Backend Running"

    });

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Server Running on Port ${PORT}`);

});