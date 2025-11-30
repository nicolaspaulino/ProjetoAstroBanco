import sistPlanetarioController from "../controller/SistController.js";
import express from 'express';

const router = express.Router();

router.get("/form",sistPlanetarioController.PaginaSistPlanetario);
router.post("/add",sistPlanetarioController.addnewSistPlanetario);

router.get("/",sistPlanetarioController.listallSistPlanetarios);

router.get("/excluir/:id",sistPlanetarioController.excluirSistema);

router.get("/editar/:id", sistPlanetarioController.paginaEditar);
router.post("/editar/:id", sistPlanetarioController.salvarEdicao);

export default router;