export enum StatusTarefa {
  PENDENTE = 'PENDENTE',
  EM_ANDAMENTO = 'EM_ANDAMENTO',
  CONCLUIDA = 'CONCLUIDA'
}

export enum PrioridadeTarefa {
  BAIXA = 1,
  MEDIA = 2,
  ALTA = 3
}

export type CategoriaTarefa = 'Faculdade' | 'Asimov Jr.' | 'Pessoal' | 'Estudos';

export type TarefaID = string;

export interface ITarefaDados {
  readonly id: TarefaID;
  titulo: string;
  descricao?: string;
  status: StatusTarefa;
  prioridade: PrioridadeTarefa;
  categoria: CategoriaTarefa;
  dataCriacao: string;
  prazo?: string;
}