import { GerenciadorTarefas } from './services/GerenciadorTarefas.js';
import {
  CategoriaTarefa,
  PrioridadeTarefa,
  StatusTarefa
} from './types/tarefa.types.js';
import {
  buscarTarefas,
  filtrarPorStatus,
  formatarDataBR,
  obterTextoPrioridade,
  ordenarPorPrioridade
} from './utils/tarefa.utils.js';

const gerenciador = new GerenciadorTarefas();

const form = document.querySelector<HTMLFormElement>('#form-tarefa')!;
const inputTitulo = document.querySelector<HTMLInputElement>('#titulo')!;
const inputDescricao = document.querySelector<HTMLInputElement>('#descricao')!;
const selectPrioridade = document.querySelector<HTMLSelectElement>('#prioridade')!;
const selectCategoria = document.querySelector<HTMLSelectElement>('#categoria')!;
const inputPrazo = document.querySelector<HTMLInputElement>('#prazo')!;

const inputBusca = document.querySelector<HTMLInputElement>('#busca')!;
const selectFiltroStatus = document.querySelector<HTMLSelectElement>('#filtro-status')!;
const selectFiltroCategoria = document.querySelector<HTMLSelectElement>('#filtro-categoria')!;
const checkOrdenar = document.querySelector<HTMLInputElement>('#ordenar-prioridade')!;
const containerLista = document.querySelector<HTMLDivElement>('#lista-tarefas')!;

function renderizar(): void {
  let tarefas = gerenciador.listarTodas();

  const statusSelecionado = selectFiltroStatus.value as StatusTarefa | 'TODOS';
  const categoriaSelecionada = selectFiltroCategoria.value as CategoriaTarefa | 'TODAS';

  tarefas = filtrarPorStatus(tarefas, statusSelecionado);
  tarefas = buscarTarefas(tarefas, inputBusca.value, categoriaSelecionada);

  if (checkOrdenar.checked) {
    tarefas = ordenarPorPrioridade(tarefas);
  }

  containerLista.innerHTML = '';

  if (tarefas.length === 0) {
    containerLista.innerHTML = '<p>Nenhuma tarefa encontrada.</p>';
    return;
  }

  tarefas.forEach((tarefa) => {
    const card = document.createElement('div');
    const concluida = tarefa.status === StatusTarefa.CONCLUIDA;
    const atrasada = tarefa.estaAtrasada();

    card.className = `tarefa-card ${concluida ? 'concluida' : ''} ${atrasada ? 'atrasada' : ''}`;

    card.innerHTML = `
      <div>
        <strong>${tarefa.titulo}</strong> ${atrasada ? '<span class="badge" style="background:#f75a68">ATRASADA</span>' : ''}
        <p style="margin: 0.3rem 0; font-size: 0.9rem; color: #a8a8b3;">${tarefa.descricao ?? ''}</p>
        <div>
          <span class="badge">Prioridade: ${obterTextoPrioridade(tarefa.prioridade)}</span>
          <span class="badge">${tarefa.categoria}</span>
          <span class="badge">Prazo: ${formatarDataBR(tarefa.prazo)}</span>
        </div>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button data-acao="concluir" data-id="${tarefa.id}">${concluida ? 'Reabrir' : 'Concluir'}</button>
        <button data-acao="remover" data-id="${tarefa.id}" style="background:#f75a68;">Remover</button>
      </div>
    `;

    containerLista.appendChild(card);
  });
}

form.addEventListener('submit', (e: SubmitEvent) => {
  e.preventDefault();
  try {
    const prioridade = Number(selectPrioridade.value) as PrioridadeTarefa;
    const categoria = selectCategoria.value as CategoriaTarefa;

    gerenciador.criarTarefa(
      inputTitulo.value,
      prioridade,
      categoria,
      inputDescricao.value || undefined,
      inputPrazo.value || undefined
    );

    form.reset();
    renderizar();
  } catch (erro) {
    if (erro instanceof Error) {
      alert(erro.message);
    }
  }
});

containerLista.addEventListener('click', (e: MouseEvent) => {
  const alvo = e.target as HTMLElement;
  const acao = alvo.dataset.acao;
  const id = alvo.dataset.id;

  if (!acao || !id) return;

  if (acao === 'concluir') {
    gerenciador.alternarStatus(id);
    renderizar();
  } else if (acao === 'remover') {
    gerenciador.removerTarefa(id);
    renderizar();
  }
});

[inputBusca, selectFiltroStatus, selectFiltroCategoria, checkOrdenar].forEach((el) => {
  el.addEventListener('input', renderizar);
});

renderizar();