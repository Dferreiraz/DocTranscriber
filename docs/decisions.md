# 🧠 DocTranscriber — Decisões Técnicas (ADR)

Este documento registra as decisões de arquitetura e tecnologia tomadas durante o desenvolvimento do projeto.

---

## ADR-001 — Backend

### Decisão
Utilizar Node.js com o framework Express.

### Motivo
O objetivo do projeto é dominar o desenvolvimento backend utilizando JavaScript/TypeScript. O Express é o padrão da indústria, leve e flexível para construção de APIs REST.

### Data
12/08/2026

---

## ADR-002 — Frontend

### Decisão
Utilizar React com Vite e Tailwind CSS.

### Motivo
React permite a criação de interfaces reativas e componentizadas. O Vite oferece uma experiência de desenvolvimento (DX) extremamente rápida. O Tailwind CSS foi escolhido para garantir responsividade, consistência visual e agilidade, eliminando a necessidade de arquivos CSS externos complexos.

### Data
08/09/2026

---

## ADR-003 — API

### Decisão
Utilizar arquitetura RESTful.

### Motivo
Permite uma separação clara de responsabilidades entre frontend e backend, facilitando a manutenção, a escalabilidade e a padronização das comunicações via HTTP (métodos GET, POST, PUT, DELETE).

### Data
12/08/2026

---

## ADR-004 — Banco de Dados

### Decisão
Utilizar SQLite com a biblioteca `better-sqlite3`.

### Motivo
Para um MVP e projeto de portfólio, o SQLite oferece zero configuração de servidor, alta performance em operações de leitura/escrita síncrona e facilidade extrema de deploy. O `better-sqlite3` foi escolhido sobre o `sqlite3` tradicional por ser significativamente mais rápido e ter uma API mais moderna e segura contra SQL Injection.

### Data
31/08/2026

### Status
**Substituída pela [ADR-008](#adr-008--migração-para-postgresql).**

---

## ADR-005 — Processamento de PDF

### Decisão
Utilizar a biblioteca `pdf-parse` no backend.

### Motivo
Permite extrair texto de arquivos PDF de forma assíncrona e eficiente diretamente no ambiente Node.js, sem a necessidade de depender de serviços externos de OCR ou binários pesados do sistema operacional. O texto extraído é salvo diretamente na coluna `extracted_data` do banco.

### Data
08/09/2026

---

## ADR-006 — Exportação de Dados

### Decisão
Utilizar a biblioteca `exceljs` para gerar arquivos no formato `.xlsx`.

### Motivo
É um formato amplamente utilizado no mundo corporativo para dados tabulares. O `exceljs` permite a criação de planilhas formatadas e estruturadas diretamente a partir dos dados do banco, oferecendo uma experiência de download profissional ao usuário.

### Data
09/09/2026

---

## ADR-007 — Deploy e Infraestrutura

### Decisão
Utilizar o Render como plataforma de hospedagem (Web Service).

### Motivo
O Render permite hospedar aplicações Node.js gratuitamente, suporta comandos de build personalizados (necessários para compilar o frontend com Vite antes de iniciar o servidor) e serve os arquivos estáticos do frontend diretamente através do backend, simplificando a arquitetura para um único serviço.

### Data
08/09/2026

---

## ADR-008 — Migração para PostgreSQL

### Decisão
Migrar a persistência de SQLite (`better-sqlite3`) para PostgreSQL, utilizando o driver `pg` com um Pool de conexões e schema versionado em `database/schema.sql`.

### Motivo
O SQLite não atende bem a ambientes de produção com múltiplas instâncias e concorrência de escrita. O PostgreSQL é um banco relacional robusto, amplamente suportado por serviços gerenciados (Neon, Supabase, Render), e permite manter o schema em SQL explícito. O texto extraído continua armazenado na coluna `extracted_data`, preservando o modelo de tabela única.

### Consequências
- A tabela passa a usar `SERIAL` como chave primária e `TIMESTAMPTZ` para datas.
- A aplicação usa uma connection string única em `DATABASE_URL`.
- A dependência `better-sqlite3` foi removida do `backend/package.json`, pois não é mais usada pelo código.

### Data
Registrada em 20/12/2026 (documentação retroativa da migração).

---

## ADR-009 — Containerização com Docker

### Decisão
Empacotar a aplicação com Dockerfile e orquestrar aplicação + banco com Docker Compose.

### Motivo
O Dockerfile compila o frontend com Vite e executa o backend Node, enquanto o Compose sobe o PostgreSQL com volume persistente e healthcheck. Isso padroniza o ambiente de execução e facilita reproduzir o projeto localmente.

### Data
Registrada em 20/12/2026 (documentação retroativa).

---

## ADR-010 — Testes Automatizados

### Decisão
Utilizar Jest e Supertest para testes de API.

### Motivo
Supertest permite exercitar o app Express sem abrir uma porta real, e o Jest oferece uma suíte simples de asserções e execução. Os testes atuais cobrem health check e o ciclo de documentos (listagem, upload, rejeição de não-PDF e exclusão).

### Limitação conhecida
Os testes de documentos dependem de um PostgreSQL acessível com as variáveis de ambiente configuradas e gravam o PDF de teste em `backend/uploads/`.

### Data
Registrada em 20/12/2026 (documentação retroativa).

---

## ADR-011 — Connection string única, SSL via sslmode e remoção do utf8Middleware

### Decisão
1. Configurar o PostgreSQL por uma única `DATABASE_URL`, com o SSL definido pelo `sslmode` da própria URL (`verify-full` em serviços gerenciados).
2. Remover o `utf8Middleware`, que chamava `req.setEncoding('utf8')` em requisições multipart.

### Motivo
- A connection string única é o padrão dos provedores gerenciados (Neon, Supabase, Render) e elimina a combinação de variáveis `DB_*` com `DB_SSL`.
- `sslmode=verify-full` valida o certificado do servidor, em vez de desabilitar a verificação (`rejectUnauthorized: false`).
- `req.setEncoding('utf8')` fazia o Multer gravar o binário do PDF como texto re-codificado em UTF-8, substituindo bytes inválidos por `U+FFFD`. O PDF chegava corrompido ao `pdf-parse`, que retornava apenas marcadores de página (`-- 1 of 1 --`) com status `completed`.

### Consequências
- A configuração do banco no backend passa a ser apenas `DATABASE_URL` (sem `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` ou `DB_SSL`).
- O serviço `db` do Docker Compose ainda usa `DB_*` para inicializar o PostgreSQL; são contextos diferentes (Compose vs. aplicação).
- Uploads binários voltam a ser preservados; PDFs já corrompidos precisam ser reenviados.

### Data
Registrada em 20/12/2026.