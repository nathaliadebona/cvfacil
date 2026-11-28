# CVfácil 📄

CVfácil é um criador de currículos: a pessoa escolhe um modelo e uma cor, preenche os dados e vê o currículo se montar ao lado em tempo real. Depois pode salvar, abrir de novo para editar, duplicar para adaptar a outra vaga e baixar em PDF.

Pensado e construído como projeto de aprendizado, com foco nos fundamentos: HTML, CSS e JavaScript puro (sem frameworks) no front-end, e Node.js com Express guardando os dados em um banco SQLite no back-end.

## Demonstração

Este projeto precisa de um servidor Node, então não está publicado no GitHub Pages. Veja [Como rodar localmente](#como-rodar-localmente) para testar no seu computador.

## Funcionalidades

### Modelos e cores
- 3 modelos de currículo: Clássico, Faixa e Lateral
- 4 temas de cor: Petróleo, Mostarda, Grafite e Musgo
- Na página de modelos, o botão "Usar este modelo" abre o editor já com o modelo e a cor escolhidos (pela URL, por exemplo `editor.html?modelo=lateral&tema=musgo`), com validação dos valores

### Editor
- Pré-visualização que atualiza a cada letra digitada
- Dados pessoais, resumo, habilidades, idiomas, experiências e formações
- Habilidades e idiomas entram com o botão ou com Enter, e podem ser removidos
- Experiências e formações são grupos de campos que a pessoa adiciona e remove, criados a partir de um `<template>`
- Troca de modelo e de cor sem perder o que foi digitado
- Botão "Baixar PDF" que abre a impressão do navegador, com estilos de impressão em A4 que mostram só o currículo

### Salvar e abrir
- O botão "Salvar" cria o currículo na primeira vez e atualiza nas seguintes
- O editor abre um currículo salvo pelo `id` na URL (`editor.html?id=3`), preenchendo todos os campos, listas e grupos
- Se o `id` não existe, a pessoa recebe um aviso e volta para a lista de currículos

### Meus currículos
- Lista com nome, data da última edição, modelo e cor de cada currículo
- Editar, duplicar (o nome ganha "(cópia)") e apagar, com confirmação
- Busca por nome, sem diferenciar maiúsculas de minúsculas
- Ordenação por mais recentes ou por nome (A a Z), que respeita a busca

### Outras páginas
- Página inicial e uma página de dicas para um bom currículo, com antes e depois e checklist
- Página para entrar e criar conta, por enquanto só visual (veja o [Roadmap](#roadmap))

### Servidor
- Todas as rotas validam o que chega: o nome precisa ser um texto não vazio, o modelo e o tema precisam estar nas listas permitidas e os dados precisam ser um objeto
- O `id` da URL é conferido antes de qualquer consulta
- As consultas ao banco usam `?` no lugar dos valores (consultas parametrizadas), o que evita SQL injection
- Os textos vindos do banco entram na página com `textContent`, nunca com `innerHTML`, o que evita XSS
- O servidor só entrega a pasta `public/`: o código do servidor e o arquivo do banco ficam fora dela, então o navegador não consegue baixá-los

### Design e acessibilidade
- Layout responsivo (mobile e desktop), com unidades em `rem`
- Efeitos de hover só em dispositivos que têm hover
- Botões com `aria-label` quando têm só ícone, e labels ligadas aos campos

## Rotas da API

- `GET /api/ping`: confere se o servidor está de pé
- `GET /api/curriculos`: lista os currículos (sem os dados completos), do mais recente para o mais antigo
- `GET /api/curriculos/:id`: devolve um currículo completo
- `POST /api/curriculos`: cria um currículo
- `PUT /api/curriculos/:id`: atualiza um currículo
- `DELETE /api/curriculos/:id`: apaga um currículo
- `POST /api/curriculos/:id/duplicar`: cria uma cópia

## Tecnologias

- HTML5, CSS3 (Grid, Flexbox, media queries, `@media print`) e JavaScript puro (`fetch` com `async/await`, manipulação do DOM, `<template>`)
- [Node.js](https://nodejs.org/) com [Express](https://expressjs.com/) 5
- [SQLite](https://www.sqlite.org/) com [better-sqlite3](https://github.com/WiseLibs/better-sqlite3)

## Estrutura do projeto

```
server.js                  Servidor Express: rotas da API e validações
banco.js                   Conexão com o SQLite e criação da tabela
package.json               Dependências e o comando npm start
public/
  index.html               Página inicial
  modelos.html             Escolha de modelo e cor
  editor.html              Editor com pré-visualização
  meus-curriculos.html     Lista de currículos salvos
  dicas.html               Dicas para um bom currículo
  entrar.html              Entrar e criar conta (visual)
  css/                     Um arquivo por página, mais o style.css com o que é comum
  js/
    editor.js              Editor, salvar e abrir currículo
    meus-curriculos.js     Lista, busca, ordenação, duplicar e apagar
    modelos.js, entrar.js, menu.js
cvfacil.db                 Banco de dados (criado sozinho, não versionado)
```

## Como rodar localmente

1. Instale o [Node.js](https://nodejs.org/) (versão LTS).
2. Clone o repositório e abra a pasta no terminal.
3. Instale as dependências:
   ```
   npm install
   ```
4. Ligue o servidor:
   ```
   npm start
   ```
5. Abra `http://localhost:3000` no navegador.

O arquivo do banco (`cvfacil.db`) é criado automaticamente na primeira vez que o servidor liga, então não precisa configurar nada. Ele não vai para o Git, porque guarda os currículos de quem usa.

## Aviso

Por enquanto não existe login: quem acessa o servidor vê e edita todos os currículos salvos nele. Por isso o projeto serve para rodar no seu computador e não deve ser colocado no ar do jeito que está.

## Roadmap

Funcionalidades planejadas, ainda não implementadas:

- Contas de usuário: criar conta, entrar e sair, com senhas guardadas como hash e sessões
- Cada pessoa vendo só os próprios currículos
- Publicar o projeto em uma hospedagem que rode Node

---

Projeto de aprendizado, construído por [Nathalia](https://github.com/nathaliadebona).
