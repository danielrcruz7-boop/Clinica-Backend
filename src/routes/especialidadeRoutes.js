const express = require ("express");

const route = express.Router();

const {criar, listar}= require("../controllers/especialidadeController");

route.get("/especialidade", listar)
route.post("/especialidade", criar)


module.exports = route;