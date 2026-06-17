require('dotenv').config();
const express = require("express");
const cors = require("cors");

const usuarioRoutes = require("./src/routes/usuarioRoute.js")
const consultaRoutes = require("./src/routes/consultaRoutes.js")
const especialidadeRoutes = require("./src/routes/especialidadeRoutes.js")
const pacienteRoutes = require("./src/routes/pacienteRoutes.js")
const medicoRoutes = require("./src/routes/medicoRoutes.js")

const app = express();
app.use(express.json());
app.use(cors());

app.use("/usuario", usuarioRoutes);
app.use("/consulta", consultaRoutes);
app.use("/especialidade", especialidadeRoutes);
app.use("/paciente", pacienteRoutes);
app.use("/medico", medicoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>{
    console.log(`http://localhost:${PORT}`);
});