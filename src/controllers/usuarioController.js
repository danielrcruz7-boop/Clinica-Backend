const prisma = require("../models/usuarioModel.js");
const { param } = require("../routes/usuarioRoute.js");

const listar = async (req, res) =>{

    const lista = await prisma.usuario.findMany();

    res.status(200).json(lista).end();
}

const criar = async (req, res)=>{
    const {nome, email, perfil, senha} = req.body;

    const item = await prisma.usuario.create({
        data:{
            nome,
            perfil,
            senha,
            email
        }
    });

    res.json(item).status(201).end();
}