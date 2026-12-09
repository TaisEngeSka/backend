import { Router } from "express";
import { ProdutoController } from "../controllers/ProdutoController";

const router = Router();
const controller = new ProdutoController();

router.get("/buscarProduto", controller.buscarProdutosPesquisa);
router.post("/CadastroProdutos", controller.cadastrarProduto);
router.get("/listarAnimais", controller.buscarAnimal);
router.get("/listarCategorias", controller.buscarCategorias);
router.delete("/excluirProduto/:id_produto", controller.excluirProduto);
router.put("/editarProduto/:id_produto", controller.editarProduto);
router.get("/buscarProdutosId", controller.buscarProdutosId);

export default router;