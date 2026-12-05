import { Request, Response } from "express";
import { UsuarioService } from "../services/UsuarioService";
import { LoginInterface } from "../interfaces/Login";
import { CadastroInterface } from "../interfaces/Cadastro";

const service = new UsuarioService();

// Lógica para cadastrar o usuário
export class UsuarioController {
    async cadastrar(req: Request, res: Response) {
        const { nome, email, senha, username, telefone, tipoConta } = req.body;

        if (nome != null || nome != "" || username != null || username != "" || senha != null
            || senha != "" || email != null || email != "" || 
            telefone != null || telefone != "" || tipoConta != null || tipoConta != "" ) {

            const varivel:CadastroInterface  = {
                nome,
                username,
                senha,
                email,
                telefone,
                tipouser: tipoConta
            }

            return res.status(200).json(await service.cadastrarUsuario(varivel)); // sucesso
        } else {
            return res.status(400).json({ mensagem: "Informações inválidas." }); // erro
        }
    }

    async login(req: Request, res: Response) {
        const { username, senha }: LoginInterface = req.body;

        if (username != null || username != "" || senha != null || senha != "") {

            var variavel = {
                username,
                senha
            }
            return res.status(200).json(await service.login(variavel));
        } else {
            return res.status(400).json({ mensagem: "Informações inválidas." });
        }
    }

    async tipoContaListar(req: Request, res: Response) {
        try {
            const tiposConta = await service.listarTiposConta();
            return res.status(200).json(tiposConta);
        } catch (error) {
            console.error("Erro ao listar tipos de conta:", error);
            return res.status(500).json({ mensagem: "Erro ao listar tipos de conta." });
        }
    }
}
