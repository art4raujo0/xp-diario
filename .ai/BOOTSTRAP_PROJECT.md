# BOOTSTRAP_PROJECT.md — Onboarding Agnóstico para Agentes de IA e Desenvolvedores

Este documento é a referência primária de entrada para qualquer Agente de Inteligência Artificial ou desenvolvedor humano no projeto **XP Diário**. Ele estabelece a arquitetura documental corporativa, o fluxo de onboarding, a ordem recomendada de leitura e as estratégias operacionais de manutenção.

---

# Objetivo do projeto

O **XP Diário** é uma aplicação web desenvolvida para auxiliar estudantes no acompanhamento, planejamento e gamificação de suas rotinas de estudo. Através de um painel consolidado (*Dashboard*), o sistema monitora a sequência de dias estudados (*streak*), o progresso de metas periódicas e o cadastro de matérias.

---

# Arquitetura Documental Corporativa

A documentação do repositório é organizada de forma modular, estruturada em **quatro domínios fundamentais**:

```
xp-diario/
├── README.md                           # Ponto de entrada para humanos
├── CHANGELOG.md                        # Lançamentos e histórico de versões do projeto
├── CHANGELOG_AI.md                     # Registro histórico imutável das edições de IAs
│
├── .ai/                                # Inteligência, Governança & Contexto para Agentes
│   ├── BOOTSTRAP_PROJECT.md            # Guia de onboarding agnóstico (este arquivo)
│   ├── AGENTS.md                       # Diretrizes de comportamento e limites de IAs
│   ├── AI_CONVENTIONS.md               # Manual operacional e convenções para IAs
│   ├── GOVERNANCE.md                   # Políticas permanentes e regras do repositório
│   ├── CONTEXT.md                      # Contexto funcional, do domínio e estrutura do projeto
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
└── .meta/                              # Artefatos Analíticos e Diagnósticos de Auditoria
    ├── AUDIT.md                        # Relatório de auditoria técnica do código
    ├── INVENTORY.md                    # Inventário técnico de ativos, APIs e tabelas
    ├── FILE_INDEX.md                   # Índice completo de arquivos do repositório
    ├── DEPENDENCY_GRAPH.md             # Grafo de dependências de módulos e pacotes
    ├── METRICS.md                      # Métricas de código e linhas de código
    └── WORKSPACE_ANALYSIS.md           # Análise de viabilidade e estrutura do workspace
```

---

# Organização do Diretório

- **`/` (Raiz)**: Contém o guia de uso para humanos ([README.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/README.md)), notas de versão ([CHANGELOG.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG.md)) e o registro de intervenções de IA ([CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md)).
- **`/.ai/`**: Centraliza todos os manuais de governança, memória permanente, regras de IA e contexto funcional.
- **`/docs/`**: Centraliza os documentos técnicos permanentes de engenharia, arquitetura, contratos de API e padrões.
- **`/.meta/`**: Centraliza os relatórios analíticos gerados por auditorias automáticas ou revisões de código.
- **`/backend/`**: Código-fonte da aplicação Node.js/Express, scripts SQL de banco e frontend estático.

---

# Ordem recomendada de leitura

Para obter uma compreensão completa e sem perda de contexto, siga estritamente esta ordem de leitura:

1. [.meta/AUDIT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/AUDIT.md) — Auditoria técnica inicial e diagnóstico de segurança.
2. [README.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/README.md) — Visão geral da aplicação e execução para humanos.
3. [.ai/GOVERNANCE.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/GOVERNANCE.md) — Regras e políticas permanentes do repositório.
4. [.ai/AGENTS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/AGENTS.md) — Responsabilidades, restrições e limites dos agentes de IA.
5. [.ai/AI_CONVENTIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/AI_CONVENTIONS.md) — Manual operacional de convenções de edição e escrita.
6. [CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md) — Registro de alterações e decisões de IAs passadas.
7. [.ai/CONTEXT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/CONTEXT.md) — Contexto funcional do domínio e mapa de pastas.
8. [.ai/MEMORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/MEMORY.md) — Fatos verificados e conhecimento permanente do repositório.
9. [docs/ARCHITECTURE.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/ARCHITECTURE.md) — Arquitetura de camadas, componentes e modelo ER.
10. [docs/SPEC.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/SPEC.md) — Especificação de Requisitos e contrato de APIs REST.
11. [docs/PATTERNS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/PATTERNS.md) — Convenções de código, SQL e respostas HTTP.
12. [docs/EXAMPLES.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/EXAMPLES.md) — Snippets, cURL e payloads JSON de exemplo.
13. [docs/ROADMAP.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/ROADMAP.md) — Backlog técnico e mapa de débitos identificados.
14. [docs/DECISIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/DECISIONS.md) — Registro Histórico de Decisões de Arquitetura (ADRs).

---

# Estratégia para compreender o projeto

1. **Prioridade de Fatos**: O CÓDIGO-FONTE (`backend/server.js`, `backend/src/`) é a verdade primária absoluta. A auditoria em [.meta/AUDIT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/AUDIT.md) é a verdade diagnóstica.
2. **Inspeção sem Suposições**: Nunca infira nomes de variáveis, tabelas ou parâmetros de rota sem inspecionar os arquivos autoritativos.

---

# Estratégia para validar informações

- Compare qualquer documentação técnica existente com o código-fonte em `backend/src/routes/` e scripts SQL em `backend/sql/`.
- Se houver divergência entre um documento antigo e o código, o código deve ser mantido como verdade e a documentação deve ser atualizada.

---

# Estratégia para atualizar documentação

- Atualize apenas os documentos impactados pelas alterações realizadas.
- Mantenha a rede de hiperlinks clicáveis em estilo GitHub Markdown (`[nome](file:///caminho/absoluto)`).
- Não crie novos arquivos Markdown soltos se a informação puder ser acomodada na estrutura oficial.

---

# Estratégia para preservar conhecimento

- Preserve os documentos legados de sprint na pasta `docs/sprints/`.
- Nunca apague registros antigos de decisões em [docs/DECISIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/DECISIONS.md) ou histórico em [CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md).

---

# Estratégia para registrar decisões

- Toda decisão de arquitetura deve ser gravada no formato ADR imutável no topo de [docs/DECISIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/DECISIONS.md), contendo: Data, Contexto, Decisão, Motivação, Alternativas Consideradas e Impacto.

---

# Estratégia para atualizar memória

- Adicione em [.ai/MEMORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/MEMORY.md) apenas fatos permanentemente verificados (schemas, rotas ativas, libs). Nunca insira pendências de sessão.

---

# Checklist inicial

- [ ] Ler [.meta/AUDIT.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.meta/AUDIT.md) para ciência de riscos de segurança.
- [ ] Ler [README.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/README.md) e [.ai/GOVERNANCE.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/GOVERNANCE.md).
- [ ] Ler [.ai/AGENTS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/AGENTS.md) e [.ai/AI_CONVENTIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/AI_CONVENTIONS.md).
- [ ] Consultar [CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md) para verificar o histórico de intervenções de IA.
- [ ] Analisar a estrutura de código em `backend/src/`.

---

# Checklist final

- [ ] Verificar se toda alteração de código possui documentação correspondente atualizada.
- [ ] Registrar novas decisões técnicas em [docs/DECISIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/DECISIONS.md).
- [ ] Adicionar fatos novos verificados em [.ai/MEMORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/MEMORY.md).
- [ ] Gravar a intervenção completa realizada no [CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md).
- [ ] Validar a integridade de todos os hiperlinks cruzados.
- [ ] Garantir as seções `## Confidence` e `## Validação Humana Necessária` ao final de cada documento alterado.

---

## Confidence

### Alta
- Processo de onboarding e fluxo documental validados contra a estrutura corporativa `.ai/`, `.meta/` e `docs/`.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Nenhuma. Guia de onboarding normativo para agentes de IA e desenvolvedores.
