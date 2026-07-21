# ARCHITECTURE.md — Documentação de Arquitetura e Engenharia do Sistema

Este documento descreve a arquitetura de software, camadas, fluxo de dados e diagrama de relacionamento de dados do projeto **XP Diário**.

---

## 🏛️ Visão Geral da Arquitetura

O sistema é desenhado na arquitetura de **Monolito Modular Híbrido**, combinando servimento de páginas estáticas e APIs RESTful em uma única instância do servidor Express.

```
+-----------------------------------------------------------------------------------+
|                              CLIENTE (Navegador Web)                              |
|   Páginas HTML + JS Vanilla + Bootstrap 5.3 + FontAwesome                        |
|   (index.html, app.html, materias.html, metas.html, streak.html)                  |
+-----------------------------------------------------------------------------------+
                                         |
                                         | HTTP GET (Páginas) / HTTP REST JSON (APIs)
                                         v
+-----------------------------------------------------------------------------------+
|                            SERVIDOR HTTP (Node.js / Express)                      |
|                                                                                   |
|  [Static Middleware] express.static('backend/public')                             |
|                                                                                   |
|  [Camada de Roteamento] - backend/src/routes/                                    |
|   ├── /api/login      -> login.js                                             |
|   ├── /api/cadastro   -> cadastro.js                                          |
|   ├── /api/materias   -> materias.js                                          |
|   ├── /api/metas      -> metas.js                                             |
|   ├── /api/atividades -> atividades.js                                        |
|   ├── /api/streak     -> streak.js                                            |
|   └── /api/progresso  -> progresso.js                                         |
|                                                                                   |
|  [Camada de Serviços] - backend/src/services/                                     |
|   └── streakService.js (Cálculo de streak e sequência)                            |
+-----------------------------------------------------------------------------------+
                                         |
                                         | SQL queries via pg.Pool
                                         v
+-----------------------------------------------------------------------------------+
|                        BANCO DE DADOS RELACIONAL (PostgreSQL)                     |
|  Hospedado no Neon Database (Serverless)                                          |
|  Tabelas: usuarios, disciplina, meta, atividade                                   |
+-----------------------------------------------------------------------------------+
```

---

## 📦 Detalhamento das Camadas

### 1. Camada de Apresentação (Frontend)
- **Localização**: [backend/public/](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/public/)
- **Padrão**: Single/Multi Page Application baseada em HTML5 e Vanilla JS.
- **Gerenciamento de Estado**: O token JWT gerado é mantido no `localStorage` do navegador sob a chave `xp_diario_token`. As chamadas à API são realizadas assincronamente via `fetch()` nativo.

### 2. Camada de Roteamento e Controladores (Backend)
- **Ponto de Entrada**: [backend/server.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/server.js)
- **Rotas**: Módulos `Express Router` mapeados em [backend/src/routes/](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/routes/).
- **Responsabilidade**: Validação inicial de requisições, execução de consultas SQL e retorno de respostas JSON.

### 3. Camada de Serviços e Regras de Negócio
- **Módulo Principal**: [backend/src/services/streakService.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/services/streakService.js)
- **Responsabilidade**: Isolamento do algoritmo de cálculo de datas consecutivas.
- **Débito Identificado**: Regras de negócio de progresso e atividades estão acopladas diretamente nos arquivos de rota (`progresso.js` e `atividades.js`) sem camada de serviço dedicada.

### 4. Camada de Persistência (Banco de Dados)
- **Conexão**: Isolada em [backend/src/config/db.js](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/backend/src/config/db.js).
- **Tecnologia**: PostgreSQL Serverless via Neon Database.
- **Driver**: Módulo `pg` utilizando `Pool` de conexões.

---

## 🗄️ Modelo de Entidade e Relacionamento (ERD)

```mermaid
erDiagram
    USUARIOS {
        INT us_id PK
        VARCHAR us_nome
        VARCHAR us_email UK
        VARCHAR us_senha_hash
        INT us_tentativas_falhas
        TIMESTAMP us_bloqueado_ate
        TIMESTAMP us_criado_em
    }

    DISCIPLINA {
        INT di_id PK
        VARCHAR di_disciplina
        VARCHAR di_dificuldade
        TEXT di_descricao
        VARCHAR di_cor
    }

    META {
        INT me_id PK
        VARCHAR me_tipo
        INT me_tempo_min
        DATE me_data_inicio
        INT me_disciplina FK
    }

    ATIVIDADE {
        INT at_id PK
        INT at_disciplina FK
        INT at_tempo_min
        INT at_tarefas_concluidas
        DATE at_data
        VARCHAR at_descricao
        TIMESTAMP at_criado_em
    }

    DISCIPLINA ||--o{ META : "organiza (1:N)"
    DISCIPLINA ||--o{ ATIVIDADE : "recebe (1:N)"
```

### Relacionamentos do Domínio
- **Disciplina -> Meta (1:N)**: Uma disciplina pode possuir múltiplas metas associadas (`me_disciplina` referencia `di_id`).
- **Disciplina -> Atividade (1:N)**: Uma disciplina registra múltiplas atividades de estudo (`at_disciplina` referencia `di_id`).
- **Usuários**: Atualmente opera de forma desacoplada dos dados de disciplina/meta/atividade (**Gargalo de Multi-tenancy identificado na auditoria**).

---

## 🔒 Fluxo de Autenticação e Segurança Auditado

```mermaid
sequenceDiagram
    participant Cliente as Cliente (Navegador)
    participant Server as Server (server.js)
    participant Route as Route (/api/login)
    participant DB as PostgreSQL (Neon DB)

    Cliente->>Server: POST /api/login { email, senha }
    Server->>Route: Encaminha requisição
    Route->>DB: SELECT * FROM usuarios WHERE us_email = $1
    DB-->>Route: Retorna dados do usuário
    Route->>Route: Valida se conta está bloqueada (us_bloqueado_ate)
    Route->>Route: Compara senha via bcrypt.compare()
    alt Login Sucesso
        Route->>DB: UPDATE usuarios SET us_tentativas_falhas = 0
        Route->>Route: Gera token JWT (expira 24h)
        Route-->>Cliente: 200 OK { token, mensagem }
        Cliente->>Cliente: Salva token no localStorage
    else Credenciais Inválidas
        Route->>DB: UPDATE usuarios SET us_tentativas_falhas = +1
        Route-->>Cliente: 401 Unauthorized { erro: "Credenciais inválidas." }
    end
```

---

## 🔗 Referências com Outros Documentos

- Especificação técnica das rotas: [docs/SPEC.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/SPEC.md).
- Fatos e Schemas confirmados: [.ai/MEMORY.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/.ai/MEMORY.md).
- Registro de Decisões Arquiteturais: [docs/DECISIONS.md](file:///c:/Users/Dan13/OneDrive/Documentos/Projetos%20dev/Pessoais/xp-diario/docs/DECISIONS.md).

---

## Confidence

### Alta
- Estrutura de camadas e diagramas validados contra a implementação em `backend/server.js`, `backend/src/` e scripts SQL em `backend/sql/`.

### Média
- ERD para as tabelas `disciplina` e `meta` deduzido do uso nas rotas SQL devido à ausência dos arquivos DDL em `backend/sql/`.

### Baixa
- N/A

---

## Validação Humana Necessária
- Confirmação sobre a inclusão de chave estrangeira `us_id` nas tabelas `disciplina`, `meta` e `atividade` para implementação do isolamento de dados por usuário.
