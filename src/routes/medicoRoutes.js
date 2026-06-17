const express = require ("express");

const route = express.Router();

const {criar, listar, buscarPorId, atualizar, deletar}= require("../controllers/medicoController");

route.get("/medico", listar)
route.get("/medico/:id", buscarPorId)
route.post("/medico", criar)
route.put("/medico/:id", atualizar)
route.delete("/medico/:id", deletar)

module.exports = route;