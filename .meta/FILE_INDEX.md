# FILE_INDEX.md — Índice Completo de Arquivos do Repositório

Este documento analítico lista e descreve a totalidade dos arquivos mantidos no repositório **XP Diário**.

---

## 📂 Árvore de Arquivos do Repositório

```
xp-diario/
├── README.md                           # Entrada para humanos
├── CHANGELOG.md                        # Histórico de lançamentos e versões
├── CHANGELOG_AI.md                     # Registro imutável de alterações efetuadas por IAs
│
├── .ai/                                # Inteligência & Governança de Agentes
│   ├── BOOTSTRAP_PROJECT.md            # Guia de onboarding agnóstico para IAs
│   ├── AGENTS.md                       # Diretrizes de comportamento e limites de IAs
│   ├── AI_CONVENTIONS.md               # Manual de convenções operacionais para IAs
│   ├── GOVERNANCE.md                   # Políticas permanentes e regras do repositório
│   ├── CONTEXT.md                      # Contexto funcional do domínio e estrutura do projeto
│   └── MEMORY.md                       # Fatos verificados e conhecimento permanente
│
├── .meta/                              # Artefatos Analíticos e Métricas
│   ├── AUDIT.md                        # Relatório de auditoria técnica do código
│   ├── INVENTORY.md                    # Inventário técnico de ativos, APIs e tabelas
│   ├── FILE_INDEX.md                   # Índice completo de arquivos do repositório (este arquivo)
│   ├── DEPENDENCY_GRAPH.md             # Grafo de dependências de módulos e pacotes
│   ├── METRICS.md                      # Métricas de código e linhas de código
│   └── WORKSPACE_ANALYSIS.md           # Análise de viabilidade e estrutura do workspace
│
├── docs/                               # Documentação Técnica
│   ├── ARCHITECTURE.md                 # Arquitetura de camadas, componentes e ERD
│   ├── SPEC.md                         # Especificação de Requisitos e APIs REST
│   ├── ROADMAP.md                      # Backlog técnico e débitos identificados
│   ├── DECISIONS.md                    # Registro Histórico de Decisões de Arquitetura (ADRs)
│   ├── PATTERNS.md                     # Padrões de código, SQL e respostas REST
│   ├── EXAMPLES.md                     # Snippets, cURL e payloads JSON
│   └── sprints/                        # Artefatos históricos e diagramas de Sprint
│       ├── ARTEFATOS_VISUAIS_ATUALIZADOS.md
│       ├── DIAGRAMAS_TELAS_USUARIO_FINAL.md
│       ├── SPRINT_TELAS_USUARIO_FINAL.md
│       ├── DER.png
│       ├── Diagrama de Classe.png
│       ├── Diagrama de caso de Uso.png
│       ├── Fluxograma N1.jpeg
│       ├── Fluxograma N2.jpeg
│       └── mermaid/
│           ├── DER.mmd
│           ├── Diagrama de Classe.mmd
│           ├── Diagrama de caso de Uso.mmd
│           ├── Fluxograma N1.mmd
│           └── Fluxograma N2.mmd
│
├── backend/                            # Módulo Backend Node.js / Express e Frontend
│   ├── .env.example                    # Modelo de variáveis de ambiente
│   ├── .gitignore                      # Regras de exclusão do Git
│   ├── package.json                    # Manifesto de dependências Node.js
│   ├── package-lock.json               # Lockfile de dependências npm
│   ├── server.js                       # Servidor Express (ponto de entrada)
│   ├── public/                         # Interface frontend
│   │   ├── app.html                    # Dashboard HTML
│   │   ├── app.js                      # Lógica do Dashboard
│   │   ├── index.html                  # Tela de Login HTML
│   │   ├── login.js                    # Lógica de Login
│   │   ├── materias.html               # CRUD de Matérias HTML
│   │   ├── metas.html                  # CRUD de Metas HTML
│   │   ├── streak.html                 # Visualização isolada do Streak HTML
│   │   └── assets/
│   │       └── favicon.svg             # Ícone do projeto
│   ├── sql/                            # Scripts de banco de dados
│   │   ├── 001_create_atividade.sql    # DDL da tabela atividade
│   │   └── 002_create_usuarios.sql     # DDL da tabela usuarios
│   └── src/                            # Código-fonte do Backend
│       ├── config/
│       │   └── db.js                   # Conexão PostgreSQL (pg.Pool)
│       ├── routes/
│       │   ├── atividades.js           # Handler de Atividades
│       │   ├── cadastro.js             # Handler de Cadastro
│       │   ├── login.js                # Handler de Login
│       │   ├── materias.js             # Handler de Matérias
│       │   ├── metas.js                # Handler de Metas
│       │   ├── progresso.js            # Handler de Progresso
│       │   └── streak.js               # Handler de Streak
│       └── services/
│           └── streakService.js        # Lógica de cálculo de Streak
│
└── .vscode/
    └── launch.json                     # Configuração de debug no VS Code
```

---

## Confidence

### Alta
- Índice gerado com base na varredura física completa de todos os diretórios e arquivos do repositório.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Nenhuma. Mapeamento 100% verificado.
