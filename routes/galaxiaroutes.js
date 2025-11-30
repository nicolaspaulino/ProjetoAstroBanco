import galaxiaController from "../controller/GalaxiaController.js";
import express from 'express';

const router = express.Router();

router.get("/form", galaxiaController.PaginaGalaxia);
router.post("/add", galaxiaController.addnewGalaxia);
router.get("/", galaxiaController.listallGalaxias);
router.get("/excluir/:id",galaxiaController.excluirGalaxia);

router.get("/editar/:id", galaxiaController.paginaEditar);
router.post("/editar/:id", galaxiaController.salvarEdicao);
export default router;