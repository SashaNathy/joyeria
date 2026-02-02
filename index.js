import dotenv from "dotenv";
dotenv.config(); 
import cors from "cors";
import express from "express";
import jewelryRoutes from "./src/routes/jewelry.route";

const app = express();

app.use(express.json());
app.use(cors());
app.use("/", jewelryRoutes);

const port = 3000;

app.listen(port, () => {
  console.log(`server on port: ${port} ON`);
});
