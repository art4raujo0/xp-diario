# DECISIONS.md — Registro Histórico de Decisões de Arquitetura (ADR)

Este documento registra historicamente todas as decisões de arquitetura e engenharia tomadas durante a concepção e evolução do projeto **XP Diário**. Decisões passadas não devem ser apagadas, garantindo rastreabilidade histórica.

---

## 📌 ADR-001: Escolha da Stack Node.js / Express e PostgreSQL (Neon DB)

- **Data**: 2026-05-10
- **Contexto**: O projeto necessitava de um ambiente leve, com rápida inicialização e alta compatibilidade para desenvolvimento web e persistência relacional.
- **Decisão**: Adotar Node.js com Express para o backend HTTP e PostgreSQL hospedado na plataforma serverless Neon DB para a persistência de dados.
- **Motivação**: Simplicidade de implantação, ecossistema rico e facilidade de integração com driver nativo `pg`.
- **Alternativas Consideradas**:
  - SQLite local (Descartado devido a limitações em ambiente de produção distribuído).
  - MongoDB (Descartado devido à natureza relacional entre matérias, metas e atividades).
- **Impacto**: Alta velocidade no desenvolvimento inicial do MVP.

---

## 📌 ADR-002: Autenticação via JSON Web Tokens (JWT) no Cliente

- **Data**: 2026-05-15
- **Contexto**: Necessidade de autenticar usuários sem utilizar sessões pesadas baseadas em servidor.
- **Decisão**: Emitir tokens JWT com validade de 24 horas no login/cadastro e armazená-los no `localStorage` do navegador sob a chave `xp_diario_token`.
- **Motivação**: Desacoplamento entre cliente e servidor e permissão de requisições stateless.
- **Alternativas Consideradas**:
  - Express-Session com Cookies HttpOnly (Descartado no protótipo por simplicidade).
- **Impacto**: O cliente envia o token via cabeçalho HTTP `Authorization: Bearer <token>`. (*Nota: O middleware de validação desse token no backend ficou pendente e consta no ROADMAP.md*).

---

## 📌 ADR-003: Algoritmo de Cálculo de Streak Baseado na Tabela de Atividades

- **Data**: 2026-06-01
- **Contexto**: Como determinar se o estudante manteve sua frequência diária de estudos.
- **Decisão**: Criar o serviço [streakService.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/services/streakService.js) que analisa a lista de datas distintas na tabela `atividade` utilizando a biblioteca `dayjs`.
- **Motivação**: Garantir cálculo dinâmico baseado no histórico real gravado, sem depender de cronjobs de atualização de tabela.
- **Alternativas Consideradas**:
  - Campo estático `us_streak` atualizado por gatilhos do banco (Descartado pela complexidade de manutenção).
- **Impacto**: Garantia de integridade do histórico do estudante.

---

## 📌 ADR-004: Estrutura de Monolito Modular Híbrido

- **Data**: 2026-06-10
- **Contexto**: Definir a organização entre os arquivos de frontend e backend.
- **Decisão**: Manter o servidor Express em `backend/server.js` servindo os arquivos estáticos de `backend/public/` via `express.static()`.
- **Motivação**: Simplificar a implantação e evitar problemas de CORS em desenvolvimento local.
- **Alternativas Consideradas**:
  - Repositório separado para Frontend e Backend (Descartado para o escopo inicial).
- **Impacto**: Facilidade de execução com um único comando `node server.js`.

---

## 📌 ADR-005: Adoção do Padrão de Nomenclatura Húngaro para Colunas SQL

- **Data**: 2026-06-15
- **Contexto**: Estabelecer um padrão claro de legibilidade para colunas do banco de dados relacional.
- **Decisão**: Adotar o prefixo de duas letras relativo a cada entidade (`us_*`, `di_*`, `me_*`, `at_*`).
- **Motivação**: Facilitar a leitura de queries complexas com `JOIN` e evitar colisões de nomes de colunas em selects sem aliases.
- **Alternativas Consideradas**:
  - Nomes padrão de colunas sem prefixo (`id`, `nome`, `data`).
- **Impacto**: Código SQL consistente em todas as rotas em `backend/src/routes/`.

---

## Confidence

### Alta
- Decisões históricas extraídas da análise dos padrões arquiteturais ativos na base de código do repositório.

### Média
- Datas aproximadas das ADRs inferidas com base no histórico de criação dos artefatos de documentação (**Inferência**).

### Baixa
- N/A

---

## Validação Humana Necessária
- Confirmação das datas exatas das decisões históricas caso seja necessário alinhamento com registros de commits antigos.
