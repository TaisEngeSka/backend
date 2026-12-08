import { ProdutosInterface } from "../interfaces/ProdutosInterface";
import { IProduto } from "../model/IProduto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

const repository = new ProdutoRepository("produto");


export class ProdutoService {
  async buscarProdutos(): Promise<IProduto[]> {
    const a = await repository.buscarTodos();
    return a;
  }

  async buscarProdutosPesquisa(pesquisa: string): Promise<IProduto[]> {
    const produto = await repository.buscarPorNome(pesquisa);
    if (!produto) {
      return [ { mensagem: "Nenhum produto encontrado com o nome informado" } as IProduto ];
    }
    return produto;
  }

  cadastrarProduto(dados: IProduto): Promise<IProduto> {
    return repository.salvar(dados);
  }

    async buscarAnimais() {
    return await repository.buscarAnimais();
  }
  async buscarCategorias() {
    return await repository.buscarCategorias();
  }
}
