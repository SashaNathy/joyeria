require("dotenv").config();
const cors = require("cors");
const express = require("express");
const jewelryRoutes = require("./src/routes/jewelry.route");

const app = express();

app.use(express.json());
app.use(cors());
app.use("/", jewelryRoutes);

const port = 3000;

app.listen(port, () => {
  console.log(`server on port: ${port} ON`);
});
