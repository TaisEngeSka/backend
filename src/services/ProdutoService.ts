import { ProdutosInterface } from "../interfaces/ProdutosInterface";
import { IProduto } from "../model/IProduto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

// Service e a classe q faz logica de programacao e regra de empresa

// repository e o classe q chama o banco de dados
const repository = new ProdutoRepository("produto");


export class ProdutoService {
  async buscarProdutos(): Promise<IProduto[]> {
    return await repository.buscarTodos();
  }

  //retorna o produto da pesquisa, se nao existir retorna vazio
  async buscarProdutosPesquisa(pesquisa: string): Promise<IProduto[]> {
    const produto = await repository.buscarPorNome(pesquisa);
    if (!produto) {
      return [];
    }

    return produto;
  }

  cadastrarProduto(produto: IProduto): Promise<IProduto> {
    return repository.salvar(produto);
  }
}
