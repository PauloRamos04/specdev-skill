# Critérios de Aceite — [NOME DA FEATURE]

<!-- TEMPLATE: acceptance-criteria v1.0 | SPECDEV Skill -->
<!-- Data: YYYY-MM-DD | Projeto: [NOME DO PROJETO] -->

---

## Fluxo Principal (Happy Path)

<!-- FILL: Cenário de sucesso principal em formato BDD. -->

**Cenário: <!-- FILL: nome do cenário -->**
- **Dado que** <!-- FILL: contexto inicial -->
- **E** <!-- FILL: pré-condição adicional (se houver) -->
- **Quando** <!-- FILL: ação realizada pelo usuário ou sistema -->
- **Então** <!-- FILL: resultado esperado -->
- **E** <!-- FILL: efeito colateral esperado (se houver) -->

---

## Fluxos Alternativos

<!-- FILL: Variações válidas do fluxo principal. -->

**Cenário: <!-- FILL -->**
- **Dado que** <!-- FILL -->
- **Quando** <!-- FILL -->
- **Então** <!-- FILL -->

---

## Cenários de Erro

<!-- FILL: Situações de erro e como o sistema deve responder. -->

**Cenário: <!-- FILL: nome do erro -->**
- **Dado que** <!-- FILL -->
- **Quando** <!-- FILL -->
- **Então** o sistema retorna <!-- FILL: código de erro + mensagem -->
- **E** <!-- FILL: efeito secundário (log, rollback, etc.) -->

---

## Requisitos de Performance

<!-- FILL: Thresholds de tempo de resposta, concorrência e volume. -->

| Operação | Tempo máximo | Volume esperado |
|---|---|---|
| <!-- FILL --> | <!-- FILL: ex: 200ms --> | <!-- FILL: ex: 1000 req/min --> |

---

## Requisitos de Segurança

<!-- FILL: Verificações de segurança que devem passar. -->

- [ ] Dados sensíveis não expostos em logs ou respostas
- [ ] Autenticação obrigatória nas rotas protegidas
- [ ] Inputs sanitizados para prevenir injection
- [ ] <!-- FILL: requisito específico -->

---

## Checklist de Testes Manuais

<!-- FILL: Passos para validar manualmente antes do sign-off. -->

- [ ] <!-- FILL: passo 1 -->
- [ ] <!-- FILL: passo 2 -->
- [ ] <!-- FILL: passo 3 -->
- [ ] Testado em ambiente de staging/homologação
- [ ] Aprovado pelo PO / stakeholder
