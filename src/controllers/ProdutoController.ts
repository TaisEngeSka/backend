import { Request, Response } from "express";
import { respostaServidor } from "../util/RespostaServidor";
import { ProdutoService } from "../services/ProdutoService";
import { IProduto } from "../model/IProduto";
import { TipoClienteEnum } from "../enum/TipoClienteEnum";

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

  // if (!codigoUsuario && usuario.tipo !== TipoClienteEnum.ADMINISTRADOR) {    }

  async cadastrarProduto(req: Request, res: Response) {
    const { cd_animal, cd_categoria, tx_nome, tx_dscricao, vl_valor, nr_estoque } = req.body;

    if (!tx_dscricao || !vl_valor || !tx_nome || !cd_animal || !cd_categoria || !nr_estoque) {
      return res.status(400).json({ mensagem: "Todos os campos são obrigatórios" });
    }
    if (vl_valor <= 0) {
      return res.status(400).json({ mensagem: "O valor deve ser maior que zero" });
    }

    const dados: IProduto = {
      cd_animal: cd_animal,
      cd_categoria: cd_categoria,
      tx_nome: tx_nome,
      tx_dscricao: tx_dscricao,
      vl_valor: vl_valor,
      nr_estoque: nr_estoque
    };

    return res.status(200).json(await service.cadastrarProduto(dados));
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

  async excluirProduto(req: Request, res: Response) {
    const { id_produto } = req.params;

    if (!id_produto) {
      return res.status(400).json({ mensagem: "id não enviado." });
    }
    return res.status(200).json(await service.excluir(Number(id_produto)));

  }

  async buscarProdutosId(req: Request, res: Response) {
    const id = Number(req.query.id_produto);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ mensagem: "Envie um ID de produto válido." });
    }

    return res.status(200).json(await service.buscarProdutosId(id));
  }


  async editarProduto(req: Request, res: Response) {
    const id = Number(req.params.id_produto);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ sucesso: false, mensagem: "ID inválido." });
    }

    try {
      const produto = await service.editarProduto(id, req.body);

      if (!produto) {
        return res.status(404).json({ sucesso: false, mensagem: "Produto não encontrado." });
      }

      return res.status(200).json({ sucesso: true, produto });
    } catch (erro) {
      console.error("Erro ao editar produto:", erro);
      return res.status(500).json({ sucesso: false, mensagem: "Erro ao atualizar produto." });
    }
  }
}
