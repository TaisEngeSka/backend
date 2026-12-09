export interface IProduto {
  id_produto?: number;
  cd_animal: number;
  cd_categoria: number;
  tx_nome: string;
  tx_dscricao: string;
  vl_valor: number;
  nr_estoque:number;
  mensagem?: string;
}
