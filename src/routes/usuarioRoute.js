const express = require ("express");

const route = express.Router();

const {criar, listar}= require("../controllers/usuarioController.js");

route.get("/usuario", listar)
route.post("/usuario", criar)

module.exports = route;