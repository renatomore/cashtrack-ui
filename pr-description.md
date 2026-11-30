# PR: Componente de Abas Estilo Navegador, Tokens de Cores e Identidade Visual (v0.7.0)

## Descrição
Esta versão minor (`0.7.0`) adiciona os novos componentes `<ct-tabs>` e `<ct-tab-content>` com comportamento de abas estilo navegador e integração visual inspirada no VS Code, inclui a documentação e classes utilitárias de Tokens de Cores na seção de Design Tokens do Showcase, e atualiza o favicon oficial do projeto.

---

## Features (Novas Funcionalidades)

### 🗂️ Componentes `ct-tabs` e `ct-tab-content`
- **Navegação Estilo Navegador / VS Code**: Aba ativa com cantos superiores arredondados, destaque superior em dourado (`--ct-color-primary`) e integração contínua ao painel de conteúdo, além de encolhimento fluido e fade gradual em títulos longos.
- **Controles Configuráveis**: Suporte às propriedades `showIcons` (exibe/oculta ícones Material Symbols, SVGs ou favicons), `showAddButton` (exibe/oculta o botão `+` de nova aba), `closable` (botão `×` e clique do meio) e `reorderable` (reordenação horizontal via Drag & Drop emitindo `@ct-tab-reorder`).
- **Painel de Conteúdo Flexível**: O componente `<ct-tab-content>` suporta modo limpo/transparente por padrão ou modo com fundo vitrificado (`surface` no item ou `contentSurface` no `<ct-tabs>`), além de navegação acessível via teclado (`ArrowLeft`, `ArrowRight`, `Home`, `End`).

### 🎨 Design Tokens de Cores
- **Classes Utilitárias de Cor**: Adicionadas classes semânticas (`.text-brand`, `.text-primary`, `.text-secondary`, `.text-success`, `.text-warning`, `.text-error`, `.bg-background`, `.bg-surface`, `.bg-brand`, `.border-subtle`, `.border-brand`) em `src/style.css`.
- **Documentação no Showcase**: Nova página **Cores / Colors** na seção de Design Tokens em `src/main.ts` e `src/i18n.ts`, exibindo swatches ao vivo e valores para Dark e Light Mode.

### ✨ Identidade do Showcase
- **Novo Favicon**: Substituição do `public/favicon.svg` padrão pelo emblema oficial em camadas douradas do CashTrack UI e atualização do título em `index.html`.

---

## Fixes (Correções)
- Nenhuma correção isolada além das novas funcionalidades e melhorias visuais descritas acima.

---

## Breaking Changes (Alterações Quebrantes)
- Nenhuma alteração quebra a compatibilidade com versões anteriores da API pública da biblioteca ou altera contratos existentes.
