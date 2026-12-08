import { ProdutosInterface } from "../interfaces/ProdutosInterface";
import { IProduto } from "../model/IProduto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

const repository = new ProdutoRepository("produto");


export class ProdutoService {
  async buscarProdutos(): Promise<IProduto[]> {
    const a = await repository.buscarTodos();

    return a;

  }

  //retorna o produto da pesquisa, se nao existir retorna vazio
  async buscarProdutosPesquisa(pesquisa: string): Promise<IProduto[]> {
    const produto = await repository.buscarPorNome(pesquisa);
    if (!produto) {
      return [];
    }

    return produto;
  }

  cadastrarProduto(dados: IProduto): Promise<IProduto> {
    return repository.salvar(dados);
  }
}
