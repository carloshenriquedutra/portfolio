# Validação da demo — DEV-1

Execute `node --test tests/medallion.test.mjs` para validar as transformações e os links de cena.

Execute `python3 -m http.server 8000` na raiz e abra `http://localhost:8000/projects/?lang=pt-BR`. Use o card da demo.

1. Avance até Bronze e confirme as quatro linhas. Selecione L-104 e leia a regra de Silver.
2. Vá até Gold e confirme +90 min. Simule a correção e confirme +60 min. Volte a Bronze e confira a quinta linha. Reexecute e confirme +60 min.
3. Copie o link de Bronze após a correção, carregue-o em outra aba e confirme cena, idioma e cinco linhas. Reinicie e confirme a volta à Fonte.
4. Alterne entre os quatro idiomas. Repita em viewport móvel, navegue com Tab e Enter e verifique a preferência de movimento reduzido.
