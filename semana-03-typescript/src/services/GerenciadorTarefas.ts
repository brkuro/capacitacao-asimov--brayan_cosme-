import { Tarefa } from '../models/Tarefa.js';
import {
  CategoriaTarefa,
  ITarefaDados,
  PrioridadeTarefa,
  TarefaID
} from '../types/tarefa.types.js';
import { lerStorageTipado, validarTitulo } from '../utils/tarefa.utils.js';

export class GerenciadorTarefas {
  private tarefas: Tarefa[] = [];
  private readonly STORAGE_KEY = 'asimov_tarefas_v1';

  constructor() {
    this.carregarDoStorage();
  }

  public criarTarefa(
    titulo: string,
    prioridade: PrioridadeTarefa,
    categoria: CategoriaTarefa,
    descricao?: string,
    prazo?: string
  ): Tarefa {
    if (!validarTitulo(titulo)) {
      throw new Error('O título precisa ter no mínimo 3 caracteres.');
    }

    const novaTarefa = new Tarefa(titulo, prioridade, categoria, descricao, prazo);
    this.tarefas.push(novaTarefa);
    this.salvarNoStorage();
    return novaTarefa;
  }

  public listarTodas(): Tarefa[] {
    return [...this.tarefas];
  }

  public alternarStatus(id: TarefaID): void {
    const tarefa = this.tarefas.find((t) => t.id === id);
    if (tarefa) {
      tarefa.alternarConclusao();
      this.salvarNoStorage();
    }
  }

  public removerTarefa(id: TarefaID): void {
    this.tarefas = this.tarefas.filter((t) => t.id !== id);
    this.salvarNoStorage();
  }

  private salvarNoStorage(): void {
    const dadosSerializados: ITarefaDados[] = this.tarefas.map((t) => t.paraJSON());
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(dadosSerializados));
  }

  private carregarDoStorage(): void {
    const dadosSalvos = lerStorageTipado<ITarefaDados[]>(this.STORAGE_KEY, []);
    this.tarefas = dadosSalvos.map(
      (dado) =>
        new Tarefa(
          dado.titulo,
          dado.prioridade,
          dado.categoria,
          dado.descricao,
          dado.prazo,
          dado.id,
          dado.dataCriacao,
          dado.status
        )
    );
  }
}