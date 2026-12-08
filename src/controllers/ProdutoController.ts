import { Request, Response } from "express";
import { respostaServidor } from "../util/RespostaServidor";
import { ProdutoService } from "../services/ProdutoService";
import { IProduto } from "../model/IProduto";

const service = new ProdutoService();

export class ProdutoController {
  async buscarProdutosPesquisa(req: Request, res: Response) {
    const { pesquisa } = req.query;

    if (pesquisa == null || pesquisa == "") {
      const a = await service.buscarProdutos()
      return res.status(200).json(a);
    }
    return res.status(200).json(await service.buscarProdutosPesquisa(pesquisa as string));
  }

  async cadastrarProduto(req: Request, res: Response) {
    const { descricao, valor, nome, codigoAnimal, codigoCategoria, estoque } = req.body;

    if (!descricao || !valor) {
      return respostaServidor(
        res,
        "Descrição e valor são obrigatórios",
        400
      );
    }

    if (valor <= 0) {
      return respostaServidor(res, "O valor deve ser maior que zero", 400);
    }

    const dados: IProduto = {
      id_produto: 0,
      cd_animal: codigoAnimal,
      cd_categoria: codigoCategoria,
      tx_nome: nome,
      tx_dscricao: String(descricao),
      vl_valor: Number(valor),
      nr_estoque: estoque
    };

    return respostaServidor(res, service.cadastrarProduto(dados), 200)
  }

  async buscarAnimal(req: Request, res: Response) {
    try {
      const animais = await service.buscarAnimais();
      return res.status(200).json(animais);
    } catch (error) {
      console.error("Erro ao buscar animais:", error);
      return res.status(500).json({ mensagem: "Erro ao buscar animais." });
    }
  }

  async buscarCategorias(req: Request, res: Response) {
    try {
      const categorias = await service.buscarCategorias();
      return res.status(200).json(categorias);
    } catch (error) {
      console.error("Erro ao buscar categorias:", error);
      return res.status(500).json({ mensagem: "Erro ao buscar categorias." });
    }
  }
}
