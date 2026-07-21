# INVENTORY.md — Inventário Técnico de Ativos do Sistema

Este documento analítico lista todos os ativos técnicos, rotas REST, componentes de backend, páginas frontend e tabelas de banco de dados do repositório **XP Diário**.

---

## 🛠️ 1. Inventário de Componentes de Backend

| Componente | Caminho do Arquivo | Função Principal |
| :--- | :--- | :--- |
| **Servidor HTTP** | [backend/server.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/server.js) | Inicialização do Express, middlewares, rotas estáticas e mapeamento `/api/*`. |
| **Conexão DB** | [backend/src/config/db.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/config/db.js) | Pool de conexões PostgreSQL (Neon Database) com suporte a SSL. |
| **Serviço Streak** | [backend/src/services/streakService.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/services/streakService.js) | Algoritmo de cálculo de dias consecutivos de estudo. |

---

## 📡 2. Inventário de Endpoints REST API

| Método | Rota HTTP | Arquivo Handler | Descrição |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/cadastro` | [cadastro.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/cadastro.js) | Registra novo usuário com hash bcrypt e emite JWT. |
| `POST` | `/api/login` | [login.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/login.js) | Autentica e-mail/senha com suporte a bloqueio temporário. |
| `GET` | `/api/materias` | [materias.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/materias.js) | Lista matérias ordenadas por ID. |
| `POST` | `/api/materias` | [materias.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/materias.js) | Cadastra nova matéria validando duplicações. |
| `PUT` | `/api/materias/:id` | [materias.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/materias.js) | Atualiza disciplina por ID. |
| `DELETE` | `/api/materias/:id` | [materias.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/materias.js) | Exclui disciplina por ID. |
| `GET` | `/api/metas` | [metas.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/metas.js) | Lista metas com `LEFT JOIN` na matéria. |
| `POST` | `/api/metas` | [metas.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/metas.js) | Cadastra nova meta periódica. |
| `PUT` | `/api/metas/:id` | [metas.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/metas.js) | Atualiza meta por ID. |
| `DELETE` | `/api/metas/:id` | [metas.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/metas.js) | Exclui meta por ID. |
| `GET` | `/api/atividades` | [atividades.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/atividades.js) | Lista histórico de sessões de estudo. |
| `POST` | `/api/atividades` | [atividades.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/atividades.js) | Registra sessão de estudo. |
| `GET` | `/api/streak` | [streak.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/streak.js) | Calcula e retorna sequência de dias ativos. |
| `GET` | `/api/progresso` | [progresso.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/progresso.js) | Consolida tempo estudado x metas ativas. |

---

## 🎨 3. Inventário de Telas e Arquivos Estáticos (Frontend)

| Página / Arquivo | Caminho | Função |
| :--- | :--- | :--- |
| **Login** | [backend/public/index.html](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/public/index.html) | Formulário de autenticação. |
| **Script Login** | [backend/public/login.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/public/login.js) | Lógica de submit e armazenamento do JWT. |
| **Dashboard** | [backend/public/app.html](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/public/app.html) | Painel com cards de streak e barra de progresso. |
| **Script Dashboard**| [backend/public/app.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/public/app.js) | Consumo paralelo de `/api/streak` e `/api/progresso`. |
| **Matérias** | [backend/public/materias.html](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/public/materias.html) | Interface de CRUD para disciplinas. |
| **Metas** | [backend/public/metas.html](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/public/metas.html) | Interface de CRUD para metas periódicas. |
| **Streak** | [backend/public/streak.html](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/public/streak.html) | Página isolada com detalhes do histórico de streak. |

---

## 🗄️ 4. Inventário de Tabelas do Banco de Dados

| Tabela | Script DDL | Colunas |
| :--- | :--- | :--- |
| `usuarios` | [002_create_usuarios.sql](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/sql/002_create_usuarios.sql) | `us_id`, `us_nome`, `us_email`, `us_senha_hash`, `us_tentativas_falhas`, `us_bloqueado_ate`, `us_criado_em` |
| `atividade` | [001_create_atividade.sql](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/sql/001_create_atividade.sql) | `at_id`, `at_disciplina`, `at_tempo_min`, `at_tarefas_concluidas`, `at_data`, `at_descricao`, `at_criado_em` |
| `disciplina` | *Script Ausente* (Verificado no código) | `di_id`, `di_disciplina`, `di_dificuldade`, `di_descricao`, `di_cor` |
| `meta` | *Script Ausente* (Verificado no código) | `me_id`, `me_tipo`, `me_tempo_min`, `me_data_inicio`, `me_disciplina` |

---

## Confidence

### Alta
- Todos os ativos, rotas, telas e schemas listados foram confirmados diretamente na inspeção do código-fonte.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Nenhuma. Inventário completo gerado por verificação física.
