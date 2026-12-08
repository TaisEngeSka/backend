import { RetornoLoginInterface } from "../interfaces/RetornoLogin";
import { IUsuario } from "../model/iUsuario";
import { BancoDados } from "./BancoDados";
import { bancoDados } from "../database/pool";
import { TipoContaInterface } from "../model/ITipoConta";

export class UsuarioRepository extends BancoDados<IUsuario> {
    constructor(tabela: string) {
        super(tabela);
    }

    async validarNomeUsuario(username: string): Promise<boolean | null> {
        return await this.executarSqlUnico(
            `select 1 from ${this.tabela} where upper(tx_username) = upper($1) returning *;`,
            [username]
        );
    }

    async buscarTodos(): Promise<IUsuario[]> {
        return await this.executarSql<IUsuario>(
            `SELECT * FROM ${this.tabela};`,
            []
        );
    }
    async listarTipos(): Promise<TipoContaInterface[]> {
        return await this.executarSql<TipoContaInterface>(
            `select id_tipouser as id, tx_descricao as nome from tb_tipouser;`
        );
    }

    async buscarPorId(id: number): Promise<IUsuario | null> {
        return await this.executarSqlUnico<IUsuario>(
            `SELECT * FROM ${this.tabela} WHERE id_${this.tabela} = $1;`,
            [id]
        );
    }

    async salvar(dados: Omit<IUsuario, "id_usuario">): Promise<IUsuario | null>  {
        const a = await this.executarSqlUnico<IUsuario>(
            `insert into ${this.tabela}
                (cd_tipouser, tx_nome,tx_username, 
                tx_senha, tx_email, nr_telefone) 
            values ($1, $2, $3, $4, $5, $6) returning * ;`,
            [dados.cd_tipouser, dados.tx_nome, dados.tx_username,
            dados.tx_senha, dados.tx_email, dados.nr_telefone]
        )

        return a;
    }

    async atualizar(
        id: number,
        dados: Partial<Omit<IUsuario, "id_usuario">>,
    ): Promise<IUsuario | null> {

        const buscar = await this.executarSqlUnico<IUsuario>(
            `SELECT ID_USUARIO FROM ${this.tabela} WHERE id_usuario = $1;`,
            [id]
        );

        const a = await this.executarSqlUnico<IUsuario>(
            `UPDATE ${this.tabela} SET tx_nome = '$2' WHERE id_usuario = $1;`,
            [id, dados.tx_nome, buscar?.id_usuario]
        );
        return a;
    }

    async deletar(id: number): Promise<boolean> {
        const a = await this.executarSql<IUsuario>(
            `delete from ${this.tabela} where id_usuario = $1`,
            [id]
        );
        return a.length > 0;
    }

    async buscarUsuarioNoBD(
        username: string,
        senha: string
    ): Promise<RetornoLoginInterface | null> {
        const { rows } = await bancoDados.query(
            `select exists(
                SELECT 1 FROM ${this.tabela} 
                WHERE tx_username = $1 AND tx_senha = $2
            );`,
            [username, senha]
        );

        if (rows[0].exists === true) {
            return rows[0];
        } else {
            return null;
        }
    }

    async vericarSeJaExiste(
        username: string): Promise<boolean> {

        const { rows } = await bancoDados.query(`
            SELECT exists(
                 select 1 
                 FROM tb_usuario
                 WHERE 
                    tx_username = $1
                );`,
            [username]);

        return rows[0].exists === true;
    }


}


