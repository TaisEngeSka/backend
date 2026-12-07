import { bancoDados } from "../database/pool";

export interface IRepository<T> {
  buscarTodos(): Promise<T[]>;
  buscarPorId(id: number): Promise<T | null>;
  salvar(dados: Omit<T, "id">): Promise<T | null>;
  atualizar(id: number, dados: Partial<Omit<T, "id">>): Promise<T | null>;
  deletar(id: number): Promise<boolean>;
}

export abstract class BancoDados<T> implements IRepository<T> {
  protected tabela: string;
  private id: string;

  constructor(tabela: string) {
    this.tabela = "tb_" + tabela;
    this.id = "id_" + tabela;
  }

  abstract salvar(dados: Omit<T, "id">): Promise<T | null>;
  abstract atualizar(id: number, dados: Partial<Omit<T, "id">>): Promise<T | null>;

  async deletar(id: number): Promise<boolean> {
    // Remove o usuário
    const a = await this.executarSql<T>(
      `delete from ${this.tabela} where ${this.id} = $1 returning *;`,
      [id]
    );
    return a.length > 0;
  }

  async buscarPorId(id: number): Promise<T | null> {
    // Busca um usuário específico pelo ID
    return await this.executarSqlUnico<T>(
      `SELECT * FROM ${this.tabela} WHERE ${this.id} = $1;`,
      [id]
    );
  }

  async buscarTodos(): Promise<T[]> {
    // Busca todos os usuários
    return await this.executarSql<T>(
      `SELECT * FROM ${this.tabela};`,
      []
    );
  }

  protected async executarSql<R = T>(sql: string, params: unknown[] = []): Promise<R[]> {

    try {
      const { rows } = await bancoDados.query(sql, params);
      return rows as R[];

    } catch (error) {
      console.log("Erro ao executar SQL:", error);
      console.log("SQL:", sql);
      console.log("Parâmetros:", params);
      throw error;
    }


  }

  protected async executarSqlUnico<R = T>(sql: string, params: unknown[] = []): Promise<R | null> {
    const rows = await this.executarSql<R>(sql, params);
    return rows[0] ?? null;
  }

}
//async buscarUsuario(): Promise<Usuario> {
// consulta ao banco...}
// Essa função é assíncrona e vai retornar um Usuario no futuro