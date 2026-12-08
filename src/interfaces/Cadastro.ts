export interface CadastroInterface {
    codigo?: number;
    nome: string; 
    username: string;
    senha: string;
    email: string;
    tipouser:number;
    telefone: number;
}

export interface TipoContaInterface {
   id: number;
   nome: string;
}

export interface CadastroRespostaInterface {
    sucesso: boolean;
    mensagem: string;
    token?: string;
}