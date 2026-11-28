import {
  CategoriaTarefa,
  ITarefaDados,
  PrioridadeTarefa,
  StatusTarefa,
  TarefaID
} from '../types/tarefa.types.js';

export class Tarefa implements ITarefaDados {
  public readonly id: TarefaID;
  public readonly dataCriacao: string;
  private _titulo: string;
  public descricao?: string;
  public status: StatusTarefa;
  public prioridade: PrioridadeTarefa;
  public categoria: CategoriaTarefa;
  public prazo?: string;

  constructor(
    titulo: string,
    prioridade: PrioridadeTarefa,
    categoria: CategoriaTarefa,
    descricao?: string,
    prazo?: string,
    idExistente?: TarefaID,
    dataCriacaoExistente?: string,
    statusExistente?: StatusTarefa
  ) {
    this.id = idExistente ?? crypto.randomUUID();
    this.dataCriacao = dataCriacaoExistente ?? new Date().toISOString();
    this._titulo = titulo.trim();
    this.prioridade = prioridade;
    this.categoria = categoria;
    this.descricao = descricao?.trim();
    this.prazo = prazo;
    this.status = statusExistente ?? StatusTarefa.PENDENTE;
  }

  public get titulo(): string {
    return this._titulo;
  }

  public set titulo(novoTitulo: string) {
    if (novoTitulo.trim().length < 3) {
      throw new Error('O título da tarefa deve ter pelo menos 3 caracteres.');
    }
    this._titulo = novoTitulo.trim();
  }

  public alternarConclusao(): void {
    this.status =
      this.status === StatusTarefa.CONCLUIDA
        ? StatusTarefa.PENDENTE
        : StatusTarefa.CONCLUIDA;
  }

  public estaAtrasada(): boolean {
    if (!this.prazo || this.status === StatusTarefa.CONCLUIDA) {
      return false;
    }
    const hoje = new Date();
    const dataPrazo = new Date(this.prazo + 'T23:59:59');
    return hoje > dataPrazo;
  }

  public paraJSON(): ITarefaDados {
    return {
      id: this.id,
      titulo: this._titulo,
      descricao: this.descricao,
      status: this.status,
      prioridade: this.prioridade,
      categoria: this.categoria,
      dataCriacao: this.dataCriacao,
      prazo: this.prazo
    };
  }
}