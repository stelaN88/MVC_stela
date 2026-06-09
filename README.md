# MVC Stela

Aplicação web desenvolvida com Node.js seguindo o padrão de arquitetura MVC (Model-View-Controller), com suporte a autenticação de usuários e gerenciamento de produtos.

## Tecnologias Utilizadas

- [Node.js](https://nodejs.org/) — ambiente de execução JavaScript
- [Express](https://expressjs.com/) — framework web para Node.js
- [EJS](https://ejs.co/) — template engine para renderização das views
- [JWT](https://jwt.io/) — autenticação via token (middleware `auth.js`)


## Estrutura do Projeto

- `controllers/` — lógica de autenticação e gerenciamento de produtos
- `middlewares/` — proteção de rotas
- `models/` — modelos de usuário e produto
- `routes/` — definição das rotas
- `views/` — templates EJS das páginas
- `public/` — arquivos estáticos (CSS)
- `app.js` — ponto de entrada da aplicação
```

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 14 ou superior)
- npm (já incluído com o Node.js)

## Instalação

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/stelaN88/mvc-stela.git
cd mvc-stela
npm install
```

## Como Executar

```bash
node app.js
```

Acesse a aplicação em: [http://localhost:3000]

## Funcionalidades

- Autenticação de usuários (login e registro)
- Proteção de rotas com middleware
- Listagem de produtos
- Criação e edição de produtos
- Páginas institucionais (sobre e contato)

Stela Maruani Natus,2026
