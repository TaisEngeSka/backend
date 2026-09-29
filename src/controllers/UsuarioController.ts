import { Request, Response } from "express";
import { UsuarioService } from "../services/UsuarioService";
import { LoginInterface } from "../interfaces/Login";

const service = new UsuarioService();

// Lógica para salvar o usuário
export class UsuarioController {
    async salvar(req: Request, res: Response) {
        const { nome, username, senha, email, telefone } = req.body;

        if (nome != null || nome != "" || username != null || username != "" || senha != null
            || senha != "" || email != null || email != "" || telefone != null || telefone != "") {
            return res.status(200).json(await service.salvar(nome, username, senha, email, telefone)); // sucesso
        } else {
            return res.status(400).json({ mensagem: "Informações inválidas." }); // erro
        }
    }

    async login(req: Request, res: Response) {
        const { username, senha }: LoginInterface = req.body;

        if (username != null || username != "" || senha != null || senha != "") {
            return res.status(200).json(await service.login(username, senha));
        } else {
            return res.status(400).json({ mensagem: "Informações inválidas." });
        }
    }
}
// req.body == requisicoes post
// req.query == requisicoes get
// req.params == requisicoes put/get