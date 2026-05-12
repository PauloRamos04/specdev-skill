# Especificação de API — [NOME DO ENDPOINT]

<!-- TEMPLATE: api-spec v1.0 | SPECDEV Skill -->
<!-- Data: YYYY-MM-DD | Projeto: [NOME DO PROJETO] -->

---

## Feature Overview

<!-- FILL: O que este endpoint faz e por que existe. -->
<!-- MIN: 20 words -->

---

## Problem Being Solved

<!-- FILL: Qual necessidade do sistema ou do usuário este endpoint atende. -->
<!-- MIN: 15 words -->

---

## API Definition

**Método HTTP:** <!-- FILL: GET / POST / PUT / PATCH / DELETE -->
**Path:** `<!-- FILL: /api/v1/recurso -->`
**Autenticação:** <!-- FILL: Bearer JWT / API Key / Nenhuma -->
**Autorização:** <!-- FILL: Roles ou permissões necessárias -->

---

## Business Rules

<!-- FILL: Regras de negócio específicas deste endpoint. -->

1. <!-- FILL -->
2. <!-- FILL -->
3. <!-- FILL -->

---

## Impacted Files / Modules

| Arquivo / Módulo | Motivo | Tipo de alteração |
|---|---|---|
| <!-- FILL --> | <!-- FILL --> | criar / modificar / deletar |

---

## Input / Output Contracts

### Request

**Headers obrigatórios:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  // FILL: schema de entrada com tipos e exemplos
}
```

**Validações de entrada:**
| Campo | Tipo | Obrigatório | Regra de validação |
|---|---|---|---|
| <!-- FILL --> | <!-- FILL --> | Sim / Não | <!-- FILL --> |

### Responses

**200 / 201 — Sucesso:**
```json
{
  // FILL: schema de resposta de sucesso
}
```

**400 — Bad Request:**
```json
{
  "error": "VALIDATION_ERROR",
  "message": "<!-- FILL: mensagem de erro -->",
  "fields": []
}
```

**401 — Unauthorized:**
```json
{
  "error": "UNAUTHORIZED",
  "message": "Token inválido ou expirado"
}
```

**403 — Forbidden:**
```json
{
  "error": "FORBIDDEN",
  "message": "Permissão insuficiente"
}
```

**404 — Not Found:**
```json
{
  "error": "NOT_FOUND",
  "message": "<!-- FILL: recurso não encontrado -->"
}
```

**422 — Unprocessable Entity:**
```json
{
  "error": "BUSINESS_RULE_VIOLATION",
  "message": "<!-- FILL: violação de regra de negócio -->"
}
```

**500 — Internal Server Error:**
```json
{
  "error": "INTERNAL_ERROR",
  "message": "Erro interno do servidor"
}
```

---

## Acceptance Criteria

**Cenário 1: Requisição válida**
- **Dado que** o usuário está autenticado e possui permissão
- **Quando** envia requisição com dados válidos
- **Então** recebe resposta 200/201 com o schema esperado

**Cenário 2: <!-- FILL: cenário de erro -->**
- **Dado que** <!-- FILL -->
- **Quando** <!-- FILL -->
- **Então** <!-- FILL -->

**Cenário 3: Token ausente ou inválido**
- **Dado que** o usuário não está autenticado
- **Quando** tenta acessar o endpoint
- **Então** recebe 401 com mensagem clara

---

## Technical Risks

| Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|
| <!-- FILL --> | Alta / Média / Baixa | Alto / Médio / Baixo | <!-- FILL --> |

---

## Suggested Implementation Plan

**Fase 1 — Estrutura**
- Criar controller com método handler
- Registrar rota no router

**Fase 2 — Lógica de negócio**
- Implementar service com regras
- Integrar com repositório/banco

**Fase 3 — Validação e testes**
- Adicionar middleware de validação de entrada
- Escrever testes unitários e de integração

---

## Validation Checklist

- [ ] Endpoint registrado e acessível
- [ ] Todos os status codes implementados
- [ ] Autenticação/autorização verificada
- [ ] Validações de entrada com mensagens claras
- [ ] Padrão de resposta do projeto seguido
- [ ] Testes cobrindo cenários de sucesso e erro
- [ ] Rate limiting configurado (se necessário)
- [ ] Logs de auditoria registrados (se necessário)
- [ ] Documentação OpenAPI/Swagger atualizada
