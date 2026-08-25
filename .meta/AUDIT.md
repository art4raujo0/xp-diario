# Relatório de Auditoria TÉcnica: XP Diário

**Data da Auditoria:** 21 de Julho de 2026  
**Escopo:** Todo o repositório (`backend/`, `docs/`, `.vscode/`, `README.md`)  
**Status do Projeto:** Em Desenvolvimento / MVP Funcional  

---

## 1. Arquitetura

O **XP Diário** é estruturado como um **Monolito Híbrido (REST API + Servidor de Arquivos Estáticos)** construído em **Node.js/Express** com **PostgreSQL**.

### Estrutura de Camadas

```
+-------------------------------------------------------------------+
|                        Camada de Apresentação                     |
|  HTML5 + Vanilla JS + Bootstrap 5.3 (CDN) em backend/public/      |
+-------------------------------------------------------------------+
                                 | (Fetch API / REST)
                                 v
+-------------------------------------------------------------------+
|                   Camada de Roteamento (Express)                  |
|  backend/server.js -> backend/src/routes/*.js                     |
+-------------------------------------------------------------------+
                                 |
                                 v
+-------------------------------------------------------------------+
|               Camada de Serviços / Regras de Negócio              |
|  backend/src/services/streakService.js                            |
|  (Nota: regras de progresso/atividades estão acopladas nas rotas) |
+-------------------------------------------------------------------+
                                 | (SQL queries via pg.Pool)
                                 v
+-------------------------------------------------------------------+
|                 Camada de Persistência / Dados                    |
|  PostgreSQL (Neon Serverless) via driver pg                       |
+-------------------------------------------------------------------+
```

### Características Arquiteturais
- **Backend**: Express.js configurado para servir a API REST em `/api/*` e expor os arquivos estáticos da pasta `backend/public/`.
- **Frontend**: Páginas HTML independentes (`index.html`, `app.html`, `materias.html`, `metas.html`, `streak.html`) consumindo a API REST via `fetch()` nativo.
- **Autenticação**: Baseada em tokens JWT (`jsonwebtoken`) e criptografia de senha com `bcrypt`. **Importante:** A validação de token via Middleware no backend não foi implementada; os endpoints operam em modo global/aberto.
- **Persistência**: PostgreSQL hospedado na nuvem (Neon Database), utilizando o driver nativo `pg` com pool de conexões (`pg.Pool`).

---

## 2. Módulos do Sistema

O sistema é dividido nos seguintes módulos funcionais:

| Módulo | Componentes no Backend | Telas / Frontend | Descrição |
| :--- | :--- | :--- | :--- |
| **Autenticação & Usuários** | `src/routes/login.js`<br>`src/routes/cadastro.js` | `public/index.html`<br>`public/login.js` | Cadastro de usuários, login com JWT e política de bloqueio por tentativas falhas. |
| **Disciplinas / Matérias** | `src/routes/materias.js` | `public/materias.html` | CRUD de disciplinas de estudo com validação de duplicidade e atribuição de cores/dificuldade. |
| **Metas de Estudo** | `src/routes/metas.js` | `public/metas.html` | CRUD de metas periódicas (diária, semanal, mensal) vinculadas a disciplinas. |
| **Atividades de Estudo** | `src/routes/atividades.js` | *Sem tela dedicada (alimentada via API)* | Registro de sessões de estudo (tempo em minutos e tarefas concluídas). |
| **Sequência (Streak)** | `src/routes/streak.js`<br>`src/services/streakService.js` | `public/app.html`<br>`public/streak.html` | Cálculo de dias consecutivos de estudo. |
| **Progresso** | `src/routes/progresso.js` | `public/app.html`<br>`public/app.js` | Consolidação do tempo estudado versus metas ativas. |

---

## 3. Tecnologias Utilizadas

### Backend
- **Node.js**: Runtime de execução (CommonJS).
- **Express.js (v5.2.1)**: Framework web HTTP.
- **PostgreSQL (Neon Serverless)**: Banco de dados relacional.
- **`pg` (v8.20.0)**: Cliente de conexão PostgreSQL para Node.js.
- **`jsonwebtoken` (v9.0.3)**: Geração de tokens de autenticação.
- **`bcrypt` (v6.0.0)**: Hashing de senhas.
- **`dayjs` (v1.11.20)**: Manipulação e cálculo de datas.
- **`dotenv` (v17.4.2)**: Carregamento de variáveis de ambiente.
- **`cors` (v2.8.6)**: Habilitação de Cross-Origin Resource Sharing.

### Frontend
- **HTML5 & CSS3**: Estruturação e estilização customizada.
- **JavaScript Vanilla (ES6+)**: Lógica do cliente, interatividade e consumo de APIs.
- **Bootstrap (v5.3.3 via CDN)**: Grid e componentes visuais de UI.
- **FontAwesome (v6.0.0 via CDN)**: Biblioteca de ícones.

### Ferramentas & Modelagem
- **Mermaid.js**: Diagramação em código.
- **VS Code**: Ambiente de desenvolvimento (com configuração em `.vscode/launch.json`).

---

## 4. Dependências

### Mapeadas no `backend/package.json`
```json
"dependencies": {
  "bcrypt": "^6.0.0",
  "cors": "^2.8.6",
  "dayjs": "^1.11.20",
  "dotenv": "^17.4.2",
  "express": "^5.2.1",
  "jsonwebtoken": "^9.0.3",
  "pg": "^8.20.0"
}
```

### Ausência de `devDependencies`
Não há ferramentas de desenvolvimento declaradas:
- Sem **`nodemon`** para live-reload em desenvolvimento.
- Sem ferramentas de testes automatizados (**`jest`**, **`mocha`**, **`supertest`**).
- Sem linters/formatadores (**`eslint`**, **`prettier`**).
- Script de teste padrão não configurado: `"test": "echo \"Error: no test specified\" && exit 1"`.

---

## 5. Padrões Identificados

1. **Convenção de Nomenclatura no Banco de Dados (Prefixos Húngaros/Entidade)**:
   - Tabela `usuarios`: `us_id`, `us_nome`, `us_email`, `us_senha_hash`, `us_tentativas_falhas`, `us_bloqueado_ate`, `us_criado_em`.
   - Tabela `disciplina`: `di_id`, `di_disciplina`, `di_dificuldade`, `di_descricao`, `di_cor`.
   - Tabela `meta`: `me_id`, `me_tipo`, `me_tempo_min`, `me_data_inicio`, `me_disciplina`.
   - Tabela `atividade`: `at_id`, `at_disciplina`, `at_tempo_min`, `at_tarefas_concluidas`, `at_data`, `at_descricao`, `at_criado_em`.

2. **Arquitetura de Diretórios Modular**:
   - Rotas em `backend/src/routes/` separadas por entidade.
   - Conexão de banco isolada em `backend/src/config/db.js`.
   - Scripts SQL organizados em `backend/sql/`.

3. **Compatibilidade com Senhas Legadas**:
   - Em `login.js`, há tratamento explícito para senhas hash bcrypt (`$2...`) e senhas em texto puro (`us_senha`).

---

## 6. Documentos Existentes

Os seguintes documentos e artefatos foram encontrados no repositório:

1. **`README.md`** (Raiz do projeto — 11 bytes, apenas título).
2. **`docs/ARTEFATOS_VISUAIS_ATUALIZADOS.md`**: Consolidação textual e Mermaid dos diagramas.
3. **`docs/DIAGRAMAS_TELAS_USUARIO_FINAL.md`**: Fluxogramas dos casos de uso das telas.
4. **`docs/SPRINT_TELAS_USUARIO_FINAL.md`**: Visão Scrum e escopo entregue na Sprint.
5. **Diagramas Rasterizados (Imagens)**:
   - `docs/DER.png`
   - `docs/Diagrama de Classe.png`
   - `docs/Diagrama de caso de Uso.png`
   - `docs/Fluxograma N1.jpeg`
   - `docs/Fluxograma N2.jpeg`
6. **Diagramas em Código (Mermaid)**:
   - `docs/mermaid/DER.mmd`
   - `docs/mermaid/Diagrama de Classe.mmd`
   - `docs/mermaid/Diagrama de caso de Uso.mmd`
   - `docs/mermaid/Fluxograma N1.mmd`
   - `docs/mermaid/Fluxograma N2.mmd`
7. **Configuração IDE**:
   - `.vscode/launch.json`

---

## 7. Documentos Ausentes

1. **Scripts SQL DDL das Tabelas `disciplina` e `meta`**:
   - A pasta `backend/sql/` possui apenas `001_create_atividade.sql` e `002_create_usuarios.sql`.
   - As tabelas `disciplina` e `meta` não possuem scripts de criação SQL no repositório.
2. **Documentação de API (OpenAPI / Swagger / Postman)**:
   - Não há especificação formal das rotas, parâmetros, tipos de requisição/resposta ou códigos de status HTTP.
3. **Instruções de Instalação e Execução (`README.md` completo)**:
   - Falta guia passo a passo para clonar, instalar dependências (`npm install`), configurar variáveis de ambiente e rodar o servidor (`node server.js`).
4. **Guia de Contribuição e Padrões (`CONTRIBUTING.md` / `ARCHITECTURE.md`)**:
   - Não há orientações sobre branching, commit pattern ou convenções de código.

---

## 8. Duplicações Identificadas

1. **Lógica de Parse e Normalização de Datas**:
   - Função `normalizarData` em `atividades.js` duplica a lógica de parse/validação de datas presente em `parseData` e `formatarData` em `progresso.js`.
2. **Tratamento de Erro de Tabela Inexistente no PostgreSQL**:
   - A função `tratarErroDependenciaBanco(error, res)` (que captura o código Postgres `42P01`) é idêntica em `atividades.js` e `progresso.js`.
3. **Expressão Regular de Validação de E-mail**:
   - A regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` está duplicada em `cadastro.js` e `login.js`.
4. **Estilização e Layout Frontend (CSS Inline/Repeated)**:
   - As regras CSS de layout (`.layout`, `.sidebar`, `.brand`, `.menu-link`) estão duplicadas nos cabeçalhos HTML de `app.html`, `materias.html` e `metas.html`, em vez de estarem centralizadas em um arquivo `.css` compartilhado.

---

## 9. Inconsistências e Vulnerabilidades Auditadas

### 🚨 Riscos Críticos de Segurança e Funcionalidade

1. **Vazamento de Credenciais de Banco de Dados (`Hardcoded Secrets`)**:
   - No arquivo `backend/src/config/db.js` (linha 3), há uma string de conexão de produção do Neon Database contendo usuário e senha gravados diretamente no código fonte:
     ```javascript
     const DATABASE_URL_FALLBACK = 'postgresql://neondb_owner:npg_HR...';
     ```
2. **Ausência de Middleware de Autenticação nas APIs (Multi-tenancy Inexistente)**:
   - O backend gera tokens JWT no login/cadastro, e o frontend envia o cabeçalho `Authorization: Bearer <token>`.
   - **Porém, NENHUMA rota da API faz a validação deste token**.
   - As consultas SQL em `materias.js`, `metas.js`, `atividades.js`, `progresso.js` e `streak.js` não filtram dados pelo ID do usuário (`us_id`). Todas as metas, matérias e atividades são compartilhadas por todos os usuários do sistema.

### ⚠️ Inconsistências de Código e Configuração

3. **Inconsistência na Chave de Resposta de Erro da API**:
   - As rotas `atividades.js`, `cadastro.js`, `login.js`, `materias.js`, `metas.js` e `progresso.js` retornam erros no formato `{ "erro": "..." }`.
   - A rota `streak.js` retorna o erro na chave em inglês `{ "error": "..." }`.
4. **Inconsistência de Arquivo Principal no `package.json`**:
   - O `package.json` especifica `"main": "index.js"`, porém o ponto de entrada da aplicação é `server.js`.
   - Faltam os scripts `"start": "node server.js"` e `"dev": "nodemon server.js"`.
5. **Inconsistência de Porta na Configuração do VS Code**:
   - O servidor Express roda por padrão na porta `3000` (`backend/server.js`), mas o arquivo `.vscode/launch.json` aponta para `http://localhost:8080`.
6. **Inconsistência na Padronização de Idioma nos Tipos de Meta**:
   - Em `progresso.js`, o código aceita `"diaria"` e `"diária"`. No banco/frontend é usado `"diaria"`.

---

## Resumo Executivo da Auditoria

| Categoria | Avaliação | Principais Pontos |
| :--- | :---: | :--- |
| **Arquitetura** | ⚠️ Regulada | Estrutura limpa, mas com lógica de negócio concentrada nas rotas e falta de middleware de auth. |
| **Tecnologias** | ✅ Adequada | Stack moderna e coerente para o propósito do projeto (Node.js, Express, Postgres, Vanilla JS). |
| **Segurança** | 🚨 Crítica | Credenciais de DB expostas no código e endpoints API desprotegidos (sem validação de JWT). |
| **Documentação** | ⚠️ Parcial | Boa documentação visual e funcional em `docs/`, mas `README.md` e scripts SQL DDL estão ausentes. |
| **Manutenibilidade** | ⚠️ Regulada | Duplicações em lógica de datas, tratamento de erros e CSS inline no frontend. |
