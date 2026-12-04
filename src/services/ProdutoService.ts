import { ProdutosInterface } from "../interfaces/ProdutosInterface";
import { IProduto } from "../model/IProduto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

// repository e o classe q chama o banco de dados
const repository = new ProdutoRepository("produto");


// Service e a classe q faz logica de programacao e regra de empresa
export class ProdutoService {
  async buscarProdutos(): Promise<ProdutosInterface[]> {
    return await repository.buscarTodos();
  }

  async buscarProdutosPesquisa(pesquisa: string): Promise<ProdutosInterface[]> {
    let encontreiProduto: ProdutosInterface | null = null;
    for (let i of await repository.buscarTodos()) {
      if (i.descricao === pesquisa) {
        encontreiProduto = i;
      }
    }

    if (!encontreiProduto) {
      return [];
    }

    return [encontreiProduto];
  }

  cadastrarProduto(produto: ProdutosInterface): Promise<IProduto> {
    return repository.cadastrarProduto(produto);
  }
}
