import { Router } from "express";
import { UsuarioController } from "../controllers/UsuarioController";

const router = Router();
const controller = new UsuarioController();

router.post("/cadastrar", controller.cadastrar);
router.post("/efetuarLogin", controller.login);
router.get("/listar", controller.tipoContaListar);

export default router;