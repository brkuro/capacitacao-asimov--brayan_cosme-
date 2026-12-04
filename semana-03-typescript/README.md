# Semana 03 — Lista de Tarefas Tipada (TypeScript)

Entrega referente à terceira semana da **Capacitação Desktop 2026.2** da **Asimov Jr.** (UNIFEI). O objetivo deste projeto é aplicar os fundamentos do TypeScript em modo `strict` para modelar uma aplicação de gerenciamento de tarefas com segurança de tipos em tempo de compilação.

🔗 **Acesse a aplicação online (GitHub Pages):** [Lista de Tarefas Tipada](https://brkuro.github.io/capacitacao-asimov--brayan_cosme-/semana-03-typescript/)

---

## 📋 Funcionalidades Implementadas

- **CRUD Completo:** Criação, listagem, alternância de status (concluir/reabrir) e remoção de tarefas.
- **Modelagem Orientada a Objetos:** Classe `Tarefa` utilizando modificadores de acesso (`public`, `private`, `readonly`) e encapsulamento com `getters` e `setters` para validação de título.
- **Tipagem Estrita (Zero `any`):** Uso de `Enums` (`StatusTarefa`, `PrioridadeTarefa`), `Interfaces` (`ITarefaDados`), `Type Aliases` (`TarefaID`) e `Union Types` (`CategoriaTarefa`).
- **Módulo de Utilitários e Generics:** Funções puras e reutilizáveis utilizando tipos genéricos (`filtrarItens<T>` e `lerStorageTipado<T>`), além de formatação de datas, validação e ordenação por prioridade.
- **Persistência de Dados (Bônus):** Salvamento e leitura automática no `localStorage` com desserialização tipada.

### ✨ Visão Única
- **Categorização por Etiquetas:** Classificação das tarefas entre `Asimov Jr.`, `Faculdade`, `Estudos` e `Pessoal` com filtro combinado por texto e status.
- **Controle de Prazos:** Definição de data limite opcional com verificação automática (`estaAtrasada()`) e destaque visual para tarefas vencidas.

---

## 🚀 Como Executar o Projeto

### Acesso Online
A versão publicada está disponível diretamente pelo GitHub Pages:
- https://brkuro.github.io/capacitacao-asimov--brayan_cosme-/semana-03-typescript/

### Execução Local

#### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (para compilar o TypeScript via `tsc`).
- Extensão **Live Server** no VS Code (ou qualquer servidor HTTP local para carregar módulos ES).

#### Passo a passo

1. Clone o repositório e acesse a branch da entrega:
   ```bash
   git clone [https://github.com/brkuro/capacitacao-asimov--brayan_cosme-.git](https://github.com/brkuro/capacitacao-asimov--brayan_cosme-.git)
   cd capacitacao-asimov--brayan_cosme-
   git checkout semana-03-typescript