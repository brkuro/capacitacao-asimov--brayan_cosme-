import { Tarefa } from '../models/Tarefa.js';
import { CategoriaTarefa, PrioridadeTarefa, StatusTarefa } from '../types/tarefa.types.js';

export function filtrarItens<T>(itens: T[], criterio: (item: T) => boolean): T[] {
  return itens.filter(criterio);
}

export function lerStorageTipado<T>(chave: string, valorPadrao: T): T {
  const dadoBruto = localStorage.getItem(chave);
  if (!dadoBruto) return valorPadrao;

  try {
    return JSON.parse(dadoBruto) as T;
  } catch {
    return valorPadrao;
  }
}

export function validarTitulo(titulo: string): boolean {
  return titulo.trim().length >= 3;
}

export function formatarDataBR(dataISO?: string): string {
  if (!dataISO) return 'Sem prazo';
  const data = new Date(dataISO.includes('T') ? dataISO : `${dataISO}T00:00:00`);
  return data.toLocaleDateString('pt-BR');
}

export function ordenarPorPrioridade(tarefas: Tarefa[]): Tarefa[] {
  return [...tarefas].sort((a, b) => b.prioridade - a.prioridade);
}

export function filtrarPorStatus(tarefas: Tarefa[], status: StatusTarefa | 'TODOS'): Tarefa[] {
  if (status === 'TODOS') return tarefas;
  return filtrarItens(tarefas, (t) => t.status === status);
}

export function buscarTarefas(
  tarefas: Tarefa[],
  termo: string,
  categoria: CategoriaTarefa | 'TODAS'
): Tarefa[] {
  const termoNormalizado = termo.toLowerCase().trim();
  return filtrarItens(tarefas, (tarefa) => {
    const bateCategoria = categoria === 'TODAS' || tarefa.categoria === categoria;
    const bateTexto =
      tarefa.titulo.toLowerCase().includes(termoNormalizado) ||
      (tarefa.descricao?.toLowerCase().includes(termoNormalizado) ?? false);
    return bateCategoria && bateTexto;
  });
}

export function obterTextoPrioridade(prioridade: PrioridadeTarefa): string {
  const mapa: Record<PrioridadeTarefa, string> = {
    [PrioridadeTarefa.BAIXA]: 'Baixa',
    [PrioridadeTarefa.MEDIA]: 'Média',
    [PrioridadeTarefa.ALTA]: 'Alta'
  };
  return mapa[prioridade];
}