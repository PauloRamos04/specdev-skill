# Especificação Técnica — Autenticação JWT com Refresh Token

<!-- Data: 2026-05-11 | Projeto: API de Gestão de Chamados -->

---

## Feature Overview

O módulo de autenticação JWT permite que usuários registrados obtenham um token de acesso após informar credenciais válidas (e-mail e senha). O token é utilizado em todas as requisições subsequentes para verificar identidade e nível de permissão do usuário.

O fluxo inclui geração de access token (curta duração) e refresh token (longa duração), permitindo renovação de sessão sem que o usuário precise fazer login novamente. Tokens inválidos ou expirados resultam em retorno 401, obrigando nova autenticação.

---

## Problem Being Solved

O sistema atualmente não possui controle de acesso, permitindo que qualquer requisição acesse recursos protegidos independentemente de quem a realiza. Isso representa risco de segurança crítico, impede personalização de experiência por perfil de usuário e inviabiliza auditoria de ações.

A ausência de autenticação bloqueia o desenvolvimento de funcionalidades de permissão, histórico de atividades e isolamento de dados por tenant.

---

## Business Rules

1. O e-mail deve ser único no sistema e estar previamente cadastrado via processo de registro.
2. A senha deve ter no mínimo 8 caracteres, incluindo ao menos uma letra maiúscula e um número.
3. O access token JWT expira em 1 hora após emissão.
4. O refresh token expira em 7 dias e é invalidado após uso (rotação de tokens).
5. Após 5 tentativas de login inválidas consecutivas, a conta é bloqueada por 15 minutos.
6. Tokens revogados explicitamente (logout) não podem ser revalidados, mesmo que ainda estejam dentro do prazo de expiração.
7. O payload do JWT deve conter apenas: userId, email, role e iat/exp. Dados sensíveis nunca são incluídos no token.
8. Apenas usuários com status "ativo" podem autenticar. Contas suspensas recebem 403.

---

## Impacted Files / Modules

| Arquivo / Módulo | Motivo | Tipo de alteração |
|---|---|---|
| `src/controllers/auth.controller.ts` | Endpoints de login, logout e refresh | criar |
| `src/services/auth.service.ts` | Lógica de validação, geração e revogação de tokens | criar |
| `src/middleware/auth.middleware.ts` | Verificação de token nas rotas protegidas | criar |
| `src/repositories/user.repository.ts` | Busca de usuário por e-mail para validação | modificar |
| `src/repositories/token.repository.ts` | Armazenamento de refresh tokens e blacklist | criar |
| `src/routes/auth.routes.ts` | Registro de rotas públicas de autenticação | criar |
| `src/routes/index.ts` | Importar e registrar auth.routes.ts | modificar |
| `src/config/jwt.config.ts` | Segredo JWT, expiração de access e refresh token | criar |
| `src/entities/refresh-token.entity.ts` | Entidade de banco para refresh tokens | criar |
| `prisma/schema.prisma` | Adicionar model RefreshToken | modificar |

---

## Input / Output Contracts

### Operação: POST /api/auth/login

**Entrada:**
| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| email | string | Sim | formato e-mail válido, máx 255 chars |
| password | string | Sim | mínimo 8 chars |

**Saída (sucesso — 200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "a1b2c3d4e5f6...",
  "expiresIn": 3600,
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "role": "user"
  }
}
```

**Erros:**
| Código | Mensagem | Condição |
|---|---|---|
| 400 | "Email e senha são obrigatórios" | Campo ausente ou vazio |
| 401 | "Credenciais inválidas" | E-mail não encontrado ou senha incorreta |
| 403 | "Conta suspensa. Entre em contato com o suporte." | Usuário com status inativo |
| 429 | "Muitas tentativas. Tente novamente em 15 minutos." | Bloqueio por tentativas excessivas |

### Operação: POST /api/auth/refresh

**Entrada:**
| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| refreshToken | string | Sim | token não vazio |

**Saída (sucesso — 200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "novo-refresh-token...",
  "expiresIn": 3600
}
```

**Erros:**
| Código | Mensagem | Condição |
|---|---|---|
| 401 | "Refresh token inválido ou expirado" | Token não encontrado, expirado ou já utilizado |

---

## Acceptance Criteria

**Cenário 1: Login com credenciais válidas**
- **Dado que** o usuário possui conta ativa com e-mail "user@example.com"
- **Quando** envia POST /api/auth/login com e-mail e senha corretos
- **Então** recebe 200 com accessToken, refreshToken e dados básicos do usuário
- **E** o refresh token é salvo no banco com data de expiração de 7 dias

**Cenário 2: Login com senha incorreta**
- **Dado que** o usuário existe no sistema
- **Quando** envia POST /api/auth/login com senha errada
- **Então** recebe 401 com mensagem "Credenciais inválidas"
- **E** o contador de tentativas falhas é incrementado

**Cenário 3: Bloqueio após 5 tentativas**
- **Dado que** o usuário realizou 4 tentativas de login inválidas consecutivas
- **Quando** realiza a 5ª tentativa inválida
- **Então** recebe 429 com mensagem de bloqueio por 15 minutos
- **E** tentativas durante o bloqueio retornam 429 independente da senha

**Cenário 4: Renovação de token com refresh válido**
- **Dado que** o usuário possui um refresh token válido e não utilizado
- **Quando** envia POST /api/auth/refresh com esse token
- **Então** recebe novos accessToken e refreshToken
- **E** o refresh token anterior é marcado como utilizado no banco

**Cenário 5: Acesso a rota protegida sem token**
- **Dado que** uma rota requer autenticação
- **Quando** a requisição é enviada sem header Authorization
- **Então** o middleware retorna 401 com mensagem "Token de acesso não fornecido"

---

## Technical Risks

| Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|
| Segredo JWT exposto em variável de ambiente sem rotação | Média | Alto | Usar variável de ambiente obrigatória, documentar rotação periódica |
| Refresh token não invalidado após uso (session fixation) | Baixa | Alto | Implementar rotação de refresh token — cada uso gera novo token e invalida o anterior |
| Crescimento ilimitado da tabela de refresh tokens | Alta | Médio | Job de limpeza periódica de tokens expirados (cron job semanal) |
| Timing attack na comparação de senhas | Baixa | Médio | Usar bcrypt.compare() (tempo constante) — nunca comparação direta de strings |
| Blacklist de tokens revogados em memória perdida no restart | Média | Médio | Armazenar blacklist no banco ou Redis, não em memória |

---

## Suggested Implementation Plan

**Fase 1 — Infraestrutura**
- Criar `src/config/jwt.config.ts` com segredo e expiração parametrizados
- Adicionar model `RefreshToken` ao `prisma/schema.prisma` e rodar migration
- Criar `src/entities/refresh-token.entity.ts`
- Criar `src/repositories/token.repository.ts` com operações CRUD

**Fase 2 — Lógica de negócio**
- Criar `src/services/auth.service.ts` com métodos: `login()`, `refresh()`, `logout()`
- Implementar geração de JWT com payload correto (userId, email, role, iat, exp)
- Implementar verificação de senha com bcrypt.compare()
- Implementar bloqueio de conta após 5 tentativas (Redis counter ou campo no banco)

**Fase 3 — Camada HTTP**
- Criar `src/controllers/auth.controller.ts` com handlers para login, refresh e logout
- Criar `src/routes/auth.routes.ts` e registrar em `src/routes/index.ts`
- Criar `src/middleware/auth.middleware.ts` para proteger rotas com verificação de JWT

**Fase 4 — Testes**
- Testes unitários: auth.service.ts (todos os cenários das regras de negócio)
- Testes de integração: endpoints login, refresh e logout com banco de teste
- Teste de carga básico: 100 logins simultâneos sem degradação

---

## Validation Checklist

- [x] Endpoints /api/auth/login, /api/auth/refresh e /api/auth/logout implementados
- [x] Access token expira em 1 hora, refresh token em 7 dias
- [x] Rotação de refresh token implementada
- [x] Bloqueio após 5 tentativas consecutivas funcionando
- [x] Middleware de autenticação aplicado a todas as rotas protegidas
- [x] Senhas comparadas via bcrypt.compare() — sem comparação direta
- [x] Payload JWT contém apenas userId, email, role, iat e exp
- [x] Testes unitários cobrindo todos os cenários de erro das regras de negócio
- [x] Testes de integração para os 3 endpoints
- [x] Variável de ambiente JWT_SECRET obrigatória — aplicação não inicia sem ela
- [x] Refresh tokens expirados limpos periodicamente
- [x] Code review realizado e aprovado
