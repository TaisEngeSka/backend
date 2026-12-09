import { animalaApropriado, categoriaInterface } from "../interfaces/cadastroProdutoBack";
import { IProduto } from "../model/IProduto";
import { BancoDados } from "./BancoDados";

export class ProdutoRepository extends BancoDados<IProduto> {
  constructor(tabela: string) {
    super(tabela);
  }

  async validarProduto(tx_nome: string): Promise<boolean | null> {
    return await this.executarSqlUnico(
      `select 1 from ${this.tabela} where upper(tx_nome) = upper($1);`,
      [tx_nome]
    );
  }

  async buscarTodos(): Promise<IProduto[]> {
    return await this.executarSql<IProduto>(
      `SELECT * FROM ${this.tabela};`,
      []
    );
  }

  async buscarPorId(id: number): Promise<IProduto | null> {
    return await this.executarSqlUnico<IProduto>(
      `SELECT * FROM ${this.tabela} WHERE id_produto = $1;`,
      [id]
    );
  }

  async buscarPorNome(tx_nome: string): Promise<IProduto[] | null> {
    return await this.executarSql<IProduto>(
      `SELECT * FROM ${this.tabela} 
       WHERE upper(tx_nome) ILIKE upper($1);`,
      [`%${tx_nome}%`]
    );
  }

  async salvar(dados: Omit<IProduto, "id_produto">): Promise<IProduto> {
    const a = await this.executarSqlUnico<IProduto>(
      `insert into ${this.tabela}
                (cd_animal, cd_categoria, tx_nome, tx_dscricao, 
                vl_valor, nr_estoque) 
            values ($1, $2, $3, $4, $5, $6) returning * ;`,
      [dados.cd_animal, dados.cd_categoria, dados.tx_nome, dados.tx_dscricao,
      dados.vl_valor, dados.nr_estoque]
    );
    if (!a) throw new Error("Nao existe");
    return a;
  }

  async atualizar(
    id: number,
    dados: Partial<Omit<IProduto, "id_produto">>
  ): Promise<IProduto | null> {
    return this.executarSqlUnico<IProduto>(
      `UPDATE ${this.tabela}
     SET cd_animal = $2,
         cd_categoria = $3,
         tx_nome = $4,
         tx_dscricao = $5,
         vl_valor = $6,
         nr_estoque = $7
     WHERE id_produto = $1
     RETURNING *;`,
      [
        id,
        dados.cd_animal,
        dados.cd_categoria,
        dados.tx_nome,
        dados.tx_dscricao,
        dados.vl_valor,
        dados.nr_estoque,
      ]
    );
  }

  async deletar(id: number): Promise<boolean> {
    const a = await this.executarSql<IProduto>(
      `delete from ${this.tabela} where id_produto = $1 returning *;`,
      [id],
    );
    return a.length > 0;
  }

  async buscarAnimais(): Promise<animalaApropriado[]> {
    return await this.executarSql<animalaApropriado>(
      `select id_animal as id, tx_descricao as descricao from tb_animal;`
    );
  }

  async buscarCategorias(): Promise<categoriaInterface[]> {
    return await this.executarSql<categoriaInterface>(
      `select id_categoriaproduto as id, tx_categoria as categoria from tb_categoriaproduto;`
    );
  }
}
