import { Tarefa } from '../models/Tarefa.js';
import { lerStorageTipado, validarTitulo } from '../utils/tarefa.utils.js';
export class GerenciadorTarefas {
    tarefas = [];
    STORAGE_KEY = 'asimov_tarefas_v1';
    constructor() {
        this.carregarDoStorage();
    }
    criarTarefa(titulo, prioridade, categoria, descricao, prazo) {
        if (!validarTitulo(titulo)) {
            throw new Error('O título precisa ter no mínimo 3 caracteres.');
        }
        const novaTarefa = new Tarefa(titulo, prioridade, categoria, descricao, prazo);
        this.tarefas.push(novaTarefa);
        this.salvarNoStorage();
        return novaTarefa;
    }
    listarTodas() {
        return [...this.tarefas];
    }
    alternarStatus(id) {
        const tarefa = this.tarefas.find((t) => t.id === id);
        if (tarefa) {
            tarefa.alternarConclusao();
            this.salvarNoStorage();
        }
    }
    removerTarefa(id) {
        this.tarefas = this.tarefas.filter((t) => t.id !== id);
        this.salvarNoStorage();
    }
    salvarNoStorage() {
        const dadosSerializados = this.tarefas.map((t) => t.paraJSON());
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(dadosSerializados));
    }
    carregarDoStorage() {
        const dadosSalvos = lerStorageTipado(this.STORAGE_KEY, []);
        this.tarefas = dadosSalvos.map((dado) => new Tarefa(dado.titulo, dado.prioridade, dado.categoria, dado.descricao, dado.prazo, dado.id, dado.dataCriacao, dado.status));
    }
}
