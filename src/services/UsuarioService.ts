import { LoginInterface } from "../interfaces/Login";
import { CadastroInterface } from "../interfaces/Cadastro";
import { gerarToken } from "../jwt/jwt";
import { RetornoLoginInterface } from "../interfaces/RetornoLogin";
import { UsuarioRepository } from "../repository/UsuarioRepository";

const repository = new UsuarioRepository("tb_usuario");

export class UsuarioService {

  async login({ username, senha }: LoginInterface) {

    const retorno: RetornoLoginInterface | null =
      await repository.buscarUsuarioNoBD(username, senha);

    if (retorno !== null) {

      const token = gerarToken(retorno.id);

      return {
        mensagem: "Login realizado com sucesso!",
        token: token
      };
    }
    return { mensagem: "Usuário não encontrado!" };
  }

  async cadastrarUsuario({
    nome,
    username,
    senha,
    email,
    telefone,
    tipouser
  }: CadastroInterface): Promise<string> {

    const usuarioJaExiste = await repository.vericarSeJaExiste(username, email, telefone);
    if (usuarioJaExiste) {
      return "Usuário já cadastrado!";
    }

    await repository.salvar(
        { tx_nome: nome, tx_username: username, tx_senha: senha, 
          tx_email: email, nr_telefone: telefone, cd_tipouser: tipouser });
    return "Cadastro realizado com sucesso!";
  }

 async listarTiposConta(){
  console.log("listando tipos de conta");
  return await repository.listarTipos();
 }
}
  /*
  private codigoVerificacao = "123456";

  esqueciSenhaPassoI(email: string): boolean {
    const emailEncontrado = cadastros.some(
      (cadastro) => cadastro.email === email
    );

    return emailEncontrado;
  }

  esqueciSenhaPassoII(email: string, codigoVer: string): boolean {
    const emailEncontrado = cadastros.some(
      (cadastro) => cadastro.email === email
    );

    const codigoValido = codigoVer === this.codigoVerificacao;

    return emailEncontrado && codigoValido;
  }

  esqueciSenhaPassoIII(
    email: string,
    codigoVer: string,
    novaSenha: string
  ): boolean {
    const codigoValido = codigoVer === this.codigoVerificacao;

    if (!codigoValido) {
      return false;
    }

    const usuarioEncontrado = cadastros.find(
      (cadastro) => cadastro.email === email
    );

    if (!usuarioEncontrado) {
      return false;
    }

    usuarioEncontrado.senha = novaSenha;

    return true;
  }*/

