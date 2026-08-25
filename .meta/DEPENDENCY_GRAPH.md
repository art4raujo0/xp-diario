# DEPENDENCY_GRAPH.md — Grafo de Dependências e Relações de Módulos

Este documento analítico mapeia as dependências externas do `package.json`, as dependências internas entre arquivos JavaScript e os relacionamentos de importação do projeto **XP Diário**.

---

## 📦 1. Grafo de Dependências Externas (`package.json`)

```
backend/package.json
 ├── express (^5.2.1)             --> Servidor HTTP e Roteamento REST
 ├── pg (^8.20.0)                 --> Cliente Driver PostgreSQL
 ├── jsonwebtoken (^9.0.3)        --> Geração de Tokens JWT
 ├── bcrypt (^6.0.0)             --> Hashing e Validação de Senhas
 ├── dayjs (^1.11.20)             --> Manipulação e Cálculo de Datas
 ├── dotenv (^17.4.2)            --> Variáveis de Ambiente (.env)
 └── cors (^2.8.6)              --> Habilitação de CORS
```

---

## 🔗 2. Grafo de Módulos Internos do Backend

```mermaid
graph TD
    SERVER["backend/server.js"] --> CONFIG_DB["src/config/db.js"]
    SERVER --> ROUTE_LOGIN["src/routes/login.js"]
    SERVER --> ROUTE_CADASTRO["src/routes/cadastro.js"]
    SERVER --> ROUTE_MATERIAS["src/routes/materias.js"]
    SERVER --> ROUTE_METAS["src/routes/metas.js"]
    SERVER --> ROUTE_ATIVIDADES["src/routes/atividades.js"]
    SERVER --> ROUTE_PROGRESSO["src/routes/progresso.js"]
    SERVER --> ROUTE_STREAK["src/routes/streak.js"]

    ROUTE_LOGIN --> CONFIG_DB
    ROUTE_CADASTRO --> CONFIG_DB
    ROUTE_MATERIAS --> CONFIG_DB
    ROUTE_METAS --> CONFIG_DB
    ROUTE_ATIVIDADES --> CONFIG_DB
    ROUTE_PROGRESSO --> CONFIG_DB
    ROUTE_STREAK --> CONFIG_DB

    ROUTE_STREAK --> SERVICE_STREAK["src/services/streakService.js"]
    SERVICE_STREAK --> DAYJS["dayjs (npm)"]
    
    ROUTE_LOGIN --> BCRYPT["bcrypt (npm)"]
    ROUTE_LOGIN --> JWT["jsonwebtoken (npm)"]
    ROUTE_CADASTRO --> BCRYPT
    ROUTE_CADASTRO --> JWT
    CONFIG_DB --> PG["pg Pool (npm)"]
```

---

## 🌐 3. Grafo de Dependências Frontend -> Backend

```mermaid
graph LR
    subgraph Frontend [backend/public/]
        LOGIN_JS["login.js"]
        APP_JS["app.js (Dashboard)"]
        MATERIAS_HTML["materias.html (Inline Script)"]
        METAS_HTML["metas.html (Inline Script)"]
        STREAK_HTML["streak.html (Inline Script)"]
    end

    subgraph Backend [backend/src/routes/]
        API_LOGIN["/api/login"]
        API_STREAK["/api/streak"]
        API_PROGRESSO["/api/progresso"]
        API_MATERIAS["/api/materias"]
        API_METAS["/api/metas"]
    end

    LOGIN_JS -->|POST| API_LOGIN
    APP_JS -->|GET| API_STREAK
    APP_JS -->|GET| API_PROGRESSO
    MATERIAS_HTML -->|GET/POST/PUT/DELETE| API_MATERIAS
    METAS_HTML -->|GET/POST/PUT/DELETE| API_METAS
    METAS_HTML -->|GET| API_MATERIAS
    STREAK_HTML -->|GET| API_STREAK
```

---

## Confidence

### Alta
- Todas as importações de módulos Node.js (`require(...)`) e chamadas `fetch()` no cliente foram extraídas dos arquivos de código em `backend/`.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Nenhuma. Grafo derivado dos imports estáticos do código.
