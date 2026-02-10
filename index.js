import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import jewelryRoutes from "./src/routes/jewelry.route.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// Si en tu router las rutas son /joyas y /joyas/filtros, déjalo así:
app.use("/", jewelryRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`server on port: ${port} ON ✅`);
});
