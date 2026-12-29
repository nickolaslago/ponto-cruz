# Ponto cruz: imagem para gráfico

Site estático que transforma uma imagem num gráfico de ponto cruz com cores DMC.
Tudo corre no navegador: a imagem nunca é enviada para nenhum servidor.

## O que faz

- Recebe uma imagem (escolher, arrastar ou colar com Ctrl+V)
- Tamanho em cm ou em pontos, para Aida 11/14/16/18/20 ou linho 28/32
- Reduz a imagem a um máximo de 2 a 40 cores e associa cada uma à linha DMC mais próxima (CIEDE2000, 489 cores)
- Editor de imagem: recorte com proporções fixas ou livre, forma retangular ou circular/oval, rodar 90°
- Fundo sem bordar a partir das cores da borda, com sensibilidade ajustável
- Salvar o projeto num ficheiro `.pontocruz` (imagem + todas as configurações e edições) e abri-lo depois; o último projeto também fica salvo automaticamente no navegador
- Separadores "Imagem e cores" e "Gráfico", com resumo sempre visível
- Pincel para marcar pontos como "não bordar" ou "bordar" diretamente no gráfico, com desfazer
- Remover cores pela legenda (os pontos passam para a cor mais próxima)
- Ajustes avançados de cores (botão ⚙ ao lado do máximo de cores): usar exatamente o máximo em cores DMC, tirar cores com poucos pontos e juntar cores parecidas
- Pontilhado opcional para fotos e limpeza de pontos soltos
- Legenda com símbolo, código DMC, nome, pontos, metros de linha, quantidade de meadas e custo
- Preço por meada editável no resumo, para calcular o custo das linhas
- Gráfico a cores, só símbolos ou só cores, com linhas a cada 10 pontos e marcas do centro
- Exporta PNG do gráfico, CSV da legenda e imprime/guarda em PDF dividido em páginas A4

## Línguas

Português (Brasil), English (UK), Español, Italiano e Français. A língua vem do navegador e pode ser trocada no canto superior direito; as traduções estão em `i18n.js`.

## Publicar no GitHub Pages

1. Crie um repositório e envie estes ficheiros para a raiz do ramo `main`.
2. No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, ramo `main`, pasta `/ (root)`.
3. Ao fim de um ou dois minutos o site fica em `https://<utilizador>.github.io/<repositório>/`.

## Ficheiros

- `index.html` – página
- `style.css` – estilos (inclui o layout de impressão)
- `app.js` – processamento da imagem e desenho do gráfico
- `dmc.js` – paleta DMC

## Créditos

Cores DMC: [craft-color-codes](https://github.com/makebead/craft-color-codes) by [MakeBead](https://makebead.com/), CC BY 4.0.
As cores no ecrã são aproximadas; confirme com uma carta de cores real.

Fontes Great Vibes, Dancing Script e Nunito: SIL Open Font License 1.1 (licenças em `fonts/`).
