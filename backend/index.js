import express from "express";
import rootRouter from "./routes/index.js";
import cors from "cors";
import dotenv from "dotenv"
import connectDB from "../backend/db/db.js"


const app = express();
dotenv.config({
  path:"./env"
})

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/api/v1", rootRouter);
connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
