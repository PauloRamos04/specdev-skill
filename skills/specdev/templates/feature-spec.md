# Especificação Técnica — [NOME DA FEATURE]

<!-- TEMPLATE: feature-spec v1.0 | SPECDEV Skill -->
<!-- Data: YYYY-MM-DD | Projeto: [NOME DO PROJETO] -->

---

## Feature Overview

<!-- FILL: Descreva em 1-3 parágrafos o que é essa feature, seu propósito e como se encaixa no sistema. -->
<!-- MIN: 30 words -->

> Exemplo: "O módulo de autenticação JWT permite que usuários registrados obtenham um token de acesso após informar credenciais válidas. O token é utilizado em todas as requisições subsequentes para verificar identidade e permissões."

---

## Problem Being Solved

<!-- FILL: Qual problema essa feature resolve? Para quem? Qual o impacto de não tê-la? -->
<!-- MIN: 20 words -->

> Exemplo: "Atualmente o sistema não possui controle de acesso, permitindo que qualquer usuário acesse recursos protegidos. Isso representa risco de segurança e impede a personalização de experiência por perfil."

---

## Business Rules

<!-- FILL: Liste todas as regras de negócio como itens numerados. Seja específico — evite generalidades. -->
<!-- MIN: 3 rules -->

1. <!-- FILL: Regra 1 -->
2. <!-- FILL: Regra 2 -->
3. <!-- FILL: Regra 3 -->

> Exemplo:
> 1. O e-mail deve ser único no sistema e estar previamente cadastrado.
> 2. A senha deve ter no mínimo 8 caracteres.
> 3. O token JWT expira em 24 horas.
> 4. Após 5 tentativas inválidas, o login é bloqueado por 15 minutos.

---

## Impacted Files / Modules

<!-- FILL: Liste todos os arquivos e módulos que serão criados, modificados ou deletados. -->

| Arquivo / Módulo | Motivo | Tipo de alteração |
|---|---|---|
| <!-- FILL: path --> | <!-- FILL: reason --> | criar / modificar / deletar |

> Exemplo:
> | Arquivo / Módulo | Motivo | Tipo de alteração |
> |---|---|---|
> | `src/controllers/auth.controller.ts` | Novo endpoint de login | criar |
> | `src/services/auth.service.ts` | Lógica de validação e geração de token | criar |
> | `src/middleware/auth.middleware.ts` | Verificação de token nas rotas protegidas | criar |
> | `src/routes/index.ts` | Registrar rotas de autenticação | modificar |
> | `src/config/jwt.config.ts` | Configuração de segredo e expiração do JWT | criar |

---

## Input / Output Contracts

<!-- FILL: Para cada operação principal, descreva entradas, saídas e erros possíveis. -->
<!-- MIN: 1 operation -->

### Operação: <!-- FILL: Nome da operação -->

**Entrada:**
| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| <!-- FILL --> | <!-- FILL --> | Sim / Não | <!-- FILL --> |

**Saída (sucesso):**
```json
{
  // FILL: exemplo de resposta de sucesso
}
```

**Erros:**
| Código | Mensagem | Condição |
|---|---|---|
| <!-- FILL --> | <!-- FILL --> | <!-- FILL --> |

---

## Acceptance Criteria

<!-- FILL: Descreva os critérios de aceite em formato BDD (Given/When/Then) ou como checklist numerado. -->
<!-- MIN: 3 scenarios -->

**Cenário 1: <!-- FILL: nome -->**
- **Dado que** <!-- FILL -->
- **Quando** <!-- FILL -->
- **Então** <!-- FILL -->

**Cenário 2: <!-- FILL: nome -->**
- **Dado que** <!-- FILL -->
- **Quando** <!-- FILL -->
- **Então** <!-- FILL -->

**Cenário 3 (erro): <!-- FILL: nome -->**
- **Dado que** <!-- FILL -->
- **Quando** <!-- FILL -->
- **Então** <!-- FILL -->

---

## Technical Risks

<!-- FILL: Identifique riscos técnicos, sua probabilidade, impacto e como mitigar. -->
<!-- MIN: 2 risks -->

| Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|
| <!-- FILL --> | Alta / Média / Baixa | Alto / Médio / Baixo | <!-- FILL --> |

---

## Suggested Implementation Plan

<!-- FILL: Divida a implementação em fases ordenadas. Estime o escopo de cada fase. -->
<!-- MIN: 3 phases -->

**Fase 1 — <!-- FILL: nome -->**
- <!-- FILL: tarefa -->
- <!-- FILL: tarefa -->

**Fase 2 — <!-- FILL: nome -->**
- <!-- FILL: tarefa -->
- <!-- FILL: tarefa -->

**Fase 3 — <!-- FILL: nome -->**
- <!-- FILL: tarefa -->
- <!-- FILL: tarefa -->

---

## Validation Checklist

<!-- FILL: Lista de verificação final antes de considerar a feature completa. -->

- [ ] Todos os endpoints retornam o padrão de resposta do projeto
- [ ] Validações de entrada implementadas e testadas
- [ ] Cenários de erro tratados com mensagens claras
- [ ] Testes unitários cobrindo regras de negócio críticas
- [ ] Testes de integração para fluxos principais
- [ ] Documentação da API atualizada (se aplicável)
- [ ] Sem secrets hardcoded no código
- [ ] Code review realizado
- [ ] <!-- FILL: critério específico da feature -->
- [ ] <!-- FILL: critério específico da feature -->
