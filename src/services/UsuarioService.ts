import { LoginInterface } from "../interfaces/Login";
import { CadastroInterface, CadastroRespostaInterface } from "../interfaces/Cadastro";
import { gerarToken } from "../jwt/jwt";
import { RetornoLoginInterface } from "../interfaces/RetornoLogin";
import { UsuarioRepository } from "../repository/UsuarioRepository";

const repository = new UsuarioRepository("usuario");

export class UsuarioService {

  async login({ username, senha }: LoginInterface) {
    const retorno: RetornoLoginInterface | null =
      await repository.buscarUsuarioNoBD(username, senha);

    if (retorno !== null) {
      const token = gerarToken(retorno.id);
      return {
        sucesso: true,
        mensagem: "Login realizado com sucesso!",
        token: token
      };
    }
    return { sucesso: false, mensagem: "Usuário não encontrado!" };
  }

  async cadastrarUsuario({
    nome,
    username,
    senha,
    email,
    telefone,
    tipouser
  }: CadastroInterface): Promise<CadastroRespostaInterface> {

    let resposta: CadastroRespostaInterface = {
      sucesso: false,
      mensagem: "Usuário já cadastrado!"
    };

    const usuarioJaExiste = await repository.vericarSeJaExiste(username);

    if (usuarioJaExiste) {
      return resposta;
    }

    const usuario = await repository.salvar(
      {
        tx_nome: nome, tx_username: username, tx_senha: senha,
        tx_email: email, nr_telefone: telefone, cd_tipouser: tipouser
      });


    return {
      sucesso: usuario?.id_usuario ? true : false,
      mensagem: usuario?.id_usuario ? "Usuário cadastrado com sucesso!" : "Erro ao cadastrar usuário!",
      token: usuario?.id_usuario ? gerarToken(usuario.id_usuario) : undefined
    };
  }

  async listarTiposConta() {
    return await repository.listarTipos();
  }
}