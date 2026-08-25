# XP Diário — Sistema de Acompanhamento e Gamificação de Estudos

O **XP Diário** é uma aplicação web desenvolvida para auxiliar estudantes no acompanhamento, planejamento e gamificação de suas rotinas de estudo. Através de um painel consolidado (*Dashboard*), o sistema monitora a sequência de dias estudados (*streak*), o progresso de metas periódicas, cadastro de matérias, tarefas, cronogramas de estudo, relatórios, conquistas desbloqueáveis e perfis de usuário.

---

## 🎯 Objetivo do Projeto

Proporcionar uma experiência visual, simples e gamificada para que o estudante mantenha a consistência nos estudos, visualizando a evolução por pontos, níveis e metas diárias/semanais.

---

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js**: Ambiente de execução (CommonJS).
- **Express.js (v5.2.1)**: API REST e servidor de arquivos estáticos (`backend/server.js`).
- **PostgreSQL (Neon Serverless)**: Banco de dados relacional com migrações automáticas (`backend/src/config/migrar.js`).
- **`pg` (v8.20.0)**: Driver nativo do PostgreSQL.
- **`jsonwebtoken` (v9.0.3)** e **`bcrypt` (v6.0.0)**: Autenticação JWT e hash de senhas.
- **`dayjs` (v1.11.20)**: Manipulação de datas e cálculo de *streak*.
- **`node-cron` (v3.0.3)**, **`nodemailer` (v8.0.7)**, **`resend` (v6.12.3)**: Agendamento e envio de notificações.

### Frontend
- **HTML5 & Vanilla JavaScript (ES6+)**: Interface desacoplada localizada na pasta [`frontend/`](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/frontend/).
- **Bootstrap 5.3 (via CDN)** e **FontAwesome 6.0 (via CDN)**: Estilização responsiva.

---

## 💻 Instalação e Execução

### Pré-requisitos
- **Node.js** (v18 ou superior).
- Instância do **PostgreSQL** (ou conta na nuvem Neon DB).

### Passos de Execução Local

1. Instale as dependências na pasta `backend/`:
   ```bash
   cd backend
   npm install
   ```

2. Configure o arquivo `backend/.env`:
   ```env
   DATABASE_URL=postgresql://usuario:senha@host:5432/nomedobanco?sslmode=require
   JWT_SECRET=sua_chave_secreta_aqui
   ```

3. Inicie o servidor (as migrações SQL serão executadas automaticamente no boot):
   ```bash
   npm start
   ```

4. Acesse no navegador:
   - Login: `http://localhost:3000/`
   - Dashboard: `http://localhost:3000/app`

---

## 📡 Endpoints Principais da API REST

- `POST /api/login` — Autenticação e emissão de JWT
- `POST /api/cadastro` — Cadastro de usuário
- `GET|POST|PUT|DELETE /api/materias` — Gestão de matérias
- `GET|POST|PUT|DELETE /api/metas` — Gestão de metas (autenticado)
- `GET|POST /api/atividades` — Registro de sessões de estudo (autenticado)
- `GET /api/streak` — Sequência de dias estudados (autenticado)
- `GET /api/progresso` — Resumo de progresso e estatísticas (autenticado)
- `GET /api/conquistas` — Conquistas e pontuação (autenticado)
- `GET|PUT /api/perfil` — Perfil do usuário (autenticado)
- `GET|POST|PUT /api/cronogramas` — Cronograma de estudos (autenticado)
- `GET|POST|PUT|DELETE /api/tarefas` — Gestão de tarefas (autenticado)
- `GET /api/relatorio` — Relatórios analíticos de estudo (autenticado)
- `GET|POST /api/turmas` — Gestão de turmas/grupos (autenticado)
- `GET /api/notificacoes` — Notificações agendadas (autenticado)

---

# Organização do Projeto

O repositório é estruturado segundo o **Padrão Corporativo de Desenvolvimento Assistido por IA**:

- **`frontend/`**: Interface web (HTML/CSS/JS) desacoplada e servida pelo backend.
- **`backend/`**: API REST Express, serviços, middlewares de autenticação, migrações e conexão PostgreSQL.
- **`docs/`**: Documentação técnica de engenharia, arquitetura, contrato de APIs REST, padrões e backlog.
- **`.ai/`**: Manuais operacionais para agentes de IA, onboarding agnóstico, regras de governança e memória.
- **`.meta/`**: Artefatos analíticos de auditoria, inventários, grafo de dependências e métricas.

---

# Documentação

Abaixo encontram-se os links para **TODOS** os documentos do repositório:

### 🏛️ Governança & Entrada (Raiz & `.ai/`)
- 📖 [README.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/README.md) — Visão geral e execução do projeto (este arquivo).
- 📌 [CHANGELOG.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG.md) — Lançamentos e notas de versão para humanos.
- 📝 [CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md) — Registro imutável de alterações efetuadas por IAs.
- 🚀 [.ai/BOOTSTRAP_PROJECT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/BOOTSTRAP_PROJECT.md) — Guia de onboarding agnóstico para qualquer IA.
- 🤖 [.ai/AGENTS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/AGENTS.md) — Diretrizes de comportamento e limites para IAs.
- 🛠️ [.ai/AI_CONVENTIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/AI_CONVENTIONS.md) — Manual de convenções operacionais para IAs.
- ⚖️ [.ai/GOVERNANCE.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/GOVERNANCE.md) — Regras permanentes e políticas do repositório.
- 💡 [.ai/CONTEXT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/CONTEXT.md) — Contexto funcional do domínio e mapa de pastas.
- 🧠 [.ai/MEMORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/MEMORY.md) — Fatos verificados e conhecimento permanente.

### 📐 Engenharia & Especificação (`docs/`)
- 🏛️ [docs/ARCHITECTURE.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/ARCHITECTURE.md) — Arquitetura de camadas, componentes e modelo ER.
- 📋 [docs/SPEC.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/SPEC.md) — Especificação de Requisitos e contrato de APIs REST.
- 🚧 [docs/ROADMAP.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/ROADMAP.md) — Backlog técnico e débitos identificados.
- 📌 [docs/DECISIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/DECISIONS.md) — Registro Histórico de Decisões de Arquitetura (ADRs).
- 🧩 [docs/PATTERNS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/PATTERNS.md) — Padrões de código, SQL e respostas REST.
- 💡 [docs/EXAMPLES.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/EXAMPLES.md) — Snippets, cURL e payloads JSON.

### 📊 Auditoria & Análise Analítica (`.meta/`)
- 🔍 [.meta/AUDIT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/AUDIT.md) — Relatório de auditoria técnica do código.
- 📦 [.meta/INVENTORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/INVENTORY.md) — Inventário técnico de ativos, APIs e tabelas.
- 📂 [.meta/FILE_INDEX.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/FILE_INDEX.md) — Índice completo de arquivos do repositório.
- 🔗 [.meta/DEPENDENCY_GRAPH.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/DEPENDENCY_GRAPH.md) — Grafo de dependências de módulos e pacotes.
- 📈 [.meta/METRICS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/METRICS.md) — Métricas de código e linhas de código.
- 🧪 [.meta/WORKSPACE_ANALYSIS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/WORKSPACE_ANALYSIS.md) — Análise de viabilidade e estrutura do workspace.

---

## Confidence

### Alta
- Árvores de arquivos e todos os hiperlinks cruzados verificados diretamente no repositório.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Rotação e saneamento das credenciais do Neon DB expostas no código em `backend/src/config/db.js`.
