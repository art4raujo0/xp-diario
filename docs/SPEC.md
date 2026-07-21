# SPEC.md — Especificação de Requisitos e Contrato de APIs REST

Este documento especifica os Requisitos Funcionais (RF), Requisitos Não-Funcionais (RNF) e o contrato completo das APIs REST do projeto **XP Diário**.

---

## 🎯 Requisitos Funcionais (RF)

| ID | Descrição | Implementação / Rota |
| :--- | :--- | :--- |
| **RF-001** | Permitir cadastro de usuários com e-mail único, nome e senha. | `POST /api/cadastro` em [cadastro.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/cadastro.js) |
| **RF-002** | Autenticar usuários e emitir token JWT de 24h. | `POST /api/login` em [login.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/login.js) |
| **RF-003** | Bloquear temporariamente a conta (15 min) após 5 tentativas de login consecutivas incorretas. | `POST /api/login` em [login.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/login.js) |
| **RF-004** | Permitir CRUD completo de disciplinas de estudo (nome, dificuldade, descrição e cor). | `GET, POST, PUT, DELETE /api/materias` em [materias.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/materias.js) |
| **RF-005** | Bloquear o cadastro de matérias duplicadas (normalizadas por nome). | `POST /api/materias` em [materias.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/materias.js) |
| **RF-006** | Permitir CRUD completo de metas periódicas (diária, semanal, mensal) vinculadas a uma disciplina. | `GET, POST, PUT, DELETE /api/metas` em [metas.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/metas.js) |
| **RF-007** | Registrar sessões de atividade de estudo (disciplina, tempo em min, tarefas concluídas, data e descrição). | `GET, POST /api/atividades` em [atividades.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/atividades.js) |
| **RF-008** | Calcular e retornar a sequência de dias consecutivos com estudo (*streak*). | `GET /api/streak` em [streak.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/streak.js) |
| **RF-009** | Calcular e consolidar o percentual de progresso das metas ativas versus atividades registradas. | `GET /api/progresso` em [progresso.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/progresso.js) |

---

## ⚡ Requisitos Não-Funcionais (RNF)

| ID | Descrição | Status / Observação |
| :--- | :--- | :--- |
| **RNF-001** | As senhas dos usuários devem ser armazenadas utilizando hash seguro `bcrypt` (fator de custo 10). | ✅ Implementado em `cadastro.js` |
| **RNF-002** | O banco de dados PostgreSQL deve utilizar pool de conexões (`pg.Pool`) com SSL ativado para nuvem Neon DB. | ✅ Implementado em `db.js` |
| **RNF-003** | As chamadas de API devem aceitar e responder no formato JSON. | ✅ Implementado no Express (`express.json()`) |
| **RNF-004** | **Segurança de APIs**: Todas as rotas privadas devem ser protegidas por verificação de token JWT. | 🚨 **Não Implementado** (Gravado no `AUDIT.md`) |

---

## 📑 Contrato Completo das APIs REST

### 1. Autenticação e Usuários

#### `POST /api/cadastro`
- **Descrição**: Realiza o cadastro de um novo usuário.
- **Corpo da Requisição (JSON)**:
  ```json
  {
    "nome": "João Silva",
    "email": "joao@email.com",
    "senha": "senhaSegura123",
    "confirmarSenha": "senhaSegura123"
  }
  ```
- **Respostas**:
  - `201 Created`: `{ "mensagem": "Conta criada com sucesso.", "token": "<jwt>", "usuario": { "us_id": 1, "us_nome": "João Silva", "us_email": "joao@email.com" } }`
  - `400 Bad Request`: `{ "erro": "Todos os campos são obrigatórios." }` / formato inválido de e-mail / senha < 6 caracteres.
  - `409 Conflict`: `{ "erro": "E-mail já cadastrado." }`

#### `POST /api/login`
- **Descrição**: Autentica um usuário existente e retorna o JWT.
- **Corpo da Requisição (JSON)**:
  ```json
  {
    "email": "joao@email.com",
    "senha": "senhaSegura123"
  }
  ```
- **Respostas**:
  - `200 OK`: `{ "mensagem": "Login realizado com sucesso!", "token": "<jwt>" }`
  - `401 Unauthorized`: `{ "erro": "Credenciais inválidas." }`
  - `403 Forbidden`: `{ "erro": "Conta bloqueada por múltiplas tentativas. Tente novamente em X minutos." }`

---

### 2. Disciplinas / Matérias

#### `GET /api/materias`
- **Descrição**: Retorna todas as disciplinas ordenadas por ID.
- **Resposta `200 OK`**: Array de disciplinas `[ { "di_id": 1, "di_disciplina": "Matemática", "di_dificuldade": "media", "di_descricao": "Álgebra", "di_cor": "#6a49f2" } ]`.

#### `POST /api/materias`
- **Descrição**: Cadastra uma nova matéria.
- **Corpo da Requisição (JSON)**:
  ```json
  {
    "di_disciplina": "Física",
    "di_dificuldade": "dificil",
    "di_descricao": "Mecânica Quântica",
    "di_cor": "#ff0000"
  }
  ```
- **Respostas**:
  - `201 Created`: Objeto da disciplina criada.
  - `400 Bad Request`: `{ "erro": "Nome da matéria é obrigatório" }`.
  - `409 Conflict`: `{ "erro": "Matéria já cadastrada" }`.

#### `PUT /api/materias/:id`
- **Descrição**: Atualiza dados de uma matéria existente.
- **Respostas**: `200 OK` com a matéria atualizada ou `404 Not Found` se não existir.

#### `DELETE /api/materias/:id`
- **Descrição**: Remove uma matéria.
- **Respostas**: `200 OK` com a matéria removida ou `404 Not Found`.

---

### 3. Metas de Estudo

#### `GET /api/metas`
- **Descrição**: Retorna a lista de metas cadastradas com os dados da disciplina associada (`LEFT JOIN disciplina`).

#### `POST /api/metas`
- **Corpo da Requisição (JSON)**:
  ```json
  {
    "me_tipo": "diaria",
    "me_tempo_min": 60,
    "me_disciplina": 1,
    "me_data_inicio": "2026-07-20"
  }
  ```
- **Respostas**: `201 Created` ou `400 Bad Request` se dados forem inválidos.

#### `PUT /api/metas/:id` e `DELETE /api/metas/:id`
- Atualiza ou remove uma meta por ID.

---

### 4. Atividades de Estudo

#### `GET /api/atividades`
- **Descrição**: Retorna o histórico de atividades ordenado por data descendente.

#### `POST /api/atividades`
- **Corpo da Requisição (JSON)**:
  ```json
  {
    "at_disciplina": 1,
    "at_tempo_min": 45,
    "at_tarefas_concluidas": 3,
    "at_data": "2026-07-21",
    "at_descricao": "Exercícios de Álgebra"
  }
  ```

---

### 5. Indicadores do Dashboard

#### `GET /api/streak`
- **Descrição**: Retorna a sequência atual de dias consecutivos com estudo registrado.
- **Resposta `200 OK`**:
  ```json
  {
    "streak": 3,
    "total_registros": 10,
    "dias_registrados": ["2026-07-19", "2026-07-20", "2026-07-21"]
  }
  ```
- *Nota de auditoria*: Retorna `{ "error": "..." }` em caso de exceção HTTP 500 (**inconsistência de idioma registrada**).

#### `GET /api/progresso`
- **Descrição**: Retorna a consolidação do progresso das metas ativas versus tempo estudado nas atividades.
- **Resposta `200 OK`**: Objeto estruturado contendo `possuiMetas`, `mensagem`, `resumo` (totais de tempo, tarefas e percentual) e o array detalhado `metas`.

---

## Confidence

### Alta
- Todas as rotas, payloads, validações e retornos HTTP documentados foram extraídos e validados diretamente nos arquivos de código-fonte em `backend/src/routes/*.js`.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Unificação das respostas de erro entre `streak.js` (`error`) e as demais rotas (`erro`).
