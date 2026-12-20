# 🗄️ DocTranscriber — Banco de Dados

## Visão Geral

O DocTranscriber utiliza o **PostgreSQL** como banco de dados relacional, acessado pelo backend através da biblioteca `pg` (Pool de conexões).

A arquitetura do banco é simples e direta: uma única tabela (`documents`) concentra os metadados do arquivo e o texto extraído do PDF. O schema fica versionado em [`database/schema.sql`](../database/schema.sql) e é aplicado automaticamente na inicialização do servidor pela função `initDb()`.

---

## Schema (Tabela `documents`)

```sql
CREATE TABLE IF NOT EXISTS documents (
    id SERIAL PRIMARY KEY,
    filename TEXT NOT NULL,
    filepath TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    extracted_data TEXT,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
)
```

| Coluna | Tipo | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id` | `SERIAL` | PRIMARY KEY | Identificador único e sequencial do documento. |
| `filename` | `TEXT` | NOT NULL | Nome original do PDF enviado pelo usuário. |
| `filepath` | `TEXT` | NOT NULL | Caminho do arquivo salvo no servidor. |
| `status` | `TEXT` | NOT NULL, DEFAULT `'pending'` | Estado atual do processamento. |
| `extracted_data` | `TEXT` | NULL | Texto extraído do PDF. |
| `created_at` | `TIMESTAMPTZ` | DEFAULT `CURRENT_TIMESTAMP` | Data e hora de criação do registro. |

---

## Fluxo de Status (`status`)

1. **`pending`** (valor padrão do schema): registro criado, mas processamento ainda não iniciado.
2. **`processing`**: o upload foi recebido e o texto está sendo extraído. O controller grava este status ao inserir o registro.
3. **`completed`**: a extração terminou com sucesso e `extracted_data` foi populado.
4. **`failed`**: ocorreu um erro ao ler o PDF (arquivo corrompido, inválido ou protegido).

> Se o PDF for válido mas não tiver texto (por exemplo, apenas imagens), o registro fica `completed` com a mensagem "Nenhum texto extraído (PDF pode ser apenas imagens).".

> No fluxo atual de upload o registro é inserido diretamente como `processing` e atualizado para `completed` ou `failed` ao final da extração. O valor `pending` permanece disponível no schema para atualizações via `PUT /api/documents/:id`.

---

## Decisões de Modelagem

### 1. Tabela única vs. relacionamento 1:N

Em vez de criar uma tabela separada para os dados extraídos, o texto é armazenado diretamente na coluna `extracted_data`.

- **Motivo:** simplifica as queries, reduz a complexidade do schema e atende ao escopo atual, em que cada documento gera um único bloco de texto de saída.

### 2. `SERIAL` como chave primária

O `id` é gerado automaticamente pelo PostgreSQL.

- **Motivo:** garante unicidade, evita colisões e mantém URLs da API simples e previsíveis (ex.: `/api/documents/1`).

### 3. Datas com `TIMESTAMPTZ`

`created_at` usa o tipo nativo `TIMESTAMPTZ` com `CURRENT_TIMESTAMP`.

- **Motivo:** o PostgreSQL possui tipo de data/hora nativo com fuso horário, evitando conversões manuais e garantindo ordenação correta (`ORDER BY created_at DESC`).

### 4. Inicialização idempotente

`CREATE TABLE IF NOT EXISTS` permite rodar o schema em toda subida do servidor sem recriar ou apagar dados existentes.

---

## Operações realizadas pela API

| Operação | SQL |
| :--- | :--- |
| Listar (paginado, filtro opcional) | `SELECT * FROM documents [WHERE status = $1] ORDER BY created_at DESC LIMIT $n OFFSET $m` |
| Buscar por ID / download | `SELECT * FROM documents WHERE id = $1` |
| Criar | `INSERT INTO documents (...) VALUES (...) RETURNING id` |
| Atualizar | `UPDATE documents SET status = $1, extracted_data = $2 WHERE id = $3` |
| Excluir | `DELETE FROM documents WHERE id = $1` |
| Exportar XLSX | `SELECT * FROM documents ORDER BY created_at DESC` |

Todas as queries usam parâmetros (`$1`, `$2`, ...), evitando concatenação de valores na SQL.
