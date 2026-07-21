# CHANGELOG.md — Histórico de Mudanças e Lançamentos do Projeto

Todas as alterações notáveis, correções de bugs, refatorações e lançamentos de funcionalidades do projeto **XP Diário** serão documentadas neste arquivo. O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

---

## [Unreleased] — Planejado para a Próxima Release

### 🚨 Segurança (Prioridade Alta)
- Implementação do middleware de validação do token JWT nas rotas REST (`/api/*`).
- Remoção das credenciais hardcoded do banco de dados Neon DB em `backend/src/config/db.js`.
- Isolamento de dados por usuário (Multi-tenancy) com chave estrangeira `us_id`.

---

## [v1.0.0] — 2026-07-21 — Lançamento do MVP com Dashboard Gamificado

### ✨ Adicionado
- **Autenticação & Segurança**:
  - Cadastro de usuários com hash de senha `bcrypt` (`POST /api/cadastro`).
  - Autenticação e geração de token JWT de 24h (`POST /api/login`).
  - Bloqueio temporário de conta (15 min) após 5 tentativas de login consecutivas com falha.
- **Gestão de Estudos (CRUD)**:
  - Cadastro, edição, listagem e exclusão de matérias/disciplinas com cor customizada (`/api/materias`).
  - Bloqueio automático de matérias duplicadas.
  - Cadastro, edição, listagem e exclusão de metas de estudo diárias, semanais e mensais (`/api/metas`).
  - Registro de atividades de estudo com tempo trabalhado e quantidade de tarefas (`/api/atividades`).
- **Dashboard & Gamificação**:
  - Cálculo e exibição da sequência de dias estudados (*Streak*) (`/api/streak`).
  - Resumo de progresso consolidado de tempo estudado versus metas ativas (`/api/progresso`).
  - Interface responsiva com Bootstrap 5.3 e FontAwesome 6.0 (`backend/public/`).

### 📦 Configuração & Infraestrutura
- Servidor Express rodando na porta 3000 (`backend/server.js`).
- Conexão relacional PostgreSQL via `pg.Pool` (`backend/src/config/db.js`).

---

## Confidence

### Alta
- Alterações registradas correspondem ao conjunto atual de rotas e funcionalidades ativas em `backend/src/`.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Definição da data exata da tag Git de release `v1.0.0`.
