import { Router } from "express";
import { ProdutoController } from "../controllers/ProdutoController";

const router = Router();
const controller = new ProdutoController();

router.get("/buscarProduto", controller.buscarProdutosPesquisa);
router.post("/cadastrarProduto", controller.cadastrarProduto);
router.get("/listarAnimais", controller.buscarAnimal);
router.get("/listarCategorias", controller.buscarCategorias);

export default router;