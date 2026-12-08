import { Request, Response } from "express";
import { respostaServidor } from "../util/RespostaServidor";
import { ProdutoService } from "../services/ProdutoService";
import { IProduto } from "../model/IProduto";

const service = new ProdutoService();

export class ProdutoController {
  async buscarProdutos(req: Request, res: Response) {
    return respostaServidor(res, service.buscarProdutos(), 200);
  }

  async buscarProdutosPesquisa(req: Request, res: Response) {
    const { pesquisa } = req.query;

    if (pesquisa == null || pesquisa == "") {
      const a =  await service.buscarProdutos()

      console.log(a);
      return  res.status(200).json(a);
    }

    return await res.status(200).json(
      service.buscarProdutosPesquisa(pesquisa as string),
    );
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
}
