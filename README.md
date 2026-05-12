# SPECDEV

Skill para Claude Code baseada em **Spec-Driven Development**. Guia o Claude a coletar contexto, fazer perguntas de negócio e gerar especificações técnicas estruturadas **antes** da implementação começar.

Desenvolvido como Trabalho de Conclusão de Curso por Paulo Fernandes Ramos.

---

## O que é

SPECDEV não é um chatbot, modelo de IA ou concorrente do Claude Code. É uma **skill complementar** que roda dentro da CLI do Claude Code, atuando como camada de instrução e padronização para o processo de especificação técnica.

O problema que resolve: desenvolvedores (especialmente iniciantes) enviam prompts genéricos à IA sem fornecer contexto, regras de negócio ou critérios de aceite. O resultado é código tecnicamente funcional, mas desalinhado com o projeto real. SPECDEV resolve isso forçando uma etapa de especificação antes de qualquer implementação.

---

## Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/PauloRamos04/specdev-skill.git
   ```

2. Instale como plugin no Claude Code:
   ```bash
   claude plugins install ./specdev-skill
   ```

3. Compile os scripts (opcional — .js já estão incluídos):
   ```bash
   cd specdev-skill
   npm install
   npm run build
   ```

---

## Como usar

### Via nome da skill
Em qualquer sessão do Claude Code:
```
Use the specdev skill
```
ou
```
Usar a skill specdev
```

Claude anuncia a skill e inicia o fluxo de 5 fases automaticamente.

### Via slash commands

| Comando | Descrição |
|---|---|
| `/specdev:generate-spec` | Fluxo completo — contexto + elicitação + geração + validação |
| `/specdev:analyze-context` | Apenas análise de contexto do projeto, sem perguntas de negócio |
| `/specdev:validate-spec [path]` | Valida uma spec existente contra o checklist de 9 seções |

---

## Fluxo de funcionamento

```
Developer invoca SPECDEV
         │
         ▼
Fase 1: Coleta de contexto
  (lê package.json, tsconfig.json, CLAUDE.md, estrutura de pastas)
         │
         ▼
Fase 2: Elicitação de regras de negócio
  (8 perguntas, uma por vez, aguarda resposta antes da próxima)
         │
         ▼
Fase 3: Geração da especificação técnica
  (preenche template com 9 seções, salva em specs/YYYY-MM-DD-<feature>.md)
         │
         ▼
Fase 4: Validação automática
  (verifica completude das 9 seções via spec-validator.js)
         │
         ▼
Fase 5: Aprovação do desenvolvedor
  (HARD-GATE: implementação só começa após aprovação explícita)
```

---

## Especificação gerada inclui

1. **Feature Overview** — visão geral da funcionalidade
2. **Problem Being Solved** — problema que justifica a feature
3. **Business Rules** — regras numeradas e específicas
4. **Impacted Files / Modules** — tabela de arquivos afetados
5. **Input / Output Contracts** — schemas de entrada/saída e erros
6. **Acceptance Criteria** — cenários BDD (Given/When/Then)
7. **Technical Risks** — riscos com probabilidade, impacto e mitigação
8. **Suggested Implementation Plan** — fases de implementação
9. **Validation Checklist** — checklist de sign-off

---

## Scripts utilitários

### `context-reader.js`
Analisa o projeto e retorna JSON com tech stack detectada:
```bash
node skills/specdev/scripts/context-reader.js /path/to/project
```

### `spec-validator.js`
Valida completude de uma spec. Exit code 0 = válida, 1 = incompleta:
```bash
node skills/specdev/scripts/spec-validator.js specs/minha-spec.md
```

### Self-test
```bash
npm run validate:example
# Deve retornar: valid: true, score: 9/9
```

---

## Estrutura do projeto

```
specdev-skill/
├── .claude-plugin/
│   └── plugin.json
├── skills/
│   └── specdev/
│       ├── SKILL.md
│       ├── commands/
│       │   ├── generate-spec.md
│       │   ├── analyze-context.md
│       │   └── validate-spec.md
│       ├── templates/
│       │   ├── feature-spec.md
│       │   ├── api-spec.md
│       │   ├── business-rules.md
│       │   └── acceptance-criteria.md
│       ├── scripts/
│       │   ├── context-reader.ts / .js
│       │   └── spec-validator.ts / .js
│       └── examples/
│           └── sample-output.md
├── package.json
├── tsconfig.json
└── README.md
```

---

## Licença

MIT — Paulo Fernandes Ramos, 2026
