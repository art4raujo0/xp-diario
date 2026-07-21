# GOVERNANCE.md — Governança e Regras Permanentes do Repositório

Este documento define as regras operacionais, políticas permanentes de desenvolvimento, convenções de engenharia e diretrizes de governança do repositório **XP Diário**.

---

## 📜 1. Política Documental e Estrutura de Diretórios

O projeto adota o **Padrão Corporativo de Desenvolvimento Assistido por IA**. É expressamente proibido alterar esta estrutura de diretórios sem autorização formal:

- **`/` (Raiz)**: Apenas os arquivos de entrada para humanos ([README.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/README.md)), release notes ([CHANGELOG.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG.md)) e log de IAs ([CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md)).
- **`/.ai/`**: Centraliza manuais operacionais de IA, onboarding, convenções, governança, contexto e memória permanente.
- **`/docs/`**: Centraliza especificações técnicas de engenharia, arquitetura, contratos de API, padrões, exemplos, backlog e artefatos de sprint.
- **`/.meta/`**: Centraliza relatórios analíticos, diagnósticos automatizados, métricas de código e auditorias.

---

## 🏗️ 2. Política Arquitetural e de Código

1. **Código como Fonte de Verdade**: Se houver divergência entre a documentação e a implementação em `backend/src/`, a implementação é a verdade factual e a documentação deve ser corrigida.
2. **Sanear Exposição de Credenciais**: É proibido incluir senhas ou connection strings em texto claro no código-fonte (ex: `backend/src/config/db.js`).
3. **Preservar Retrocompatibilidade**: Nenhuma refatoração pode quebrar endpoints existentes sem registro prévio de uma ADR em [docs/DECISIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/DECISIONS.md).

---

## 🧠 3. Política de Memória, Decisões e Logs de IA

- **Memória Permanente ([.ai/MEMORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/MEMORY.md))**: Gravar exclusivamente fatos permanentemente verificados (schemas, rotas ativas, libs). Nunca gravar pendências temporárias ou rascunhos de sessão.
- **Decisões Arquiteturais ([docs/DECISIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/DECISIONS.md))**: Registradas de forma imutável e cronológica. Nunca apagar decisões antigas.
- **Changelog de IA ([CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md))**: Qualquer intervenção realizada por agentes de IA deve incluir uma nova entrada completa no topo do arquivo.

---

## 🤖 4. Responsabilidades dos Agentes de IA

- **Plano de Implementação**: Agentes de IA devem submeter um plano de implementação para aprovação do usuário antes de realizar alterações complexas ou reestruturações.
- **Integridade de Testes**: Não excluir testes automatizados nem mascarar exceções com blocos `try/catch` vazios.
- **Navegabilidade**: Manter 100% dos hiperlinks Markdown funcionais e sanitizados.

---

## 👤 5. Responsabilidades Humanas

- Revisar e aprovar os planos de implementação apresentados por IAs.
- Definir prioridades do roadmap técnico em [docs/ROADMAP.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/ROADMAP.md).
- Efetuar a rotação das chaves de produção expostas.

---

## 📑 6. Critérios para Reorganização e Auditorias Futuras

- **Critério para Reorganização**: Alterações na estrutura de diretórios só devem ocorrer se aprovadas via ADR e se mantiverem a compatibilidade corporativa.
- **Auditorias Futuras**: Toda auditoria técnica gerada automaticamente deve salvar seus relatórios analíticos no diretório `/.meta/`.

---

## Confidence

### Alta
- Políticas de governança e organização alinhadas com as melhores práticas de mantabilidade e suporte a assistentes de IA.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Validação formal pela equipe do projeto sobre a manutenção permanente da estrutura corporativa `.ai/`, `.meta/` e `docs/`.
