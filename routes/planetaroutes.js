import PlanetaController from "../controller/PlanetaController.js";
import express from 'express';

const router = express.Router();

router.get("/form",PlanetaController.Paginaplaneta);
router.post("/add",PlanetaController.addnewplanet);

router.get("/",PlanetaController.listallplanets);

router.get("/excluir/:id",PlanetaController.excluirPlaneta);

router.get("/editar/:id", PlanetaController.paginaEditar);
router.post("/editar/:id", PlanetaController.salvarEdicao);

export default router;