# Plano de implementação — DEV-1

Usar HTML estático, Bootstrap local e módulos JavaScript nativos, seguindo o padrão de Projetos e a convenção de URLs do portfólio. Uma função pura produz Bronze, Silver e Gold a partir de um lote fictício. A interface usa o mesmo conjunto de cenas para navegação manual, execução animada e link direto.

O módulo de dados calcula o saldo. O módulo de apresentação mantém o estado da cena, da correção, do lançamento selecionado e do temporizador. O portfólio continua usando seu seletor de idioma e adiciona as traduções da demo junto ao conteúdo. A URL usa `step` e, para compartilhar uma etapa anterior de uma execução corrigida, `corrected=1`.

A implementação permanece no repositório do portfólio e entrega apenas dados sintéticos. A documentação, o código e sua validação passam pela PR DEV-1. O conjunto de testes deve cobrir casos iniciais, correção, repetição e restauração de cena.
