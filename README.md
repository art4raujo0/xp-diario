# XP Diário — Sistema de Acompanhamento e Gamificação de Estudos

O **XP Diário** é uma aplicação web desenvolvida para auxiliar estudantes no acompanhamento, planejamento e gamificação de suas rotinas de estudo. Através de um painel consolidado, o sistema monitora a sequência de dias estudados (*streak*), o progresso de metas periódicas e o cadastro de matérias.

---

## 🎯 Objetivo do Projeto

Proporcionar uma experiência visual, simples e direta para que o estudante mantenha o foco e a consistência nos estudos, visualizando o impacto diário de suas atividades e o atingimento de suas metas.

---

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js**: Ambiente de execução (CommonJS).
- **Express.js (v5.2.1)**: Servidor HTTP e API REST (`backend/server.js`).
- **PostgreSQL (Neon Serverless)**: Banco de dados relacional em nuvem (`backend/src/config/db.js`).
- **`pg` (v8.20.0)**: Driver do PostgreSQL.
- **`jsonwebtoken` (v9.0.3)** e **`bcrypt` (v6.0.0)**: Gestão de autenticação e criptografia de senhas.
- **`dayjs` (v1.11.20)**: Cálculo de datas e sequências (*streak*).

### Frontend
- **HTML5 & Vanilla JavaScript (ES6+)**: Interface dinâmica sem dependência de frameworks pesados (`backend/public/`).
- **Bootstrap 5.3 (via CDN)** e **FontAwesome 6.0 (via CDN)**: Estilização responsiva e iconografia.

---

## 💻 Instalação e Execução

### Pré-requisitos
- **Node.js** (v18 ou superior recomendado).
- Instância do **PostgreSQL** (ou conta na nuvem Neon DB).

### Passos de Instalação

1. Clone o repositório e navegue até a pasta do backend:
   ```bash
   cd backend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure o arquivo `.env` na pasta `backend/`:
   Crie ou edite o arquivo `backend/.env` baseado no exemplo `backend/.env.example`:
   ```env
   DATABASE_URL=postgresql://usuario:senha@host:5432/nomedobanco?sslmode=require
   JWT_SECRET=sua_chave_secreta_aqui
   ```

4. Execute o banco de dados:
   Execute os scripts de migração SQL localizados em `backend/sql/`:
   - `backend/sql/001_create_atividade.sql`
   - `backend/sql/002_create_usuarios.sql`

5. Inicie o servidor:
   ```bash
   node server.js
   ```

6. Acesse no navegador:
   - Tela de Login: `http://localhost:3000/`
   - Dashboard principal: `http://localhost:3000/app`

---

# Organização do Projeto

O repositório é estruturado segundo o **Padrão Corporativo de Desenvolvimento Assistido por IA**, segregando responsabilidades em quatro diretórios principais:

- **`docs/`**: Contém toda a documentação técnica de engenharia, arquitetura, especificações de rotas REST, padrões, exemplos de chamadas e backlog técnico.
- **`.ai/`**: Centraliza os manuais operacionais para agentes de IA, onboarding agnóstico, regras de governança, mapa do contexto e memória permanente do projeto.
- **`.meta/`**: Armazena artefatos analíticos resultantes de auditorias técnicas, inventários de ativos, matrizes de métricas, mapa de dependências e índice de arquivos.
- **`backend/`**: Código-fonte executável da aplicação Node.js/Express, scripts SQL e arquivos de interface frontend.

---

# Documentação

Abaixo encontram-se os links para **TODOS** os documentos da rede de conhecimento do repositório:

### 🏛️ Governança & Entrada (Raiz & `.ai/`)
- 📖 [README.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/README.md) — Visão geral e execução do projeto para humanos (este arquivo).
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