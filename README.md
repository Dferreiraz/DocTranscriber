# 📄 DocTranscriber

<p align="center">
  <strong>Aplicação Full Stack para upload, processamento e extração de texto de documentos PDF.</strong>
</p>

<p align="center">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" />
  <img alt="Express" src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" />
  <img alt="Docker" src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" />
  <img alt="Jest" src="https://img.shields.io/badge/Tested_with-Jest_%2B_Supertest-C21325?style=flat-square&logo=jest&logoColor=white" />
  <img alt="Licença MIT" src="https://img.shields.io/badge/Licen%C3%A7a-MIT-green?style=flat-square" />
  <img alt="Status" src="https://img.shields.io/badge/Status-MVP_conclu%C3%ADdo%2C_em_evolu%C3%A7%C3%A3o-yellow?style=flat-square" />
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-demonstração">Demonstração</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-arquitetura">Arquitetura</a> •
  <a href="#-como-executar">Como executar</a> •
  <a href="#-roadmap">Roadmap</a> •
  <a href="#-autor">Autor</a>
</p>

---

## 💻 Sobre o projeto

O **DocTranscriber** é uma aplicação web Full Stack que resolve um problema simples e recorrente: transformar o conteúdo de documentos PDF em texto pesquisável e em dados prontos para planilhas.

O usuário envia um PDF pela interface, o backend valida o arquivo, armazena o documento, extrai o texto e registra o resultado no banco. O conteúdo extraído pode ser lido na própria aplicação, o PDF original pode ser baixado novamente e todos os registros podem ser exportados para uma planilha `.xlsx`.

Principais características:

- **Extração automática de texto de arquivos PDF**, com preservação de acentuação e caracteres especiais (UTF-8).
- **Exportação de dados para XLSX** usando `exceljs`.
- **Arquitetura Full Stack desacoplada**: React no cliente, API REST em Express no servidor e PostgreSQL para persistência.
- **Empacotamento com Docker**: o frontend é compilado pelo Vite e servido pelo próprio Express, e o PostgreSQL sobe junto via Docker Compose.

---

## ⚙ Funcionalidades

### Upload e processamento

- [x] Envio de arquivos PDF por seleção ou arrastar e soltar
- [x] Validação de MIME type (somente `application/pdf`)
- [x] Limite de tamanho de upload de 10 MB
- [x] Extração automática de texto com `pdf-parse`
- [x] Preservação de acentuação e caracteres especiais (UTF-8)
- [x] Armazenamento do PDF em `backend/uploads/` e dos metadados no PostgreSQL
- [x] Controle de status do processamento (`processing` → `completed` / `failed`)
- [x] Tratamento de PDFs inválidos ou corrompidos (status `failed` e mensagem no registro)

### Gestão e visualização

- [x] Listagem de documentos em tabela com status e data
- [x] Visualização do conteúdo extraído em modal
- [x] Download do PDF original
- [x] Exclusão do registro de documento
- [x] Exportação de todos os documentos para XLSX
- [x] Paginação e filtro por status disponíveis na API REST
- [x] Atualização parcial de status/dados via API
- [x] Interface responsiva com Dark Mode

### Infraestrutura

- [x] API REST com Express
- [x] PostgreSQL como banco de dados relacional
- [x] Dockerfile com build do frontend e execução do backend
- [x] Orquestração da aplicação e do banco com Docker Compose
- [x] Testes automatizados com Jest e Supertest

### Planejadas

- [ ] Busca textual e controles de paginação/filtro na interface
- [ ] Remoção do arquivo físico ao excluir um documento
- [ ] Autenticação de usuários
- [ ] OCR para PDFs escaneados (somente imagem)
- [ ] GIF demonstrando o fluxo completo
- [ ] CI/CD com GitHub Actions

> A API aceita `page`, `limit` e `status` em `GET /api/documents`. A interface atual não expõe esses controles e carrega apenas a primeira página (10 itens) na listagem.

---

### 📸 Demonstração

**1. Backend — Boot limpo com Neon + logs de operação**

O servidor conecta ao PostgreSQL via `DATABASE_URL`, executa o `schema.sql` automaticamente e registra o ciclo CRUD completo (upload, listagem, exclusão):

![Terminal do backend conectando ao PostgreSQL e registrando operações](./assets/backend-terminal.png)

---

**2. Dashboard — Upload e gestão de documentos**

Interface com drag-and-drop, listagem de documentos, badges de status, ações (visualizar, baixar, excluir) e alternância de tema claro/escuro:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/dashboard-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/dashboard-light.png">
  <img alt="Dashboard do DocTranscriber com lista de documentos" src="./assets/dashboard-light.png" width="100%">
</picture>

---

**3. Extração de texto com UTF-8 preservado**

O diferencial do projeto: extração automática de texto de PDFs com **acentuação integralmente preservada** (`ç`, `ã`, `é`, `õ`, `à`), sem mojibake:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/texto-extraido-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/texto-extraido-light.png">
  <img alt="Modal de visualização do texto extraído com acentuação preservada" src="./assets/texto-extraido-light.png" width="100%">
</picture>

---

**4. Exportação para XLSX**

Todos os documentos processados podem ser exportados em planilha Excel com um clique:

<!-- TODO: adicionar print da exportação XLSX -->
---

## 🛠 Tecnologias

### Front-End

- **React 19** — construção da interface
- **Vite 8** — build tool e servidor de desenvolvimento
- **Tailwind CSS 4** — estilização
- **Axios** — comunicação HTTP com a API

### Back-End

- **Node.js** + **Express 5** — API REST
- **pg** — cliente PostgreSQL para Node.js
- **Multer** — upload e validação de arquivos
- **pdf-parse** (v2) — extração de texto de PDFs
- **ExcelJS** — geração de planilhas XLSX
- **dotenv** — variáveis de ambiente

### Banco de dados

- **PostgreSQL 15** (imagem `postgres:15-alpine` no Docker Compose)

### Infraestrutura e testes

- **Docker** e **Docker Compose**
- **Jest** + **Supertest**
- **Git** / **GitHub**

---

## 🏗 Arquitetura

O DocTranscriber é um monorepo com frontend e backend separados por pasta, mas servidos pelo mesmo processo Node em produção: o Express serve a build estática do Vite e a API em `/api`, o que dispensa configuração de CORS.

```text
┌──────────────────────────────┐
│          Navegador           │
│  React + Vite + Tailwind     │
└──────────────┬───────────────┘
               │ HTTP / JSON + Multipart
               ▼
┌──────────────────────────────┐
│          API REST            │
│      Node.js + Express       │
│                              │
│  logger → express.json() → rotas │
│  (sem CORS: same-origin)      │
│  rotas /api/health           │
│  rotas /api/documents        │
│  errorMiddleware (global)    │
└───────┬──────────────┬───────┘
        │              │
        │ Multer       │ pg (Pool)
        ▼              ▼
┌──────────────┐  ┌──────────────────┐
│  /uploads    │  │   PostgreSQL     │
│  PDFs        │  │   documents      │
└──────────────┘  └──────────────────┘
        │
        ▼
┌──────────────────────────────┐
│  pdf-parse → texto extraído  │
│  exceljs   → exportação XLSX │
└──────────────────────────────┘
```

### Fluxo principal

```text
Usuário
   ↓
Upload do PDF
   ↓
Multer (valida MIME + limite de 10 MB)
   ↓
Arquivo salvo em backend/uploads/
   ↓
Registro criado no PostgreSQL (status "processing")
   ↓
Extração de texto com pdf-parse
   ↓
Atualização do registro (status "completed" ou "failed")
   ↓
API REST → Front-End
   ↓
Visualização / Download / Exportação XLSX
```

### Responsabilidades

- **Frontend** (`frontend/`): interface, upload, listagem, modal de leitura, ações de download, exclusão e exportação. Em desenvolvimento roda no Vite (porta 5173) com proxy para a API; em produção é servido como estático pelo Express.
- **Backend** (`backend/`): API REST, validação de upload, extração de PDF, persistência e geração de XLSX.
- **Banco** (`database/schema.sql`): define a tabela `documents`, criada automaticamente na inicialização do servidor (`initDb`).
- **Docker** (`Dockerfile` + `docker-compose.yml`): build do frontend, execução do backend e serviço PostgreSQL com volume persistente.

### Decisões técnicas

O detalhamento completo está em [`docs/decisions.md`](docs/decisions.md). Resumo do que é comprovado pelo código atual:

| Decisão | Implementação real |
| :--- | :--- |
| API REST com Express | Rotas em `backend/src/routes/`, controllers em `backend/src/controllers/`. |
| PostgreSQL com `pg` | `Pool` configurado em `backend/src/database/db.js`; schema em `database/schema.sql`. |
| Multer para uploads | `diskStorage` em `backend/uploads/`, filtro de MIME e limite de 10 MB. |
| `pdf-parse` para extração | Classe `PDFParse` usada em `documentController.createDocument`. |
| `exceljs` para exportação | `Workbook` → `Worksheet` → `xlsx.write(res)` em `exportDocuments`. |
| Monorepo servido por um único processo | `express.static` da build do frontend + fallback SPA em `server.js`. |

---

## 📁 Estrutura do projeto

```text
DocTranscriber/
│
├── backend/
│   ├── src/
│   │   ├── controllers/     # Regras de cada endpoint
│   │   ├── database/        # Pool PostgreSQL e initDb
│   │   ├── middlewares/     # Logger, upload (Multer), tratamento de erros
│   │   ├── routes/          # Rotas /api/health e /api/documents
│   │   └── server.js        # Ponto de entrada do Express
│   ├── tests/               # Jest + Supertest
│   ├── uploads/             # PDFs enviados (não versionados)
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/      # Header, UploadArea, DocumentList, StatusBadge
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js       # Proxy de /api para localhost:3000 em dev
│   └── package.json
│
├── database/
│   └── schema.sql           # Tabela documents (PostgreSQL)
│
├── docs/                    # Branding, arquitetura, API, banco, decisões, roadmap
├── assets/                  # Screenshots da aplicação
├── Dockerfile
├── docker-compose.yml
├── LICENSE
└── README.md
```

---

## 🚀 Como executar

### Pré-requisitos

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 22 ou superior (o Dockerfile usa `node:22-alpine`)
- [npm](https://www.npmjs.com/)
- [PostgreSQL](https://www.postgresql.org/) 15+ **ou** [Docker](https://www.docker.com/) com Docker Compose

```bash
git clone https://github.com/Dferreiraz/DocTranscriber.git
cd DocTranscriber
```

---

### Opção 1 — Com Docker

> ⚠️ As instruções de Docker foram escritas para ambiente Linux; em Windows sem WSL2, use o fluxo manual (backend + frontend separados) com PostgreSQL local ou Neon. O Docker não pôde ser validado neste ambiente.

O `docker-compose.yml` sobe dois serviços: `app` (backend + frontend compilado) e `db` (PostgreSQL 15).

**Existem dois contextos de variáveis de ambiente:**

1. **`.env` na raiz** — lido pelo próprio Docker Compose para substituir `${DB_USER}`, `${DB_PASSWORD}` e `${DB_NAME}` na configuração do serviço `db`:

   ```env
   DB_USER=postgres
   DB_PASSWORD=postgres
   DB_NAME=doctranscriber
   ```

2. **`backend/.env`** — carregado pelo serviço `app` via `env_file`. Dentro do container, o banco é acessível pelo host `db`:

   ```env
   PORT=3000
   NODE_ENV=development
   DATABASE_URL=postgresql://postgres:postgres@db:5432/doctranscriber
   ```

   O PostgreSQL do Compose não usa SSL, por isso não há `sslmode` na URL.

3. **Suba os serviços:**

   ```bash
   docker compose up -d --build
   ```

4. **Acesse:** [http://localhost:3000](http://localhost:3000)

5. **Acompanhe ou encerre:**

   ```bash
   docker compose logs -f
   docker compose down
   ```

> Os PDFs enviados ficam no volume bind `./backend/uploads` e os dados do banco no volume nomeado `postgres_data`.

> ⚠️ O serviço `db` expõe a porta `5432` no host; se já houver um PostgreSQL local rodando, haverá conflito de porta.

> 💡 O Compose ainda usa variáveis `DB_*` para o serviço `db` e `DATABASE_URL` para o app. Uma unificação futura (por exemplo, `env_file` também no `db`) simplificaria a configuração, mas não foi feita nesta etapa.

---

### Opção 2 — Sem Docker

1. **Instale as dependências:**

   ```bash
   npm install --prefix backend
   npm install --prefix frontend
   ```

2. **Crie o banco no PostgreSQL:**

   ```sql
   CREATE DATABASE doctranscriber;
   ```

   A tabela `documents` é criada automaticamente na inicialização do backend, a partir de `database/schema.sql`.

3. **Configure `backend/.env`:**

   ```env
   PORT=3000
   NODE_ENV=development
   DATABASE_URL=postgresql://postgres:sua_senha@localhost:5432/doctranscriber
   ```

   Para serviços gerenciados, use a connection string do provedor com `?sslmode=verify-full`.

4. **Inicie o backend:**

   ```bash
   npm start --prefix backend
   ```

   A API estará em [http://localhost:3000](http://localhost:3000).

5. **Inicie o frontend (outro terminal):**

   ```bash
   npm run dev --prefix frontend
   ```

   A interface estará em [http://localhost:5173](http://localhost:5173), com proxy de `/api` para a porta 3000.

---

## 🔐 Variáveis de ambiente

As variáveis estão documentadas em [`backend/.env.example`](backend/.env.example). Nunca versione o `.env` real.

| Variável | Obrigatória | Descrição |
| :--- | :---: | :--- |
| `PORT` | não | Porta do servidor Express (padrão `3000`). |
| `NODE_ENV` | não | Ambiente (`development` expõe mensagens de erro nas respostas 500). |
| `DATABASE_URL` | sim | Connection string do PostgreSQL. O SSL é habilitado pelo `sslmode` da própria URL: use `?sslmode=verify-full` em serviços gerenciados (Neon, Supabase, Render); omita para PostgreSQL local/Docker sem SSL. Não existe mais variável `DB_SSL`. |

O frontend **não usa variáveis de ambiente**: as requisições usam URLs relativas (`/api/...`) e o proxy do Vite em desenvolvimento.

---

## 📚 Documentação

- [Arquitetura](docs/architecture.md)
- [API REST](docs/api.md)
- [Banco de dados](docs/database.md)
- [Decisões técnicas (ADR)](docs/decisions.md)
- [Roadmap](docs/roadmap.md)
- [Branding](docs/branding.md)

---

## ⚠️ Limitações conhecidas

- A interface carrega apenas a primeira página da API (10 documentos) e não expõe busca, paginação ou filtro por status.
- A exclusão remove o registro do banco, mas não apaga o PDF de `backend/uploads/`.
- SSL é configurado via `sslmode` na `DATABASE_URL` (recomendado: `verify-full` para serviços gerenciados como Neon).
- Não há autenticação de usuários nem rate limiting; `/uploads` é servido publicamente (adequado para projeto de portfólio, não para produção).
- Os testes de integração dependem de um PostgreSQL em execução e gravam arquivos em `backend/uploads/`.

---

## 🗺 Roadmap

- [x] Upload e validação de PDFs
- [x] Extração de texto
- [x] Persistência em PostgreSQL
- [x] Exportação XLSX
- [x] Docker e Docker Compose
- [x] Testes automatizados (Jest + Supertest)
- [x] Dark Mode e interface responsiva
- [x] Correção do bug de extração (`utf8Middleware` corrompia uploads binários)
- [ ] GIF demonstrando o fluxo completo
- [ ] Print da exportação XLSX
- [ ] CI/CD com GitHub Actions
- [ ] Autenticação de usuários
- [ ] OCR para PDFs escaneados
- [ ] Busca, paginação e filtros na interface
- [ ] Limpeza do arquivo físico ao excluir um documento
- [ ] Testes isolados com banco dedicado

---

## 📌 Status

**MVP concluído, com próximas iterações planejadas.**

O fluxo principal (upload → extração → visualização → download → exportação XLSX) está implementado, assim como a persistência em PostgreSQL e o ambiente Docker. As pendências estão listadas no [roadmap](#-roadmap) e na seção de limitações conhecidas abaixo.

---

## 🦸 Autor

**Davi Ferreira**

<a href="https://www.linkedin.com/in/davirobertoferreira/">LinkedIn</a>

---

## 📄 Licença

Distribuído sob a licença **MIT**. Consulte [LICENSE](LICENSE) para mais detalhes.

---

Feito por **Davi Ferreira** 👋🏽
