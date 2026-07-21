# PATTERNS.md — Guia de Padrões e Convenções de Código

Este documento especifica os padrões de engenharia de software, convenções de código, estilos e arquitetura aplicados no projeto **XP Diário**.

---

## 🗄️ 1. Padrões de Banco de Dados e SQL

### Convenção Húngara / Prefixo por Entidade
Todas as tabelas do PostgreSQL utilizam o padrão de colunas prefixadas por duas letras que identificam o domínio:

- **Tabela `usuarios`** -> Prefixo `us_`
  - `us_id`, `us_nome`, `us_email`, `us_senha_hash`, `us_tentativas_falhas`, `us_bloqueado_ate`, `us_criado_em`.
- **Tabela `disciplina`** -> Prefixo `di_`
  - `di_id`, `di_disciplina`, `di_dificuldade`, `di_descricao`, `di_cor`.
- **Tabela `meta`** -> Prefixo `me_`
  - `me_id`, `me_tipo`, `me_tempo_min`, `me_data_inicio`, `me_disciplina`.
- **Tabela `atividade`** -> Prefixo `at_`
  - `at_id`, `at_disciplina`, `at_tempo_min`, `at_tarefas_concluidas`, `at_data`, `at_descricao`, `at_criado_em`.

### Parametrização SQL Contra SQL Injection
Consultas executadas via `pool.query()` DEVEM utilizar marcadores sanitizados de parâmetros do PostgreSQL (`$1`, `$2`, `$3...`). É expressamente proibido concatenar strings diretamente em queries SQL.

```javascript
// ✅ PADRÃO CORRETO
const result = await pool.query(
  'SELECT * FROM usuarios WHERE us_email = $1',
  [email]
);

// ❌ PADRÃO PROIBIDO (Vulnerável a SQL Injection)
const result = await pool.query(`SELECT * FROM usuarios WHERE us_email = '${email}'`);
```

---

## 🌐 2. Padrões de API REST e HTTP

### Estrutura de Resposta JSON
- **Respostas de Sucesso**: Retornam status `200 OK` ou `201 Created` contendo dados estruturados em JSON.
- **Respostas de Erro**: DEVEM padronizar mensagens sob a chave `"erro"` em português e utilizar códigos HTTP adequados:
  - `400 Bad Request`: Erros de validação de dados de entrada.
  - `401 Unauthorized`: Credenciais de login inválidas.
  - `403 Forbidden`: Conta bloqueada temporariamente.
  - `404 Not Found`: Recurso não encontrado por ID.
  - `409 Conflict`: Cadastro duplicado (ex: e-mail ou nome de matéria existente).
  - `500 Internal Server Error`: Falhas inesperadas ou exceções de banco de dados.

```javascript
// ✅ Padrão de Resposta de Erro
return res.status(400).json({ erro: "Nome da matéria é obrigatório" });
```

---

## 🛡️ 3. Padrão de Tratamento de Dependências do Banco

Quando uma rota depende de uma tabela que pode não ter sido criada no ambiente do usuário, utiliza-se a função utilitária de captura do código de erro PostgreSQL `42P01` (`undefined_table`):

```javascript
function tratarErroDependenciaBanco(error, res) {
  if (error && error.code === "42P01") {
    return res.status(500).json({
      erro: "Tabela atividade nao encontrada. Execute o script SQL da funcionalidade de progresso."
    });
  }
  return null;
}
```

---

## 📅 4. Padrão de Manipulação de Datas

- **Armazenamento no DB**: Colunas de data pura utilizam o tipo `DATE` do Postgres (`YYYY-MM-DD`). Timestamps utilizam `TIMESTAMP` (ISO UTC).
- **Manipulação no Backend**: Utilização da biblioteca `dayjs` ou utilitários nativos `Date` com normalização de string de 10 caracteres (`YYYY-MM-DD`).

```javascript
// Normalização de data YYYY-MM-DD
function normalizarData(valor) {
  if (!valor) {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
  }
  return String(valor).slice(0, 10);
}
```

---

## 🎨 5. Padrões de Frontend

- **Estilização Visual**: Utilização das variáveis de cor do tema XP Diário:
  - Cor Roxo Principal: `#6A49F2` / Hover: `#583cd3`
  - Fundo do Painel: `#F6F8FB`
  - Texto Principal: `#2F2F41`
- **Manipulação Dinâmica do DOM**: Utilização de `fetch()` assíncrono com atualização de classes do Bootstrap (`d-none` para alternar visibilidade de formulários/estados vazios).

---

## Confidence

### Alta
- Padrões de nomenclatura SQL e tratamento de respostas HTTP extraídos e validados diretamente nas rotas em `backend/src/routes/*.js`.

### Média
- N/A

### Baixa
- N/A

---

## Validação Humana Necessária
- Nenhuma. Padrões documentados a partir da base de código existente.
