
const express = require("express")
const router = express.Router()

const carro = require("../controllers/carroController")
const pessoa = require("../controllers/pessoaController")
const assoc = require("../controllers/associacaoController")

router.post("/carros", carro.createCarro)
router.get("/carros", carro.getAllCarros)
router.get("/carros/:id", carro.getCarroById)
router.put("/carros/:id", carro.updateCarro)
router.delete("/carros/:id", carro.deleteCarro)

router.post("/pessoas", pessoa.createPessoa)
router.get("/pessoas", pessoa.getAllPessoas)
router.get("/pessoas/:id", pessoa.getPessoaById)
router.put("/pessoas/:id", pessoa.updatePessoa)
router.delete("/pessoas/:id", pessoa.deletePessoa)

router.post("/associacoes", assoc.associar)
router.get("/associacoes", assoc.listarAssociacoes)
router.delete("/associacoes/:id", assoc.removerAssociacao)

module.exports = router
