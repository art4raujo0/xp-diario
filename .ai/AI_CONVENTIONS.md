# AI_CONVENTIONS.md — Manual Operacional e Convenções para Agentes de IA

Este documento é a referência operacional obrigatória para qualquer Agente de Inteligência Artificial trabalhando no repositório **XP Diário**. Ele define as regras de modificação de código, política de documentação, prevenções contra duplicação e gestão de memória.

---

## 📌 1. Convenções de Documentação

- **Localização dos Arquivos**:
  - Arquivos de Onboarding/Governança de IA ficam obrigatoriamente em `.ai/`.
  - Documentos analíticos de auditoria/métricas ficam em `.meta/`.
  - Especificações técnicas permanentes ficam em `docs/`.
  - Ponto de entrada humano (`README.md`), notas de release (`CHANGELOG.md`) e log de edições de IA (`CHANGELOG_AI.md`) ficam na **raiz (`/`)**.
- **Formatação**: Utilize GitHub Flavored Markdown (GFM) com blocos de código tipados e links Markdown com esquema `file:///` ou relativos para navegabilidade.
- **Seções Obrigatórias**: Todo documento `.md` deve encerrar obrigatoriamente com as seções `## Confidence` (`### Alta`, `### Média`, `### Baixa`) e `## Validação Humana Necessária`.

---

## 🏷️ 2. Convenções de Nomenclatura

- **Diretórios e Arquivos**:
  - Nomes de documentos principais em caixa alta com underlines (`ARCHITECTURE.md`, `BOOTSTRAP_PROJECT.md`).
  - Nomes de arquivos de código JavaScript em `camelCase` ou minúsculas (ex: `streakService.js`, `atividades.js`).
- **Banco de Dados (PostgreSQL)**:
  - Tabelas no singular/plural minúsculo.
  - Colunas obrigatoriamente com o prefixo de 2 letras da entidade (`us_*`, `di_*`, `me_*`, `at_*`).

---

## ✏️ 3. Regras de Edição e Criação de Arquivos

### Quando Criar Novos Documentos
- **PERMITIDO**: Criar novos documentos apenas se uma nova subcategoria técnica for adicionada em `docs/` ou se for um artefato analítico gerado por auditoria em `.meta/`.
- **PROIBIDO**: Criar arquivos `.md` aleatórios ou duplicados na raiz do repositório.

### Quando NÃO Criar Novos Documentos
- Se o assunto puder ser acomodado em um dos documentos padrão já existentes ([.ai/MEMORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/MEMORY.md), [docs/SPEC.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/SPEC.md), [docs/PATTERNS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/PATTERNS.md)).

---

## 🧠 4. Atualização de Memória, Decisões e Changelog

- **Quando atualizar `MEMORY.md`**: Atualizar em [.ai/MEMORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/MEMORY.md) sempre que um fato permanente for verificado (ex: inclusão de nova coluna em tabela, novos endpoints ou bibliotecas).
- **Quando atualizar `DECISIONS.md`**: Adicionar uma nova ADR em [docs/DECISIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/DECISIONS.md) sempre que houver mudança arquitetural relevante (ex: inclusão de middleware de autenticação ou refatoração de DB).
- **Quando atualizar `CHANGELOG_AI.md`**: Adicionar uma entrada em [CHANGELOG_AI.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/CHANGELOG_AI.md) ao término de cada tarefa ou prompt que altere arquivos no repositório.

---

## 🚫 5. Política Anti-Duplicação e Preservação de Contexto

- **Zero Duplicação**: Não repita contratos de API em múltiplos lugares. O contrato autoritativo reside em [docs/SPEC.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/SPEC.md). Outros documentos devem referenciá-lo via link.
- **Preservação**: Nunca apague históricos de decisões antigas nem logs passados de alteração por IAs.

---

## 🔍 6. Informações Inferidas e Rastreabilidade

- **Marcação de Inferência**: Se uma informação não for comprovada pelo código-fonte (ex: suposição sobre uso futuro de banco ou portas), ela DEVE ser marcada explicitamente com **`**Inferência**`**.
- **Rastreabilidade**: Cite sempre o caminho exato do arquivo, métodos e números de linha (`backend/src/routes/login.js#L30-L45`).

---

## 🔄 7. Política para Reorganização Futura

Caso uma reorganização documental seja necessária no futuro:
1. Mantenha os 3 arquivos da raiz (`README.md`, `CHANGELOG.md`, `CHANGELOG_AI.md`).
2. Mantenha os diretórios padrão `.ai/`, `.meta/` e `docs/`.
3. Atualize **imediatamente** todos os hiperlinks cruzados para que não existam links quebrados.

---

## Confidence

### Alta
- Convenções estabelecidas com base nas melhores práticas operacionais de engenharia assistida por IA.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Nenhuma. Manual operacional de uso interno para agentes de IA.
