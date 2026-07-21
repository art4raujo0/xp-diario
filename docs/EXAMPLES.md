# EXAMPLES.md — Exemplos Práticos de Uso e Snippets

Este documento fornece exemplos práticos de utilização das APIs REST, comandos cURL, chamadas `fetch()` em JavaScript e scripts de banco de dados do **XP Diário**.

---

## 📡 1. Exemplos de Requisição de Autenticação

### Cadastro de Usuário (`POST /api/cadastro`)

#### cURL
```bash
curl -X POST http://localhost:3000/api/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Estudante Exemplo",
    "email": "estudante@email.com",
    "senha": "senhaSegura123",
    "confirmarSenha": "senhaSegura123"
  }'
```

#### JavaScript (`fetch`)
```javascript
const resposta = await fetch('/api/cadastro', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    nome: 'Estudante Exemplo',
    email: 'estudante@email.com',
    senha: 'senhaSegura123',
    confirmarSenha: 'senhaSegura123'
  })
});

const dados = await resposta.json();
console.log(dados);
```

---

### Login de Usuário (`POST /api/login`)

#### cURL
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "estudante@email.com",
    "senha": "senhaSegura123"
  }'
```

#### Resposta de Sucesso JSON
```json
{
  "mensagem": "Login realizado com sucesso!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 📚 2. Exemplos de Gestão de Matérias

### Criar Nova Matéria (`POST /api/materias`)

#### cURL
```bash
curl -X POST http://localhost:3000/api/materias \
  -H "Content-Type: application/json" \
  -d '{
    "di_disciplina": "Cálculo I",
    "di_dificuldade": "dificil",
    "di_descricao": "Limites, Derivadas e Integrais",
    "di_cor": "#6a49f2"
  }'
```

#### Resposta JSON
```json
{
  "di_id": 1,
  "di_disciplina": "Cálculo I",
  "di_dificuldade": "dificil",
  "di_descricao": "Limites, Derivadas e Integrais",
  "di_cor": "#6a49f2"
}
```

---

## 🎯 3. Exemplos de Configuração de Metas

### Criar Meta Semanal (`POST /api/metas`)

#### cURL
```bash
curl -X POST http://localhost:3000/api/metas \
  -H "Content-Type: application/json" \
  -d '{
    "me_tipo": "semanal",
    "me_tempo_min": 300,
    "me_disciplina": 1,
    "me_data_inicio": "2026-07-21"
  }'
```

---

## ⏱️ 4. Registrar Atividade de Estudo

### Registrar Sessão (`POST /api/atividades`)

#### cURL
```bash
curl -X POST http://localhost:3000/api/atividades \
  -H "Content-Type: application/json" \
  -d '{
    "at_disciplina": 1,
    "at_tempo_min": 60,
    "at_tarefas_concluidas": 5,
    "at_data": "2026-07-21",
    "at_descricao": "Resolução da Lista 1 de Derivadas"
  }'
```

---

## 📊 5. Obter Indicadores do Dashboard

### Consultar Sequência de Estudos (`GET /api/streak`)

```javascript
const resposta = await fetch('/api/streak');
const dados = await resposta.json();
console.log(`Sequência atual: ${dados.streak} dias`);
```

#### Resposta JSON de Exemplo
```json
{
  "streak": 4,
  "total_registros": 8,
  "dias_registrados": [
    "2026-07-18",
    "2026-07-19",
    "2026-07-20",
    "2026-07-21"
  ]
}
```

### Consultar Progresso das Metas (`GET /api/progresso`)

```javascript
const resposta = await fetch('/api/progresso');
const dados = await resposta.json();
console.log(`Percentual geral: ${dados.resumo.percentualGeral}%`);
```

---

## Confidence

### Alta
- Todos os exemplos de requisição cURL, payloads JSON e trechos JavaScript foram construídos estritamente de acordo com as rotas implementadas em `backend/src/routes/*.js`.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Nenhuma. Exemplos baseados nas rotas ativas do projeto.
