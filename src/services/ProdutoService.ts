import { ResProdutoInterface } from "../interfaces/cadastroProdutoBack";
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
      return [{ mensagem: "Nenhum produto encontrado com o nome informado" } as IProduto];
    }
    return produto;
  }

  async cadastrarProduto(dados: IProduto): Promise<ResProdutoInterface> {
    const produto = await repository.salvar(dados);

    let retorno: ResProdutoInterface = {
      sucesso: false,
      mensagem: "Produto não cadastrado"
    }

    if (produto != null && produto != undefined) {
      retorno.sucesso = true;
      retorno.mensagem = "";
    }

    return retorno;
  }

  async buscarAnimais() {
    return await repository.buscarAnimais();
  }
  async buscarCategorias() {
    return await repository.buscarCategorias();
  }

  async excluir(id: number) {
    return await repository.deletar(id);
  }

  async buscarProdutosId(id: number): Promise<IProduto[]> {
    const produto = await repository.buscarPorId(id);
    return produto ? [produto] : [];
  }

  async editarProduto(
    id: number,
    dados: Partial<Omit<IProduto, "id_produto">>
  ): Promise<IProduto | null> {
    return repository.atualizar(id, dados);
  }
}
