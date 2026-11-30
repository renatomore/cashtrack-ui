# Changelog

Todas as alterações notáveis a este projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [0.7.0] - 2026-11-30

### Adicionado
- **Abas Estilo Navegador (`ct-tabs` & `ct-tab-content`)**: Novo sistema de navegação em abas com visual integrado estilo VS Code, suporte opcional a ícones (`showIcons`), botão de nova aba `+` (`showAddButton`), fechamento de abas (`×` e clique do meio), reordenação horizontal via Drag & Drop (`reorderable`), navegação por teclado e painéis de conteúdo configuráveis entre modo limpo ou com fundo vitrificado (`surface` / `contentSurface`).
- **Tokens de Cores**: Adicionadas classes utilitárias semânticas de cor (`.text-brand`, `.text-primary`, `.text-secondary`, `.bg-surface`, `.bg-background`, `.border-subtle`, etc.) no `style.css` e uma nova página bilíngue **Cores** na seção de Design Tokens do Showcase.

### Alterado
- **Identidade do Showcase**: Substituído o favicon padrão do Vite pelo ícone oficial em camadas douradas do CashTrack UI (`favicon.svg`) e atualizado o título da página do Showcase.

## [0.6.2] - 2026-10-06

### Alterado
- **Tema**: Atualizada a paleta de cor primária para dourado moeda (`#9c8555`) e superfícies em cinza neutro.

### Corrigido
- **Navegação do Showcase**: Diferenciado o item de tokens de tipografia do componente Typography no menu lateral, com resolução de rota baseada em ID.
- **Documentação**: Restaurada a acentuação correta nos arquivos de documentação e changelogs em português.

## [0.6.1] - 2026-10-06

### Adicionado
- **Sistema de Grid**: Adicionadas classes utilitárias responsivas `lg:col-span-*` para o sistema de grid de 12 colunas (até 1024px).

### Corrigido
- **Build**: Adicionada a exportação explícita de `./dist/index.css` no `package.json` e auto-import no `src/index.ts` para garantir que estilos globais e design tokens sejam envelopados e resolvidos adequadamente.

## [0.6.0] - 2026-10-05

### Adicionado
- **Design Tokens System**: Implementado um sistema global de Design Tokens no `style.css`, incluindo escalas de Espaçamento e Tipografia.
- **Escala de Espaçamento**: Introduzida uma escala de espaçamento baseada em múltiplos de 4px (estilo Tailwind: `--ct-spacing-1` a `--ct-spacing-16`) e respectivas classes utilitárias para margens, paddings e gaps (`.m-4`, `.pt-2`, `.gap-6`, etc.).
- **Escala de Tipografia**: O componente `ct-typography` e todo o projeto foram migrados de tags HTML semânticas (`h1`, `body1`) para um sistema de tamanhos estilo T-shirt (`4xl`, `3xl`, `base`, `xs`) com classes utilitárias.
- **Modern Grid System**: O grid legado de Flexbox (linhas/colunas) foi substituído por um sistema de 12 colunas usando `display: grid` moderno (`.grid`, `.grid-cols-12`, `.col-span-8`), removendo a necessidade de margens negativas.
- **Showcase Atualizado**: Adicionada uma seção dedicada "Design Tokens" na navegação do Showcase contendo documentação para Spacing, Typography e Grid System.
- **Traduções**: Suporte a internacionalização (i18n) PT/EN adicionado para as novas páginas de documentação de Design Tokens.

## [0.5.0] - 2026-10-02

### Adicionado
- \`ct-datepicker\`: Novo componente de datepicker customizado com estilo glassmorphism, máscara dinâmica, validação de limites (\`min\`/\`max\`), e visualizações dinâmicas para seleção de dias, meses e anos.
- \`ct-datepicker\`: Adicionada as propriedades \`format\` (\`DD/MM/YYYY\`, \`MM/DD/YYYY\`, \`YYYY/MM/DD\`) e \`locale\` (ex: \`pt-BR\`, \`en-US\`) para internacionalização e máscaras de input customizáveis.

### Alterado
- \`ct-sidebar\`: Atualizado o border-radius dos itens de menu para 8px, alinhando com o padrão do design system.
- \`ct-button\`: Escurecido o gradiente do botão primary para um tom "deep teal" (\`#0093A8\` para \`#006073\`), melhorando significativamente o contraste e a legibilidade do texto branco.
- \`ct-button\`: Adicionado efeito de "profundidade" (destaques de \`inset shadow\` finos e gradientes translúcidos) a todas as outras variantes de botão (Secondary, Tonal, Neon, Neumorph, Outline) para alinhar com o estilo glass 3D do botão primário.
- \`Storybook\`: Adicionadas histórias interativas ausentes para as novas propriedades do \`ct-card\` (glass, glowingCard), \`ct-datepicker\` (format, locale) e \`ct-input\` (autocomplete).

### Corrigido
- \`ct-select\`: Adicionado um \`getter\` e \`setter\` robusto para a propriedade \`options\`, contendo parsing seguro (\`JSON.parse\`) para casos onde o array é passado como string diretamente no atributo HTML.

## [0.4.0] - 2026-10-01

### Adicionado
- `ct-card`: Adicionada nova propriedade `glowingCard` que aplica um efeito de brilho dourado ao card.
- Showcase: Botão de menu hamburger adicionado ao header para navegação responsiva em telas mobile.
- Docs: O arquivo `README.md` foi internacionalizado, incluindo versões em Inglês (EN-US) e Português (BR), além de links para o Showcase e Repositório do GitHub.

## [0.3.2] - 2026-09-30

### Corrigido
- Showcase: Resolvido problema de erro 404 no carregamento do `changelog.json` no GitHub Pages através do uso de caminho relativo ao `BASE_URL`.

## [0.3.1] - 2026-09-30

### Corrigido
- Componente `ct-sidebar` não sofre mais crashes ou erros de map quando a propriedade `items` recebe valores em string ou primitivos, graças a um parser inteligente e estrito de array.

## [0.3.0] - 2026-09-30

### Adicionado
- Documentação do Showcase agora inclui uma **Tabela de Propriedades** em cada página de componente, listando todas as props públicas com tipo, valor padrão e descrição.
- Link do Storybook adicionado ao menu lateral para acesso rápido ao explorador interativo de componentes.
- Nova variável CSS `--ct-backdrop` para controle de escurecimento de overlays por tema.
- `ct-sidebar` agora suporta a propriedade `external` em itens de navegação, habilitando links externos com `target="_blank"`.

### Alterado
- O modo claro recebeu uma reformulação visual completa: aumento da opacidade da superfície de `0.7` para `0.9` e substituição de todos os valores fixos `#FFFFFF` / `rgba(255,255,255,...)` por variáveis CSS dinâmicas nos componentes `ct-sidebar`, `ct-input`, `ct-drawer`, `ct-alert`, `ct-transaction-item` e `ct-card`.
- Overlays de backdrop (`ct-modal`, `ct-drawer`, `ct-sidebar` mobile) agora utilizam a variável `--ct-backdrop`, proporcionando um efeito de escurecimento mais suave no modo claro.

### Corrigido
- Superfícies do Modal e Drawer com aparência "apagada" no modo claro devido a fundos brancos de baixa opacidade compostos com backdrops escuros.
- Texto invisível no modo claro do `ct-input` (cor do texto estava fixada em branco).
- Estados de hover em itens do sidebar, botões de fechar e linhas de transação agora utilizam `--ct-overlay-hover` para contraste adequado em ambos os temas.

## [0.2.0] - 2026-09-29

### Adicionado
- Suporte a internacionalização (i18n) com dicionários em Português e Inglês.
- Seletor de idioma interativo na documentação do Showcase.
- Suporte nativo para renderização de mídias (`icon` e `image`) dentro das opções do `ct-select`.
- Pipeline de CI/CD utilizando GitHub Actions e Changesets para automatizar publicação no NPM.
- Script automatizado para geração de `changelog.json` unificado durante o build e push.

### Corrigido
- Elementos flutuantes (`ct-modal`, `ct-drawer`, `ct-alert`) renderizando corretamente ao evitar conflitos de `position: fixed` causados por pais com `backdrop-filter`.
- Alinhamento vertical do `ct-select` quando renderizado sem um rótulo.

## [0.1.0] - 2026-09-29

### Adicionado
- Setup inicial do repositório utilizando Vite, Lit e TypeScript.
- Configuração do Design System em Web Components puros para máxima compatibilidade.
- Componentes de tipografia e botões: `ct-typography`, `ct-button`.
- Componentes de informação visual: `ct-badge`, `ct-icon`, `ct-card`.
- Componentes flutuantes (Overlays): `ct-alert`, `ct-drawer`, `ct-modal`.
- Componentes de formulário: `ct-input`, `ct-currency-input`, `ct-select`.
- Componentes complexos / blocos: `ct-sidebar`, `ct-transaction-item`.
- Integração profunda do Storybook 8.x para documentação interativa em UI.
- Configuração de testes unitários utilizando Vitest, JSDOM, e \`@open-wc/testing\`.
- Cobertura de testes unitários atingindo 100% de linhas, statements e funções.
- Configuração nativa de Workspace do Vitest para integrar os testes com a UI interativa do Storybook.
