import { Request, Response } from "express";
import { UsuarioService } from "../services/UsuarioService";
import { LoginInterface } from "../interfaces/Login";
import { CadastroInterface } from "../interfaces/Cadastro";
import { StatusHttpEnum } from "../enum/StatusHttpEnum";

const service = new UsuarioService();
const enu=StatusHttpEnum;

export class UsuarioController {
    async cadastrar(req: Request, res: Response) {
        const { nome, email, senha, username, telefone, tipoConta } = req.body;

        if (nome != null || nome != "" || username != null || username != "" || senha != null
            || senha != "" || email != null || email != "" || 
            telefone != null || telefone != "" || tipoConta != null || tipoConta != "" ) {

            const varivel: CadastroInterface  = {
                nome,
                username,
                senha,
                email,
                telefone,
                tipouser: tipoConta
            }

            return res.status(enu.SUCESSO).json(await service.cadastrarUsuario(varivel));
        } else {
            return res.status(enu.FALTA_INFORMACAO).json({ mensagem: "Informações inválidas." });
        }
    }

    async login(req: Request, res: Response) {
        const { username, senha }: LoginInterface = req.body;

        if (username != null || username != "" || senha != null || senha != "") {
            var variavel = {
                username,
                senha
            }
            return res.status(enu.SUCESSO).json(await service.login(variavel));
        } else {
            return res.status(enu.FALTA_INFORMACAO).json({ mensagem: "Informações inválidas." });
        }
    }

    async tipoContaListar(req: Request, res: Response) {
        try {
            const tiposConta = await service.listarTiposConta();
            return res.status(enu.SUCESSO).json(tiposConta);
        } catch (error) {
            console.error("Erro ao listar tipos de conta:", error);
            return res.status(enu.FALHA).json({ mensagem: "Erro ao listar tipos de conta." });
        }
    }
}
