require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Base de datos conectada"))
.catch(err => console.log(err));

app.use("/api", require("./routes/auth"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor corriendo"));