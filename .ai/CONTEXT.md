# CONTEXT.md — Contexto Funcional, Arquitetural e Estrutura do Projeto

Este documento descreve o propósito de negócio, contexto funcional, arquitetura resumida e o detalhamento minucioso da estrutura de diretórios do repositório **XP Diário**.

---

## 💡 O Problema que o Sistema Resolve

Estudantes frequentemente enfrentam dificuldades para manter uma rotina consistente de estudos por falta de visibilidade clara do seu progresso diário e do atingimento de metas de longo prazo. A procrastinação e a ausência de feedback imediato reduzem a motivação.

---

## 🎯 Solução do XP Diário

O **XP Diário** atua como um diário de estudos gamificado. Ele consolida em um único painel (*Dashboard*):
1. **Sequência de Estudos (*Streak*)**: Conta os dias consecutivos em que o usuário realizou e registrou ao menos uma atividade de estudo.
2. **Progresso de Metas**: Compara o tempo real estudado (em minutos) com as metas planejadas para cada matéria.
3. **Gestão de Matérias**: Organização visual das disciplinas por cor, descrição e nível de dificuldade.

---

## 🏗️ Estrutura do Projeto

A topologia do repositório é organizada sob o **Padrão Corporativo de Desenvolvimento Assistido por IA**:

```
xp-diario/
├── README.md                           # Ponto de entrada para humanos
├── CHANGELOG.md                        # Histórico de versões do projeto para humanos
├── CHANGELOG_AI.md                     # Registro imutável de alterações efetuadas por IAs
│
├── .ai/                                # Inteligência, Governança & Contexto para Agentes
│   ├── BOOTSTRAP_PROJECT.md            # Guia de onboarding agnóstico para IAs
│   ├── AGENTS.md                       # Diretrizes de comportamento e limites de IAs
│   ├── AI_CONVENTIONS.md               # Manual de convenções operacionais para IAs
│   ├── GOVERNANCE.md                   # Políticas permanentes e regras do repositório
│   ├── CONTEXT.md                      # Contexto funcional e estrutura do projeto (este arquivo)
│   └── MEMORY.md                       # Fatos verificados e conhecimento permanente
│
├── docs/                               # Documentação Técnica e de Engenharia
│   ├── ARCHITECTURE.md                 # Arquitetura de camadas, componentes e ERD
│   ├── SPEC.md                         # Especificação de Requisitos e contrato de APIs REST
│   ├── ROADMAP.md                      # Backlog técnico e débitos identificados
│   ├── DECISIONS.md                    # Registro Histórico de Decisões de Arquitetura (ADRs)
│   ├── PATTERNS.md                     # Padrões de código, SQL e respostas REST
│   ├── EXAMPLES.md                     # Snippets, cURL e payloads JSON
│   └── sprints/                        # Artefatos históricos e diagramas de Sprint
│
├── .meta/                              # Artefatos Analíticos e Diagnósticos de Auditoria
│   ├── AUDIT.md                        # Relatório de auditoria técnica do código
│   ├── INVENTORY.md                    # Inventário técnico de ativos, APIs e tabelas
│   ├── FILE_INDEX.md                   # Índice completo de arquivos do repositório
│   ├── DEPENDENCY_GRAPH.md             # Grafo de dependências de módulos e pacotes
│   ├── METRICS.md                      # Métricas de código e linhas de código
│   └── WORKSPACE_ANALYSIS.md           # Análise de viabilidade e estrutura do workspace
│
└── backend/                            # Aplicação Node.js / Express e Frontend Estático
    ├── server.js                       # Ponto de entrada do servidor Express
    ├── package.json                    # Dependências Node.js
    ├── public/                         # Interface Frontend (HTML/JS)
    ├── sql/                            # Scripts de migração SQL
    └── src/                            # Rotas REST e Serviços Backend
```

### Detalhamento dos Diretórios

#### 1. Raiz (`/`)
- **Objetivo**: Ponto de entrada principal e governança humana.
- **Conteúdo**: `README.md`, `CHANGELOG.md`, `CHANGELOG_AI.md`.
- **Relacionamento**: Direciona o desenvolvedor ou IA para os diretórios `.ai/`, `docs/` e `backend/`.

#### 2. Diretório `.ai/`
- **Objetivo**: Governança, inteligência e contexto de operação para agentes de IA.
- **Conteúdo**: `BOOTSTRAP_PROJECT.md`, `AGENTS.md`, `AI_CONVENTIONS.md`, `GOVERNANCE.md`, `CONTEXT.md`, `MEMORY.md`.
- **Relacionamento**: Fornece as regras operacionais que regem como o código em `backend/` e os documentos em `docs/` devem ser mantidos.

#### 3. Diretório `docs/`
- **Objetivo**: Centralizar a documentação técnica de engenharia de software do projeto.
- **Conteúdo**: `ARCHITECTURE.md`, `SPEC.md`, `ROADMAP.md`, `DECISIONS.md`, `PATTERNS.md`, `EXAMPLES.md`, e a subpasta `sprints/`.
- **Relacionamento**: Reflete e especifica o comportamento implementado na pasta `backend/`.

#### 4. Diretório `.meta/`
- **Objetivo**: Centralizar relatórios analíticos, diagnósticos automatizados e inventários.
- **Conteúdo**: `AUDIT.md`, `INVENTORY.md`, `FILE_INDEX.md`, `DEPENDENCY_GRAPH.md`, `METRICS.md`, `WORKSPACE_ANALYSIS.md`.
- **Relacionamento**: Alimenta os documentos de roadmap em `docs/ROADMAP.md` e a memória em `.ai/MEMORY.md`.

#### 5. Diretório `backend/`
- **Objetivo**: Contém 100% do código executável da aplicação web (backend + frontend estático).
- **Conteúdo**:
  - `server.js`: Servidor Express e ponto de entrada HTTP.
  - `src/routes/`: Controladores e endpoints da API REST (`/api/*`).
  - `src/services/`: Lógica pura de serviços (`streakService.js`).
  - `src/config/`: Conexão com o banco de dados PostgreSQL (`db.js`).
  - `public/`: Páginas HTML, arquivos JavaScript e assets de interface.
  - `sql/`: Scripts de migração DDL do PostgreSQL.

---

## 🛠️ Arquitetura Resumida e Tecnologias

- **Stack**: Node.js (CommonJS), Express v5.2, PostgreSQL (Neon DB via `pg.Pool`), Vanilla JS, Bootstrap 5.3.
- **Fluxo do Sistema**:
  1. Usuário autentica-se em `/index.html` via `POST /api/login`.
  2. Recebe token JWT de 24h salvo no `localStorage`.
  3. Redirecionado para `/app` (Dashboard), que consome assincronamente `/api/streak` e `/api/progresso`.
  4. Gerencia disciplinas em `/materias` e metas em `/metas`.

---

## Confidence

### Alta
- Contexto funcional, regras de negócio e mapeamento detalhado de diretórios validados diretamente na auditoria do repositório.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Nenhuma. Mapeamento 100% verificado contra o repositório.
