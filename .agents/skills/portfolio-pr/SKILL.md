---
name: portfolio-pr
description: Entregar mudanças no repositório carloshenriquedutra/portfolio via PRs que sirvam como exemplos de documentação técnica em entrevistas.
---

# Pull requests do portfólio

- Consulte títulos de PRs abertas, fechadas e mescladas e branches em uso. Reserve o próximo `DEV-N` ainda livre. O identificador é fictício, sem ticket, integração ou link Jira. Se retomar uma entrega, preserve seu identificador.
- Use o isolamento de `gh-branch` com um worktree a partir de `origin/main`. Nomeie a branch `DEV-N-descricao-em-kebab-case`. Todo commit fica na branch da entrega.
- Para código, conduza o Spec Kit com `sdd` e revise o diff com `review-orchestrator`. Use o formato de `gh-commit` na branch, com o prefixo `DEV-N`.
- Use a estrutura de `gh-pull-request` em português com título `DEV-N - tipo: descrição` e base `main`. Escreva para alguém que chega pela PR em uma entrevista. Explique o problema, os critérios, as decisões, como reproduzir e o que foi validado. Use caminhos relativos e exemplos publicáveis. Atribua ao dono do repositório.
- Verifique os checks e reviews do SHA publicado e relate os resultados reais. Aplique o fluxo de revisão do portfólio, sem as transições, labels ou gates corporativos. Deixe a PR aberta para merge manual.
