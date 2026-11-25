---
name: Simple Github Profile Viewer
description: Consulta minimalista de perfis públicos com destaque violeta e tema escuro.
colors:
  background: "#f8f9fc"
  surface: "#fff"
  subtle: "#f5f5fa"
  text: "#202130"
  muted: "#626579"
  border: "#e5e5ee"
  accent: "#7040d7"
  accent-hover: "#5d2fc0"
  accent-soft: "#f0eafa"
  error: "#bd3548"
  background-dark: "#111217"
  surface-dark: "#1a1b23"
  subtle-dark: "#22232e"
  text-dark: "#eeeef5"
  muted-dark: "#a5a6b9"
  border-dark: "#30313f"
  accent-dark: "#b69aff"
  accent-hover-dark: "#c8b3ff"
  accent-soft-dark: "#2d2443"
  error-dark: "#ff8b9b"
typography:
  display:
    fontFamily: "Inter, Segoe UI, sans-serif"
    fontSize: "clamp(30px, 3.5vw, 42px)"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-1.2px"
  headline:
    fontSize: "26px"
    fontWeight: 700
    letterSpacing: "-0.8px"
  body:
    fontSize: "14px"
    lineHeight: 1.65
  label:
    fontSize: "13px"
    fontWeight: 600
rounded:
  badge: "3px"
  control: "4px"
  stats: "4px"
  search: "6px"
  surface: "6px"
spacing:
  compact: "8px"
  control: "12px"
  section: "24px"
  profile: "30px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "12px 17px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
  search:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.search}"
    padding: "7px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.surface}"
    padding: "30px"
  badge:
    textColor: "{colors.muted}"
    rounded: "{rounded.badge}"
    padding: "2px 6px"
---

# Sistema de design: Simple Github Profile Viewer

## Overview

Interface minimalista de consulta, com busca central, cantos discretos e conteúdo público como foco. Direção explícita: `mockups/mockup1.png` e `mockups/mockup2.png`. Valores extraídos de `src/styles/*.css`; escopo do produto em `PROJECT.md`.

Características: superfícies neutras, destaque violeta, ícones SVG, layout responsivo e interface em português brasileiro. O nome exibido é sempre Simple Github Profile Viewer.

## Colors

Violeta identifica ações, links, seleção e foco; accent-soft realça exemplos em hover. Neutros organizam fundo, superfícies, texto e divisórias; error indica falhas.

Tokens sem sufixo são claros; equivalentes `-dark` registram as substituições em `:root[data-theme='dark']`. A preferência salva prevalece sobre o tema do sistema.

**Regra do destaque funcional:** preservar os papéis do violeta nos dois temas, inclusive texto dos botões na cor de superfície.

## Typography

Inter local com fallback Segoe UI e sans-serif em toda a interface. Display corresponde à busca, headline ao nome do perfil, body à biografia e label ao botão primário. Título principal: 33 px até 700 px e 29 px até 360 px; nome do perfil: 22 px no celular. Descrições de repositório: 13 px, entrelinha 1,65 e máximo de 72ch. Estatísticas e metadados usam numerais tabulares.

## Layout

Conteúdo: `min(100% - 64px, 920px)`; busca: máximo de 590 px. Cabeçalho: máximo de 1144 px, padding lateral de 36 px e altura de 80 px. Rodapé: máximo de 1072 px. Perfil com padding de 30 px; estatísticas em três colunas.

Até 700 px, conteúdo e rodapé usam `calc(100% - 36px)`; cabeçalho tem 68 px. Perfil usa padding de 22 px por 18 px, avatar de 74 px e link ao GitHub em linha inteira. Estatísticas mantêm três colunas com conteúdo vertical. Busca usa botão de ícone de 42 px; inputs de busca e filtro passam a 16 px; filtros quebram linha e contagens das abas são ocultadas.

Até 360 px, cabeçalho e título ficam mais compactos. A partir de 1500 px, busca inicial recebe padding superior de 120 px. Documento com largura mínima de 320 px.

## Elevation & Depth

Superfícies planas com bordas de 1 px e separação tonal. Somente o formulário principal de busca aplica `--shadow`; valores de ambos os temas estão no sidecar.

## Shapes

Cantos mais retos, conforme a preferência do projeto: 3 px para badges, 4 px para controles e estatísticas e 6 px para superfícies, busca e avatar. Os valores são centralizados em `--radius-small`, `--radius-control` e `--radius-surface`, em `src/styles/base.css`. Apenas os indicadores de linguagem permanecem circulares. A marca de boas-vindas não usa rotação.

## Components

- **Botões:** primário violeta com hover accent-hover; secundário com borda e hover subtle. Desabilitados: opacidade de 0,65 e cursor de espera.
- **Campos:** busca muda a borda para violeta em focus-within; filtro usa contorno de 2 px com afastamento de 2 px. Foco geral visível: contorno violeta de 3 px com afastamento de 4 px.
- **Perfil e listas:** superfície com borda, estatísticas em subtle e repositórios separados por divisórias. Textos longos permitem quebra em qualquer ponto.
- **Navegação:** a marca no cabeçalho reinicia a busca; o outro controle alterna o tema. Abas do perfil usam texto violeta e sublinhado de 2 px. Teclado aceita setas, Home e End.
- **Estados:** início, skeleton, perfil, vazio, filtro sem resultados, usuário inexistente, rede, limite da API e falha parcial de repositórios. Erro parcial preserva o perfil e oferece nova tentativa.
- **Movimento e acesso:** entrada do perfil em 0,35 s, skeleton pulsante em 1,5 s e spinner em 1 s. prefers-reduced-motion remove animações e transições. Link para pular navegação e anúncios de status disponíveis.

## Do's and Don'ts

- **Faça:** preservar hierarquia neutra, destaque violeta e equivalência entre temas.
- **Faça:** manter foco visível, numerais tabulares e reorganização responsiva.
- **Não faça:** aplicar os valores claros universalmente ou substituir escalas observadas ao estender o sistema.

## Logo e linguagem

A logo própria combina o contorno de um perfil com uma lupa, em um quadrado violeta. O arquivo único `public/favicon.svg` aparece no cabeçalho, nas boas-vindas e na aba do navegador, por meio de `components/ui/Logo.tsx`. O símbolo do GitHub é reservado a referências à fonte dos dados.

Os textos explicam a ação e usam termos comuns: “nome de usuário” em vez de “username”. Títulos e estados evitam slogans; erros dizem o que aconteceu e como continuar. Referências: [NN/g](https://www.nngroup.com/articles/error-message-guidelines/) e [Design System gov.br](https://www.gov.br/ds/templates/erro).

## Organização dos estilos

`src/index.css` importa os estilos de `src/styles/`: base e tokens, layout, busca, perfil, repositórios, estados e acessibilidade. Regras responsivas ficam junto à área a que pertencem.
