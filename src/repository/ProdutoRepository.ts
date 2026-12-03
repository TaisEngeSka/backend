import { RetornoLoginInterface } from "../interfaces/RetornoLogin";
import { IUsuario } from "../model/iUsuario";
import { BaseRepository } from "./BaseRepository";
import { bancoDados } from "../database/pool";
import { ProdutosInterface } from "../interfaces/ProdutosInterface";
import { IProduto } from "../model/IProduto";

export class ProdutoRepository extends BaseRepository<IUsuario> {
  async validarNomeUsuario(username: string): Promise<boolean | null> {
    return await this.executarSqlUnico(
      "select 1 from tb_usuario where upper(tx_username) = upper($1);",
      [username],
    );
  }

  async buscarTodos(): Promise<IUsuario[]> {
    // Busca todos os usuários
    return await this.executarSql<IUsuario>("SELECT * FROM tb_usuario;", []);
  }

  async salvar(dados: Omit<IUsuario, "id_usuario">): Promise<IUsuario> {
    // Insere o usuário e retorna o registro criado
    const a = await this.executarSqlUnico<IUsuario>(
      `Insert into tb_usuario (tx_nome, tx_email, tx_senha, tx_username, nr_telefone, cd_tipouser) 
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
    if (!a) throw new Error("Nao existe");
    return a;
  }

  async buscarPorId(id: number): Promise<IUsuario | null> {
    // Busca um usuário específico pelo ID
    return await this.executarSqlUnico<IUsuario>(
      "SELECT * FROM tb_usuario WHERE id_usuario = $1;",
      [id],
    );
  }

  //ProdutosInterface == parametros do front end
  // IProduto == interfaca que tem os campos do banco de dados ( tx_descricao, cd_categoria)
  async cadastrarProduto(
    dados: Omit<ProdutosInterface, "id_produto">,
  ): Promise<IProduto> {
    // Insere o usuário e retorna o registro criado
    const a = await this.executarSqlUnico<IProduto>(
      `INSERT INTO public.tb_produto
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
    if (!a) throw new Error("Nao existe");
    return a;
  }

  async atualizar(
    id: number,
    dados: Partial<Omit<IUsuario, "id_usuario">>,
  ): Promise<IUsuario | null> {
    // Atualiza o nome do usuário
    const a = await this.executarSqlUnico<IUsuario>(
      ` UPDATE tb_usuario SET tx_nome = '$2' WHERE id_usuario = $1;`,
      [id, dados.tx_nome],
    );
    return a;
  }

  async deletar(id: number): Promise<boolean> {
    // Remove o usuário
    const a = await this.executarSql<IUsuario>(
      `delete from tb_usuario where id_usuario = $1`,
      [id],
    );
    return a.length > 0;
  }
}
