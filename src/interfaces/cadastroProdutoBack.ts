export interface animalaApropriado {
    id: number;
    descricao: string;
}

export interface categoriaInterface {
    id: number;
    categoria: string;
}

export interface ResProdutoInterface {
    sucesso: boolean;
    mensagem: string;
    token?: string;
}