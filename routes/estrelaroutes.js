import estrelaController from "../controller/EstrelaController.js";
import express from 'express';

const router = express.Router();

router.get("/form",estrelaController.Paginaestrela);
router.post("/add",estrelaController.addnewstar);

router.get("/",estrelaController.listallestrelas);

router.get("/excluir/:id", estrelaController.excluirEstrela);

router.get("/editar/:id", estrelaController.paginaEditar);
router.post("/editar/:id", estrelaController.salvarEdicao);


export default router;