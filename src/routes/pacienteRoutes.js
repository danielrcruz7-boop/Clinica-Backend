const express = require ("express");

const route = express.Router();

const {criar, listar, buscarPorId, atualizar, deletar}= require("../controllers/pacienteController");

route.get("/pacientes", listar)
route.get("/pacientes/:id", buscarPorId)
route.post("pacientes", criar)
route.put("/paciente/:id", atualizar)
route.delete("/paciente/:id", deletar)

module.exports = route;