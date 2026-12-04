import { RetornoLoginInterface } from "../interfaces/RetornoLogin";
import { IUsuario } from "../model/iUsuario";
import { ProdutosInterface } from "../interfaces/ProdutosInterface";
import { IProduto } from "../model/IProduto";
import { BancoDados } from "./BancoDados";

export class ProdutoRepository extends BancoDados<IUsuario> {
  constructor(tabela: string) {
    super(tabela);
  }

  async validarNomeUsuario(username: string): Promise<boolean | null> {
    return await this.executarSqlUnico(
      `select 1 from ${this.tabela} where upper(tx_username) = upper($1) returning *;`,
      [username],
    );
  }

  async buscarTodos(): Promise<IUsuario[]> {
    return await this.executarSql<IUsuario>(`SELECT * FROM ${this.tabela};`);
  }

  async salvar(dados: Omit<IUsuario, "id_usuario">): Promise<IUsuario> {
    const a = await this.executarSqlUnico<IUsuario>(
      `Insert into ${this.tabela} (tx_nome, tx_email, tx_senha, tx_username, nr_telefone, cd_tipouser) 
            values ($1, $2, $3, $4, $5, $6) returning * ;`,
      [
        dados.tx_nome,
        dados.tx_email,
        dados.tx_senha,
        dados.tx_username,
        dados.nr_telefone,
        1,
      ],
    );
    if (!a) throw new Error("Não existe");
    return a;
  }

  async buscarPorId(id: number): Promise<IUsuario | null> {
    return await this.executarSqlUnico<IUsuario>(
      `SELECT * FROM ${this.tabela} WHERE id_usuario = $1;`,
      [id],
    );
  }

  async cadastrarProduto(
    dados: Omit<ProdutosInterface, "id_produto">,
  ): Promise<IProduto> {
    const a = await this.executarSqlUnico<IProduto>(
      `INSERT INTO ${this.tabela}
                    (cd_animal, cd_categoria, tx_nome, tx_descricao, vl_valor, nr_estoque)
                VALUES($1, $2, $3, $4, $5,$6) returning *;
            ;`,
      [
        dados.codigoAnimal,
        dados.codigoCategoria,
        dados.nome,
        dados.descricao,
        dados.valor,
        dados.estoque,
      ],
    );
    if (!a) throw new Error("Não existe");
    return a;
  }

  async atualizar(
    id: number,
    dados: Partial<Omit<IUsuario, "id_usuario">>,
  ): Promise<IUsuario | null> {
    const a = await this.executarSqlUnico<IUsuario>(
      ` UPDATE ${this.tabela} SET tx_nome = '$2' WHERE id_usuario = $1;`,
      [id, dados.tx_nome],
    );
    return a;
  }

  async deletar(id: number): Promise<boolean> {
    const a = await this.executarSql<IUsuario>(
      `delete from ${this.tabela} where id_produto = $1 returning *;`,
      [id],
    );
    return a.length > 0;
  }
}
