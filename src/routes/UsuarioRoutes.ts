import { Router } from "express";
import { UsuarioController } from "../controllers/UsuarioController";
import { UsuarioService } from "../services/UsuarioService";

const router = Router();
const controller = new UsuarioController();

router.post("/cadastrar", controller.cadastrar);
router.post("/efetuarLogin", controller.login);
router.get("/listar", controller.tipoContaListar);

export default router;