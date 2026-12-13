# Plano da demo interativa de arquitetura medalhão

## A primeira página

**O caminho de um registro — arquitetura medalhão na prática**

A pessoa segue um lançamento de horas desde a chegada no pipeline até o indicador que alguém consulta. Em 60 a 90 segundos, o Carlos consegue mostrar em entrevista onde o registro original fica disponível, onde uma correção entra e como ela altera o saldo publicado.

Abrir a demo por um card em Projetos e diretamente pelo link `/portfolio/demos/medallion-architecture/`. A primeira cena já carrega com o diagrama e o botão **Executar** visíveis.

## O exemplo

Usar um controle de horas fictício. O exemplo se inspira em dois trechos do backup pessoal: um pipeline grava lotes como NDJSON no landing e converte para Parquet no raw, conferindo a contagem de linhas antes de publicar. Uma view analítica de banco de horas combina lançamentos, tipos de evento e cadastro de colaboradores e agrega saldos. A demo é uma adaptação didática desses padrões. Usar registros, regras e identificadores fictícios e manter os detalhes de infraestrutura e o código interno fora da página pública.

| Cena | O que aparece | O que a pessoa consegue verificar |
| --- | --- | --- |
| Fonte → Bronze | Quatro linhas chegam. A pessoa seleciona o lançamento `L-104`, de +90 min, e vê a origem e o registro capturado. | Bronze guarda a entrada de cada lote. Um detalhe expansível mostra a chegada em NDJSON e a conversão para Parquet, com a mesma contagem de linhas. Landing e raw ilustram a chegada e a preparação do bruto dentro da cena Bronze. |
| Bronze → Silver | Os valores viram minutos numéricos, um código de evento vira crédito ou débito e uma cópia repetida de `L-104` fica fora da tabela preparada. | O painel mostra o antes e depois com o motivo da mudança. A identidade do lançamento fica visível para rastreamento. |
| Silver → Gold | O dashboard soma +90, +30 e −30 e exibe **+90 min** no saldo da equipe fictícia. | Ao clicar no total, a pessoa vê as três contribuições e pode seguir `L-104` de volta até Bronze. |
| Chega uma correção | **Simular correção** acrescenta a versão 2 de `L-104`, com +60 min. Bronze preserva as duas versões, Silver passa a usar a versão 2 e Gold cai para **+60 min**. | A demo destaca o motivo da seleção na Silver e os −30 min de diferença no resultado. Reexecutar com a mesma entrada mantém o saldo em +60 min. |

O lote inicial contém `L-104` v1 (+90 min) duas vezes, `L-105` v1 (+30 min) e `L-106` v1 (−30 min). A regra didática usa o ID do lançamento e a versão da fonte. Silver elimina repetições da mesma versão e fica com a maior versão de cada ID. Gold soma os lançamentos selecionados para a equipe no período demonstrado. A interface calcula o resultado a partir das linhas exibidas.

## Interação e apresentação

- Diagrama horizontal no desktop e vertical no celular, com Fonte, Bronze, Silver e Gold. Animações breves acompanham a passagem do registro selecionado. Setas, rótulos e estados visíveis mantêm o fluxo compreensível com movimento reduzido.
- **Executar**, **Pausar**, **Voltar**, **Avançar** e **Reiniciar**. **Voltar** e **Avançar** navegam pelos mesmos estados da execução animada, em pausa, para que o Carlos controle o ritmo da explicação.
- Clicar numa etapa abre os dados dessa camada. Clicar num lançamento destaca suas versões e sua contribuição ao resultado. Exibir o motivo de cada mudança ao lado dos dados.
- **Copiar link da cena** preserva o idioma e abre a cena pausada, por exemplo `?lang=pt-BR&step=silver` ou `?lang=pt-BR&step=correction`. Ao abrir o link da correção, a página já carrega o lote corrigido.
- Roteiro de entrevista. “Como eu corrijo um saldo sem perder o histórico? Aqui chegou um lançamento de 90 minutos. A fonte mandou uma correção pra 60. Na Bronze eu consigo ver o que chegou nas duas versões. Na Silver escolho qual vale para o cálculo. Na Gold consigo explicar de onde saíram os 60 minutos.”

## Ordem de implementação

1. Montar o conjunto de dados fictício e as transformações determinísticas. Validar as quatro cenas com uma tabela de entradas e resultados esperados.
2. Criar a rota estática no portfólio e o card em Projetos. Reutilizar o tema, os módulos JavaScript e a seleção de idioma do site. Preparar o conteúdo em inglês, português, espanhol e francês, com inglês como padrão.
3. Montar o diagrama e a inspeção de registros com navegação manual. Adicionar execução animada, o cenário de correção e os links compartilháveis sobre os mesmos estados.
4. Validar no navegador em tela de entrevista e no celular. Deixar Spark e Hadoop para páginas futuras.

## Critérios de aceite

- Dá para seguir `L-104` de ponta a ponta e explicar o saldo em até 90 segundos durante um compartilhamento de tela.
- Bronze mostra quatro linhas iniciais e cinco após a correção. Silver mantém três lançamentos válidos. Gold mostra +90 min inicialmente, +60 min após a correção e +60 min ao reexecutar.
- É possível executar, pausar, inspecionar, voltar e reiniciar usando o teclado. Foco visível, rótulos e atualização textual comunicam as mudanças, inclusive com movimento reduzido.
- O link compartilhado abre na cena e no idioma selecionados quando recarregado. A demo funciona na subpasta do GitHub Pages, em todos os idiomas do site, sem serviço de dados externo.
