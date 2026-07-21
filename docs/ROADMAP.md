# ROADMAP.md — Backlog Técnico, Débitos e Melhorias Futuras

Este documento mapeia o plano de evolução técnica do **XP Diário**, consolidando os débitos técnicos auditados no [docs/audit/AUDIT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/audit/AUDIT.md) e as prioridades de refatoração para produção.

---

## 🚨 Fase 1 — Correções Críticas e Segurança (Curto Prazo)

- [ ] **Saneamento de Segredos Expostos (Hardcoded Credentials)**
  - **Arquivo**: [backend/src/config/db.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/config/db.js) (Linha 3).
  - **Ação**: Remover a constante `DATABASE_URL_FALLBACK` contendo credenciais de banco e exigir a variável `DATABASE_URL` via `.env`.
- [ ] **Implementação de Middleware de Autenticação JWT**
  - **Ação**: Criar o middleware `authMiddleware.js` em `backend/src/middlewares/` para validar o token enviado no cabeçalho `Authorization: Bearer <token>`.
  - **Ação**: Aplicar o middleware nas rotas privadas (`/api/materias`, `/api/metas`, `/api/atividades`, `/api/streak`, `/api/progresso`).
- [ ] **Implementação de Isolamento por Usuário (Multi-tenancy)**
  - **Ação**: Adicionar a coluna FK `us_id` nas tabelas `disciplina`, `meta` e `atividade`.
  - **Ação**: Alterar todas as rotas SQL para filtrarem dados apenas do usuário autenticado (`WHERE us_id = req.user.id`).

---

## 🛠️ Fase 2 — Estabilização do Repositório e Schemas (Médio Prazo)

- [ ] **Criação dos Scripts DDL Ausentes**
  - **Arquivos**: Criar `backend/sql/003_create_disciplina.sql` e `backend/sql/004_create_meta.sql`.
  - **Ação**: Registrar formalmente as instruções DDL com chaves primárias, estrangeiras e índices.
- [ ] **Padronização de Chaves de Erro HTTP**
  - **Arquivo**: [backend/src/routes/streak.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/streak.js).
  - **Ação**: Alterar a chave de erro de `{ "error": "..." }` para `{ "erro": "..." }` para manter o padrão em português.
- [x] **Correção das Inconsistências de Configuração**
  - **Arquivo**: [backend/package.json](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/package.json).
  - **Ação**: Alterado `"main": "index.js"` para `"main": "server.js"` e incluídos scripts `"start": "node server.js"` e `"dev": "node server.js"`. Criado `package.json` raiz e `render.yaml` para deploy no Render.

---

## ♻️ Fase 3 — Refatoração e Redução de Duplicidade (Longo Prazo)

- [ ] **Centralização de Utilitários de Data**
  - **Ação**: Unificar as lógicas duplicadas de manipulação de datas presentes em `atividades.js` (`normalizarData`) e `progresso.js` (`parseData`, `formatarData`) em um único serviço `dateUtils.js`.
- [ ] **Modularização Visual do Frontend (CSS Global)**
  - **Ação**: Extrair os estilos duplicados de sidebar e layout dos arquivos HTML (`app.html`, `materias.html`, `metas.html`) para um arquivo CSS compartilhado em `backend/public/css/style.css`.
- [ ] **Implementação de Formulário Dedicado para Registro de Atividades**
  - **Ação**: Criar uma interface visual em `backend/public/atividades.html` permitindo que o usuário cadastre manualmente suas sessões de estudo sem depender de chamadas externas de API.

---

## 🧪 Fase 4 — Qualidade e Automação CI/CD

- [ ] Configuração de suite de testes unitários e de integração com **Jest** e **Supertest**.
- [ ] Configuração de linter (**ESLint**) e formatador de código (**Prettier**).
- [ ] Implementação de GitHub Actions para execução de testes e auditoria automática.

---

## Confidence

### Alta
- Todos os débitos listados foram confirmados durante a auditoria técnica no [docs/audit/AUDIT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/audit/AUDIT.md) e verificados no código-fonte.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Priorização das fases do roadmap junto aos stakeholders antes de iniciar o desenvolvimento da Fase 1.
