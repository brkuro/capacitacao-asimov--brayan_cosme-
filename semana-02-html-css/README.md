# 🎨 Semana 4 — Tailwind CSS (Portfólio v2 e Design System)

Reconstrução do portfólio pessoal multipáginas responsivo utilizando **Tailwind CSS v4** e documentação de um **Design System** mínimo (`design-system.html`), referente à quarta semana da Capacitação Desktop da Asimov Jr.

---

## 🔗 Link Publicado (GitHub Pages)

🌐 **Acesse o portfólio online:** [https://brkuro.github.io/capacitacao-asimov--brayan_cosme-/semana-02-html-css/](https://brkuro.github.io/capacitacao-asimov--brayan_cosme-/semana-02-html-css/)

---

## 📌 O que foi feito

- **Migração Completa para Tailwind CSS v4:** Substituição da antiga folha de estilos manual (`styles.css`) pelo build otimizado via `@tailwindcss/cli` (`src/input.css` → `css/output.css`), mantendo todas as páginas (`index.html`, `portfolio.html`, `curriculo.html`, `contato.html`) e adicionando a página `design-system.html`.
- **Tema Customizado com `@theme`:** Definição centralizada de tokens visuais no CSS, incluindo paleta de cores própria (`brand`, `accent`, `surface-light`, `surface-dark`), tipografia (`Inter` e `JetBrains Mono`) e escalas de espaçamento.
- **Componentes Padronizados com `@apply`:** Extração moderada de classes repetidas para componentes reutilizáveis (`.ds-btn`, `.ds-card`, `.ds-input` e `.ds-badge`), garantindo consistência visual entre as páginas e facilidade de reuso.
- **Layout Responsivo Mobile-First:** Adaptação de todas as seções com classes utilitárias de Flexbox e CSS Grid responsivos (`sm:`, `md:`, `lg:`), além de formulário interativo em `contato.html` utilizando o componente de input padronizado.
- **Desafios Bônus Concluídos:**
  - 🌗 **Modo Escuro com Prefixo `dark:`:** Alternância dinâmica entre temas claro e escuro controlada pela diretiva `@custom-variant dark` e persistência no `localStorage` via `js/theme.js`.
  - ♿ **Estados de Foco e Hover Acessíveis:** Estilização dedicada para `:hover`, `:focus-visible` (anel de foco visível na cor primária) e `:disabled` em botões, links e campos de formulário.

---

## 💡 Visão Única (Diferencial)

Como diferencial visual e arquitetural, criei o **Brkuro UI**, um Design System documentado na página `design-system.html` com estética voltada à engenharia de software (tons escuros em ardósia com destaque em esmeralda `#10b981` e tipografia monoespaçada para tags e tokens). Todos os componentes padronizados (`ds-btn`, `ds-card`, `ds-input` e `ds-badge`) foram projetados para serem portados diretamente para o **Gerenciador de Tarefas em Angular** nas próximas semanas da capacitação.

---

## 🛠️ Como Rodar Localmente

1. Clone o repositório e acesse a branch da semana:
   ```bash
   git clone [https://github.com/brkuro/capacitacao-asimov--brayan_cosme-.git](https://github.com/brkuro/capacitacao-asimov--brayan_cosme-.git)
   cd capacitacao-asimov--brayan_cosme-
   git checkout semana-04-tailwind