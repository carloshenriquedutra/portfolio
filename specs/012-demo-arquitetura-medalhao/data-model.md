# Dados — DEV-1

O lote tem linhas com ID, versão, código e duração expressa como texto em minutos. Bronze mantém cada linha. Silver normaliza duração, aplica o sinal conforme o código e consolida por maior versão em cada ID. Gold agrupa a equipe fictícia e mantém as linhas que contribuem ao saldo.

A sequência é Source → Bronze → Silver → Gold → Correction. A última cena acrescenta a correção. Voltar preserva o cenário ativo para inspecionar a linhagem atual. Reiniciar limpa a correção.
