const express = require ("express");

const route = express.Router();

const {criar, listar, buscarPorId, atualizar, deletar, realizar, cancelar}= require("../controllers/consultaController");

route.get("/consulta", listar)
route.get("/consulta/:id", buscarPorId)
route.post("/consulta", criar)
route.put("/consulta/:id", atualizar)
route.delete("/consulta/:id", deletar)

route.put("/consulta/:id/realizar", realizar)
route.put("/consulta/:id/cancelar", cancelar)

module.exports = route;