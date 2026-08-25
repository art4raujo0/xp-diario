# AGENTS.md — Diretrizes de Comportamento para Agentes de IA

Este documento estabelece as regras de atuação, limitações, prioridades e convenções para qualquer Agente de IA trabalhando na base de código do **XP Diário**.

---

## 🎯 Responsabilidades e Comportamento Esperado

1. **Leitura Prévia**: Antes de realizar qualquer alteração, o agente DEVE ler [.ai/BOOTSTRAP_PROJECT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/BOOTSTRAP_PROJECT.md), [.ai/GOVERNANCE.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/GOVERNANCE.md) e [.meta/AUDIT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/AUDIT.md).
2. **Inspeção de Código Integral**: Nunca faça suposições sobre assinaturas de funções, tipos de colunas do banco ou variáveis sem inspecionar os arquivos autoritativos em `backend/src/`.
3. **Diagnóstico Baseado em Logs**: Se ocorrer uma falha ao executar o servidor ou testes, leia os logs completos de erro antes de tentar correções.
4. **Verificação de Sucesso**: Uma edição só é considerada concluída após verificação sintática ou execução limpa dos comandos de teste.
5. **Registro de Alterações**: Toda intervenção realizada por agentes de IA deve ser gravada em [CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md).

---

## 🚫 Restrições Severas

- **PROIBIDO vazar ou inserir credenciais sensíveis**: Jamais adicione chaves, tokens ou senhas reais diretamente no código-fonte (consulte o achado em `backend/src/config/db.js` no `AUDIT.md`).
- **PROIBIDO suprimir erros**: Não engula exceções com `try/catch` vazios nem retorne dados falsos (*dummy data*) para ocultar falhas na conexão do PostgreSQL.
- **PROIBIDO apagar testes ou documentação legada**: Preserve os arquivos em `docs/sprints/` e mantenha retrocompatibilidade.
- **PROIBIDO alterar regras de negócio sem autorização**: Regras como cálculo de streak em [streakService.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/services/streakService.js) não devem ser alteradas arbitrariamente.

---

## 🔝 Prioridades de Atuação

1. **Segurança**: Sanear a exposição de credenciais e implementar validação do token JWT nas rotas REST.
2. **Estabilidade**: Manter as rotas funcionais operando de acordo com os contratos descritos em [docs/SPEC.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/SPEC.md).
3. **Consistência de Documentação**: Manter todos os documentos sincronizados e registrar intervenções em [CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md).

---

## 📐 Boas Práticas e Convenções para IAs

- Mantenha respostas concisas e objetivas.
- Utilize links Markdown em estilo GitHub (`[nome](file:///caminho/absoluto)`) para referenciar arquivos e símbolos.
- Identifique explicitamente qualquer inferência usando o marcador `**Inferência**`.

---

## Agent Compatibility

Como qualquer agente de IA (Antigravity, Claude, Codex, Cursor, Windsurf, ChatGPT) deve utilizar a estrutura de documentação corporativa:

### Prioridade e Ordem de Leitura
1. **[.meta/AUDIT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/AUDIT.md)**: Diagnóstico e vulnerabilidades ativas.
2. **[.ai/BOOTSTRAP_PROJECT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/BOOTSTRAP_PROJECT.md)**: Onboarding inicial e estratégias operacionais.
3. **[.ai/GOVERNANCE.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/GOVERNANCE.md)**: Regras operacionais e convenções.
4. **[.ai/AI_CONVENTIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/AI_CONVENTIONS.md)**: Manual operacional de edição.

### Tabela de Localização Rápida de Informações

| Informação Desejada | Localização do Arquivo | Função |
| :--- | :--- | :--- |
| **Visão Geral & Execução** | [README.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/README.md) | Entrada para humanos, instalação e scripts. |
| **Notas de Versão / Release** | [CHANGELOG.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG.md) | Histórico de lançamentos para humanos. |
| **Histórico de Edição de IAs** | [CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md) | Log imutável de intervenções de IAs. |
| **Arquitetura & Diagramas** | [docs/ARCHITECTURE.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/ARCHITECTURE.md) | Camadas, diagramas e modelo ER. |
| **Especificação REST API** | [docs/SPEC.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/SPEC.md) | Contratos de rotas REST e payloads. |
| **Contexto Funcional & Pastas** | [.ai/CONTEXT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/CONTEXT.md) | Regras de negócio e mapa de diretórios. |
| **Memória Permanente** | [.ai/MEMORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/MEMORY.md) | Fatos verificados e schemas de banco. |
| **Padrões de Código & SQL** | [docs/PATTERNS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/PATTERNS.md) | Convenções de código, erros e SQL. |
| **Exemplos & cURL** | [docs/EXAMPLES.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/EXAMPLES.md) | Snippets, chamadas fetch e payloads. |
| **Backlog & Débitos** | [docs/ROADMAP.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/ROADMAP.md) | Fases de evolução técnica. |
| **Decisões Registradas (ADR)** | [docs/DECISIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/DECISIONS.md) | Registro de Decisões de Arquitetura. |
| **Auditoria Técnica** | [.meta/AUDIT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/AUDIT.md) | Relatório inicial de auditoria. |
| **Inventário Técnico** | [.meta/INVENTORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/INVENTORY.md) | Ativos, endpoints e tabelas. |
| **Grafo de Dependências** | [.meta/DEPENDENCY_GRAPH.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/DEPENDENCY_GRAPH.md) | Pacotes npm e imports. |

---

## Confidence

### Alta
- Tabela de compatibilidade e restrições validadas contra a estrutura corporativa `.ai/`, `.meta/` e `docs/`.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Nenhuma. Diretrizes operacionais para agentes de IA.
