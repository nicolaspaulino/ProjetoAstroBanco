import luaController from "../controller/LuaController.js";
import express from 'express';

const router = express.Router();

router.get("/form",luaController.Paginalua);
router.post("/add",luaController.addnewmoon);

router.get("/",luaController.listallmoons);

router.get("/excluir/:id",luaController.excluirLua);

router.get("/editar/:id", luaController.paginaEditar);
router.post("/editar/:id", luaController.salvarEdicao);

export default router;