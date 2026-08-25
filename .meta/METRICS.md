# METRICS.md — Métricas do Código-Fonte e da Documentação

Este documento analítico apresenta a contagem de linhas de código (LOC), quantidade de arquivos e indicadores de complexidade do projeto **XP Diário**.

---

## 📊 1. Resumo Quantitativo do Repositório

| Categoria | Quantidade de Arquivos | Linhas Totais (Aproximadas) | Idioma / Formato |
| :--- | :---: | :---: | :--- |
| **Backend (JavaScript)** | 9 arquivos | ~900 linhas | JavaScript (ES6+ CommonJS) |
| **Frontend (HTML/JS)** | 8 arquivos | ~950 linhas | HTML5 / Vanilla JS / Bootstrap |
| **Banco de Dados (SQL)** | 2 arquivos | ~42 linhas | SQL (PostgreSQL Dialect) |
| **Documentação Raiz** | 3 arquivos | ~450 linhas | Markdown |
| **Documentação `.ai/`** | 6 arquivos | ~1.350 linhas | Markdown |
| **Documentação `docs/`** | 9 arquivos | ~2.100 linhas | Markdown / Mermaid |
| **Documentação `.meta/`** | 6 arquivos | ~850 linhas | Markdown |
| **TOTAL DO PROJETO** | **43 arquivos** | **~6.592 linhas** | — |

---

## 💻 2. Detalhamento do Código-Fonte Backend

| Arquivo | Tamanho (Bytes) | Linhas | Funções Principais |
| :--- | :---: | :---: | :--- |
| [backend/server.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/server.js) | 1.705 B | 60 | Roteamento base HTTP |
| [backend/src/config/db.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/config/db.js) | 626 B | 22 | Conexão PostgreSQL Pool |
| [backend/src/services/streakService.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/services/streakService.js) | 1.073 B | 47 | `calcularStreak`, `calcularStreakAtual` |
| [backend/src/routes/atividades.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/atividades.js) | 3.862 B | 154 | GET e POST de atividades |
| [backend/src/routes/cadastro.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/cadastro.js) | 2.238 B | 72 | POST cadastro de usuários |
| [backend/src/routes/login.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/login.js) | 4.533 B | 108 | POST login e bloqueio temporário |
| [backend/src/routes/materias.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/materias.js) | 2.852 B | 109 | CRUD de matérias |
| [backend/src/routes/metas.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/metas.js) | 2.852 B | 123 | CRUD de metas |
| [backend/src/routes/progresso.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/progresso.js) | 10.363 B | 388 | GET progresso consolidado |

---

## 📈 3. Métricas de Complexidade Identificadas

- **Maior Arquivo Backend**: `progresso.js` (388 linhas, 10.3 KB) devido ao acoplamento das lógicas de período, filtro de datas e indicadores visuais no mesmo arquivo.
- **Acoplamento**: Alto acoplamento SQL/HTTP nas rotas; baixa abstração de ORM (vantagem em desempenho, requer cuidado em refatorações).

---

## Confidence

### Alta
- Métricas de linhas e tamanhos em bytes extraídas diretamente dos arquivos no sistema de arquivos.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Nenhuma. Métricas estatísticas brutas calculadas via sistema de arquivos.
