import { Router } from "express";
import { UsuarioController } from "../controllers/UsuarioController";
import { UsuarioService } from "../services/UsuarioService";

const router = Router();
const controller = new UsuarioController();

router.post("/salvar", controller.salvar);
router.post("/efetuarLogin", controller.login);

export default router;