import { StatusTarefa } from '../types/tarefa.types.js';
export class Tarefa {
    id;
    dataCriacao;
    _titulo;
    descricao;
    status;
    prioridade;
    categoria;
    prazo;
    constructor(titulo, prioridade, categoria, descricao, prazo, idExistente, dataCriacaoExistente, statusExistente) {
        this.id = idExistente ?? crypto.randomUUID();
        this.dataCriacao = dataCriacaoExistente ?? new Date().toISOString();
        this._titulo = titulo.trim();
        this.prioridade = prioridade;
        this.categoria = categoria;
        this.descricao = descricao?.trim();
        this.prazo = prazo;
        this.status = statusExistente ?? StatusTarefa.PENDENTE;
    }
    get titulo() {
        return this._titulo;
    }
    set titulo(novoTitulo) {
        if (novoTitulo.trim().length < 3) {
            throw new Error('O título da tarefa deve ter pelo menos 3 caracteres.');
        }
        this._titulo = novoTitulo.trim();
    }
    alternarConclusao() {
        this.status =
            this.status === StatusTarefa.CONCLUIDA
                ? StatusTarefa.PENDENTE
                : StatusTarefa.CONCLUIDA;
    }
    estaAtrasada() {
        if (!this.prazo || this.status === StatusTarefa.CONCLUIDA) {
            return false;
        }
        const hoje = new Date();
        const dataPrazo = new Date(this.prazo + 'T23:59:59');
        return hoje > dataPrazo;
    }
    paraJSON() {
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
