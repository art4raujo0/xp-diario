# MEMORY.md — Conhecimento Permanente e Fatos Verificados

Este arquivo armazena o conhecimento permanente do projeto **XP Diário**. Todas as informações registradas neste documento foram extraídas e confirmadas a partir da auditoria técnica do código-fonte ([.meta/AUDIT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/AUDIT.md)).

---

## 📌 Fatos Técnicos Verificados

### 1. Ponto de Entrada e Servidor
- O servidor é iniciado via [backend/server.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/server.js).
- O arquivo [backend/package.json](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/package.json) lista `"main": "index.js"` (**divergência factual auditada**).
- A porta padrão de execução é `3000` (`process.env.PORT || 3000`).

### 2. Dependências de Produção Confirmadas
- `express` v5.2.1
- `pg` v8.20.0
- `jsonwebtoken` v9.0.3
- `bcrypt` v6.0.0
- `dayjs` v1.11.20
- `dotenv` v17.4.2
- `cors` v2.8.6

### 3. Banco de Dados PostgreSQL (Neon DB)
- Gerenciado via `Pool` de conexões nativo do `pg` em [backend/src/config/db.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/config/db.js).
- **Vulnerabilidade conhecida**: `db.js` contém uma string fallback com credenciais em texto claro (**hardcoded secret**).

### 4. Schemas das Tabelas Verificados

#### Tabela `usuarios`
- Script de criação: [backend/sql/002_create_usuarios.sql](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/sql/002_create_usuarios.sql)
- Colunas: `us_id` (PK, SERIAL), `us_nome` (VARCHAR 120), `us_email` (VARCHAR 255, UNIQUE), `us_senha_hash` (VARCHAR 255), `us_tentativas_falhas` (INT, DEFAULT 0), `us_bloqueado_ate` (TIMESTAMP), `us_criado_em` (TIMESTAMP).

#### Tabela `atividade`
- Script de criação: [backend/sql/001_create_atividade.sql](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/sql/001_create_atividade.sql)
- Colunas: `at_id` (PK, SERIAL), `at_disciplina` (INT, FK -> disciplina), `at_tempo_min` (INT, >0), `at_tarefas_concluidas` (INT, >=0), `at_data` (DATE, DEFAULT CURRENT_DATE), `at_descricao` (VARCHAR 255), `at_criado_em` (TIMESTAMP).

#### Tabela `disciplina` (**Schema Verificado via Código em `materias.js`**)
- Colunas consumidas: `di_id` (PK, SERIAL), `di_disciplina` (VARCHAR), `di_dificuldade` (VARCHAR), `di_descricao` (TEXT), `di_cor` (VARCHAR).
- *Nota: Script SQL DDL ausente em `backend/sql/`.*

#### Tabela `meta` (**Schema Verificado via Código em `metas.js`**)
- Colunas consumidas: `me_id` (PK, SERIAL), `me_tipo` (VARCHAR), `me_tempo_min` (INT), `me_data_inicio` (DATE), `me_disciplina` (INT, FK -> disciplina).
- *Nota: Script SQL DDL ausente em `backend/sql/`.*

---

## 🔒 Estado Atual de Autenticação e Segurança

- Os tokens JWT gerados no cadastro (`/api/cadastro`) e no login (`/api/login`) expiram em 24h.
- O frontend salva o token no `localStorage` sob a chave `xp_diario_token`.
- **Fato Auditado**: **Não existe middleware no backend para validar o token JWT nas rotas ativas**. Todos os recursos REST aceitam requisições anônimas e operam em escopo global sem filtro por usuário (`us_id`).

---

## 📁 Mapa do Repositório

- **Frontend Estático**: [backend/public/](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/public/)
  - `index.html` (Login)
  - `app.html` e `app.js` (Dashboard)
  - `materias.html` (Gestão de Matérias)
  - `metas.html` (Gestão de Metas)
  - `streak.html` (Visualização isolada do Streak)
- **Rotas Backend**: [backend/src/routes/](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/)
  - `atividades.js`, `cadastro.js`, `login.js`, `materias.js`, `metas.js`, `progresso.js`, `streak.js`.
- **Serviços Backend**: [backend/src/services/streakService.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/services/streakService.js).

---

## Confidence

### Alta
- Fatos extraídos dos scripts SQL e arquivos de código-fonte verificados na auditoria.

### Média
- Schemas das tabelas `disciplina` e `meta` reconstituídos a partir dos campos utilizados nas rotas SQL em `materias.js` e `metas.js`.

### Baixa
- N/A

---

## Validação Humana Necessária
- Criação e validação dos scripts DDL oficiais para `disciplina` e `meta` na pasta `backend/sql/`.
