import { PrioridadeTarefa } from '../types/tarefa.types.js';
export function filtrarItens(itens, criterio) {
    return itens.filter(criterio);
}
export function lerStorageTipado(chave, valorPadrao) {
    const dadoBruto = localStorage.getItem(chave);
    if (!dadoBruto)
        return valorPadrao;
    try {
        return JSON.parse(dadoBruto);
    }
    catch {
        return valorPadrao;
    }
}
export function validarTitulo(titulo) {
    return titulo.trim().length >= 3;
}
export function formatarDataBR(dataISO) {
    if (!dataISO)
        return 'Sem prazo';
    const data = new Date(dataISO.includes('T') ? dataISO : `${dataISO}T00:00:00`);
    return data.toLocaleDateString('pt-BR');
}
export function ordenarPorPrioridade(tarefas) {
    return [...tarefas].sort((a, b) => b.prioridade - a.prioridade);
}
export function filtrarPorStatus(tarefas, status) {
    if (status === 'TODOS')
        return tarefas;
    return filtrarItens(tarefas, (t) => t.status === status);
}
export function buscarTarefas(tarefas, termo, categoria) {
    const termoNormalizado = termo.toLowerCase().trim();
    return filtrarItens(tarefas, (tarefa) => {
        const bateCategoria = categoria === 'TODAS' || tarefa.categoria === categoria;
        const bateTexto = tarefa.titulo.toLowerCase().includes(termoNormalizado) ||
            (tarefa.descricao?.toLowerCase().includes(termoNormalizado) ?? false);
        return bateCategoria && bateTexto;
    });
}
export function obterTextoPrioridade(prioridade) {
    const mapa = {
        [PrioridadeTarefa.BAIXA]: 'Baixa',
        [PrioridadeTarefa.MEDIA]: 'Média',
        [PrioridadeTarefa.ALTA]: 'Alta'
    };
    return mapa[prioridade];
}
