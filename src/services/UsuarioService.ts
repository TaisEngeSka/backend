import { RetornoLoginInterface } from "../interfaces/RetornoLogin";
import { buscarUsuarioNoBD } from "../repository/AuthRepository";
import { gerarToken } from "../jwt/jwt";
import { UsuarioRepository } from "../repository/UsuarioRepository";

const repository = new UsuarioRepository("usuario");

export class UsuarioService {
    async salvar
        (nome: string, username: string, senha: string, email: string, telefone: string) {
        const existe = await repository.validarNomeUsuario(username);

        if (existe) {
            return { mensagem: "Usuário já cadastrado!" };
        }
        const usuario = {
            tx_nome: nome,
            tx_username: username,
            tx_email: email,
            tx_senha: senha,
            nr_telefone: telefone
        }

        return await repository.salvar(usuario);
    }


    // falta terminar o login, fiz só até    
    async login(username: string, senha: string) {

        const retorno: RetornoLoginInterface | null = await buscarUsuarioNoBD(username, senha);

        if (retorno !== null) {

            const token = gerarToken(retorno.id);

            return {
                mensagem: "Login realizado com sucesso!",
                token: token
            };
        }
        return { mensagem: "Usuário não encontrado!" };
    }
}