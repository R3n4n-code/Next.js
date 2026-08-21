## 🚀 Tecnologias Utilizadas

- Next.js
- React
- TypeScript
- CSS Modules
- Next/Image
- Dados Mockados (Mock Data)

---

## 📂 Funcionalidades

- Exibição de destinos turísticos.
- Cards reutilizáveis.
- Layout responsivo.
- Componentização da interface.
- Utilização de imagens locais.
- Estrutura organizada seguindo boas práticas do Next.js.

---

## 📚 O que foi aprendido

Durante o desenvolvimento deste projeto foram praticados diversos conceitos importantes, como:

- Estrutura de projetos com Next.js.
- Componentização utilizando React.
- Tipagem com TypeScript.
- Criação e utilização de Props.
- Organização de componentes.
- Utilização de CSS Modules.
- Renderização dinâmica utilizando `.map()`.
- Consumo de dados mockados.


---

# ⚡ Melhorias de Performance e Otimização

Este documento detalha as otimizações técnicas implementadas no projeto para garantir carregamento rápido, excelente pontuação no **PageSpeed Insights / Lighthouse** e melhor experiência de usuário (UX).


---

## 🛠️ O que foi feito:

- **Imagens Leves:** Troca para o componente `<Image />` do Next.js. As fotos são convertidas automaticamente para formatos leves (WebP) e carregam apenas quando o usuário rola a página.

- **Páginas Estáticas (`force-static`):** O site gera os arquivos HTML durante o build (com `generateStaticParams`), entregando páginas prontas e instantâneas via CDN na Vercel.

- **Código Enxuto:** Uso de `import type` do TypeScript para não mandar código inútil ao navegador, reduzindo o tamanho do projeto final.

- **Imports Limpos:** Organização dos arquivos usando o atalho `@/`, eliminando caminhos confusos (`../../`).

---

## 📊 Resultados:

- 📉 **Economia de ~2.8 MB** no carregamento das imagens.
- ⚡ **Abertura instantânea** das páginas sem travar a tela.
- 🎯 **Pontuação alta** nas métricas oficiais do Google (PageSpeed).
---

## 📊 Principais Resultados

- 📉 **Economia de Banda:** Redução drástica do peso total do carregamento (economia de ~2.8 MB em ativos de mídia).

- ⚡ **Tempo de Resposta:** Entregas estáticas instantâneas com baixo tempo de resposta de servidor (TTFB).

- 🎯 **Core Web Vitals:** Melhoria substancial nos indicadores de LCP (*Largest Contentful Paint*) e diminuição de blocos de renderização (*Render-blocking requests*).



## ▶️ Como executar o projeto

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Entre na pasta do projeto:

```bash
cd latun
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

Acesse:

```
http://localhost:3000
```

---

## 🎯 Objetivo

Este projeto foi desenvolvido com fins de estudo e portfólio, buscando consolidar conhecimentos em React, Next.js e TypeScript através da construção de uma interface moderna e organizada.

---

## 👨‍💻 Autor

Desenvolvido por **Renan Mezzacapa**.