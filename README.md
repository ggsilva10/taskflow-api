# 🚀 TaskFlow API

> API RESTful robusta para gerenciamento de tarefas, desenvolvida com Node.js, Fastify, Knex.js e PostgreSQL rodando via Docker. O sistema conta com autenticação JWT e criptografia de senhas.

---

## 📌 Sobre o Projeto

A **TaskFlow API** foi construída com foco em boas práticas de arquitetura Back-end, isolamento de ambiente com containers Docker, migrações de banco de dados e segurança da informação através de hashing de senhas e Tokens JWT stateless.

---

## 🛠️ Tecnologias Utilizadas

* **Runtime:** Node.js
* **Framework Web:** Fastify
* **Banco de Dados:** PostgreSQL
* **Query Builder & Migrations:** Knex.js
* **Containerização:** Docker & Docker Compose
* **Segurança & Autenticação:** Bcrypt & `@fastify/jwt`
* **Gerenciamento de Ambiente:** Dotenv

---

## 🔑 Principais Funcionalidades

- [x] **Cadastro de Usuários (`/signup`):** Validação de campos e e-mail único com criptografia de senha via `bcrypt`.
- [x] **Autenticação (`/login`):** Validação de credenciais e emissão de token JWT.
- [x] **Middleware de Autenticação (`preHandler`):** Proteção de rotas com verificação de assinatura do token JWT.
- [x] **CRUD Completo de Tarefas (`/tasks`):**
  - Criar tarefa (vinculada ao usuário autenticado).
  - Listar apenas as tarefas do próprio usuário logado.
  - Atualizar títulos, descrições e status (`pending`/`completed`).
  - Deletar tarefas com validação de propriedade.

---

## 🧱 Arquitetura & Workflow da Aplicação

```mermaid
graph TD
    Client[📱 Cliente / Frontend / cURL] -->|Requisição HTTP + JWT| Server[⚡ Fastify Web Server]
    
    subgraph Fastify App
        Server --> Auth[🛡️ Middleware de Autenticação]
        Auth -->|Token Válido| Controller[🧠 Controllers / Regras de Negócio]
    end

    Controller -->|Queries SQL| Knex[🔧 Knex.js - Query Builder]
    Knex -->|TCP 5432| DB[(🐘 PostgreSQL - Docker)]
```
## 🧠 Principais Aprendizados Técnicos

1. **Arquitetura em Camadas:** Separação clara entre Rotas, Controllers, Middlewares e Acesso a Dados (`db`), promovendo manutenibilidade do código.
2. **Segurança no Back-end:**
   * Nunca armazenar senhas em texto puro no banco (utilização do `bcrypt` com salt de 10 rodadas).
   * Estruturação de tokens *stateless* com JWT e segredos salvos em variáveis de ambiente (`.env`).
3. **Persistência de Dados com Migrations:**
   * Versionamento do schema do banco usando Knex.
   * Criação de tabelas relacionais com chaves estrangeiras (`user_id` apontando para `users.id` com `ON DELETE CASCADE`) e uso de UUIDs como chave primária.
4. **Infraestrutura com Docker:**
   * Subir e gerenciar instâncias de bancos de dados locais sem contaminar o sistema operacional host via `docker-compose.yml`.
5. **Ajustes de Ambiente e Debugging:**
   * Resolução de erros de rede de containers (`ECONNREFUSED`), mapeamento de portas locais e sintaxe específica do ecossistema Fastify.

---

## 🚀 Como Rodar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/ggsilva10/taskflow-api.git](https://github.com/ggsilva10/taskflow-api.git)
   cd taskflow-api
Instale as dependências:

Bash
npm install
Configure o arquivo de ambiente:
Copie o .env.example para .env:

Bash
cp .env.example .env
Suba o banco de dados via Docker:

Bash
sudo docker compose up -d
Execute as Migrations do Knex:

Bash
npx knex migrate:latest
Inicie o servidor de desenvolvimento:

Bash
npm run dev
A API estará rodando em http://localhost:3000.
