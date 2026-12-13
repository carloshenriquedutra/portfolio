# DEV-1 — Demo de arquitetura medalhão

**Status** Aprovada

**Entrada** [Plano aprovado](../../docs/plano-demo-arquitetura-medalhao.md)

## Histórias

### US1 — Seguir um lançamento

Como visitante, quero seguir um lançamento pelas camadas para entender por que o saldo muda.

- **FR-01** O fluxo exibe Fonte, Bronze, Silver e Gold com inspeção de cada etapa e destaque da contribuição selecionada.
- **FR-02** O lote fictício tem quatro linhas, três lançamentos válidos e saldo de +90 min. Bronze mostra chegada em NDJSON e conversão para Parquet com contagem preservada.
- **FR-03** A correção mantém o histórico na Bronze, escolhe a maior versão por ID na Silver e altera o saldo para +60 min. Reprocessar as mesmas entradas mantém o resultado.

### US2 — Apresentar e compartilhar

Como apresentador, quero controlar a execução e compartilhar uma cena para retomar a explicação no mesmo ponto.

- **FR-04** Executar, pausar, avançar, voltar, reiniciar e simular correção usam uma sequência de estados comum. Reiniciar restaura o cenário inicial.
- **FR-05** O link compartilhado abre a cena pausada com idioma e estado da correção. Cena inválida abre a Fonte.
- **FR-06** A página abre diretamente ou por Projetos, oferece os quatro idiomas, funciona em tela estreita, por teclado e com movimento reduzido. A simulação roda com dados sintéticos no próprio navegador.

## Critérios de sucesso

- **AC-01** Uma apresentação de até 90 segundos segue L-104 até Gold e mostra a diferença de 30 minutos depois da correção.
- **AC-02** A matriz 4 → 3 → +90, 5 → 3 → +60 e repetição → +60 é observável no navegador.
- **AC-03** Atalhos de navegação nativos pelo teclado, link direto, idiomas e layout estreito funcionam a partir da subpasta do site.

Spark e Hadoop ficam fora do escopo desta entrega.
