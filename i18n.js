// Traduções do site. A língua vem do navegador e pode ser trocada no canto superior direito;
// a escolha fica guardada. Textos com {nome} recebem valores em t('chave', { nome: … }).
const LANGS = [
  ['pt-BR', '🇧🇷', 'Português'],
  ['en-GB', '🇬🇧', 'English'],
  ['es-ES', '🇪🇸', 'Español'],
  ['it-IT', '🇮🇹', 'Italiano'],
  ['fr-FR', '🇫🇷', 'Français']
];

const I18N = {
  'pt-BR': {
    'proj.save': "Salvar projeto", 'proj.open': "Abrir projeto salvo", 'proj.resumeQ': "Continuar o projeto de {when}?", 'proj.resumeHint': "Encontramos um projeto salvo neste navegador.", 'proj.resume': "Continuar", 'proj.discard': "Começar de novo", 'proj.bad': "Este arquivo não é um projeto de ponto cruz válido.", 'proj.saved': "Projeto salvo: {name}", 'proj.loaded': "Projeto aberto.", 'proj.autoHint': "Seu trabalho fica salvo automaticamente neste navegador.", 'file.project': "projeto-ponto-cruz",
    'adv.qty': "Quantidade de cores", 'adv.qty.upto': "Até o máximo", 'adv.qty.exact': "Exatamente o máximo", 'adv.qty.d': "Duas cores da imagem podem virar a mesma linha DMC. Com \"exatamente\", o app procura outras até chegar ao número escolhido.", 'adv.min': "Tirar cores com poucos pontos", 'adv.min.d2': "Evita comprar uma meada inteira para poucos pontos. Os pontos dessas cores passam para a cor mais parecida.", 'adv.merge': "Juntar cores parecidas", 'adv.merge.d': "Junta cores que quase não se distinguem a olho (por exemplo, dois verdes muito próximos) e fica com a mais usada. Não tem a ver com a ordem dos números DMC.", 'adv.no': "Não", 'adv.little': "Pouco", 'adv.medium': "Médio", 'adv.lot': "Muito",
    'adv.open': "Ajustes avançados de cores", 'adv.notEnough': "Esta imagem só permite {n} cores DMC diferentes com estes ajustes.", 'adv.reset': "Restaurar padrões", 'leg.fewer': "menos de {n} pontos",
    'foot.by': 'Criado por', 'foot.about': 'Dados, automação e projetos feitos com carinho.', 'foot.coffee': 'Me pague um café', 'foot.coffeeNote': 'O site é grátis. Se ele te ajudou, um cafezinho ajuda a mantê-lo no ar.',
    'meta.title': 'Ponto cruz: imagem para gráfico',
    'meta.desc': 'Transforma uma imagem em um gráfico de ponto cruz com cores DMC, legenda, contagem de pontos e meadas. Tudo roda no navegador.',
    'lang.label': 'Idioma',
    'hdr.bd': 'Bom dia!', 'hdr.pc': '✨ Ponto Cruz ✨',
    'hdr.bless': 'Que Deus abençoe cada pontinho do seu bordado 🙏🌹',
    'hdr.intro': 'Envie uma imagem e receba o gráfico com cores DMC, símbolos, legenda e meadas. A imagem não sai do seu dispositivo.',
    'faixa': '🌹 Bom dia, bordadeira! 🌹 Que o seu dia seja tão lindo quanto o seu bordado 💖 Paz, amor e muitas linhas coloridas ✨ Um cheirinho de café e mãos à obra ☕ Deus abençoe a sua semana 🙏 🌷',
    'tabs.label': 'Seções', 'tab.img': 'Imagem e cores', 'tab.chart': 'Gráfico',
    'btn.edit': 'Editar imagem', 'drop.choose': 'Escolher imagem', 'drop.or': 'ou arrastar para cá', 'drop.again': 'Trocar imagem',
    'sec.fabric': 'Tecido, tamanho e linha', 'lbl.fabric': 'Tecido', 'opt.linen28': 'Linho 28 (sobre 2 fios)', 'opt.linen32': 'Linho 32 (sobre 2 fios)',
    'lbl.sizeMode': 'Definir tamanho por', 'opt.cm': 'Largura em cm', 'opt.st': 'Largura em pontos',
    'lbl.width.cm': 'Largura (cm)', 'lbl.width.st': 'Largura (pontos)',
    'lbl.strands': 'Fios por ponto', 'opt.s1': '1 fio', 'opt.s2': '2 fios', 'opt.s3': '3 fios',
    'hint.size': 'A altura acompanha a proporção do recorte. Os fios por ponto servem para calcular as meadas (em Aida 14 o normal são 2).',
    'sec.bg': 'Fundo', 'lbl.bg': 'Fundo sem bordar:', 'bg.off': 'desligado', 'bg.tol': 'tolerância {n}',
    'hint.bg': 'Remove a cor das bordas da imagem (e áreas transparentes). Para ajustes, use o pincel no Gráfico.',
    'sec.finish': 'Acabamento',
    'dither.t': 'Pontilhado', 'dither.d': 'Mistura pontos de cores vizinhas para imitar degradês. Bom para fotos; em desenhos simples deixa o gráfico mais confuso.',
    'clean.t': 'Limpar pontos soltos', 'clean.d': 'Troca pontos isolados pela cor em volta, para você não ter que trocar de linha por um ponto só.',
    'h.preview': 'Como fica', 'h.legend': 'Legenda', 'lbl.maxColors': 'Máximo de cores',
    'aria.lessColor': 'Uma cor a menos', 'aria.moreColor': 'Uma cor a mais',
    'btn.reset.one': 'Restaurar todas as cores (1 removida)', 'btn.reset.many': 'Restaurar todas as cores ({n} removidas)',
    'btn.csv': 'Baixar legenda (CSV)',
    'h.chart': 'Gráfico', 'aria.chartMode': 'Modo do gráfico', 'mode.both': 'Cores + símbolos', 'mode.sym': 'Só símbolos', 'mode.col': 'Só cores',
    'aria.zoomOut': 'Diminuir', 'aria.zoomIn': 'Aumentar', 'btn.png': 'Baixar gráfico (PNG)', 'btn.print': 'Imprimir / PDF',
    'lbl.brush': 'Pincel', 'aria.tool': 'Ferramenta', 'tool.none': 'Desligado', 'tool.erase': 'Não bordar', 'tool.restore': 'Bordar',
    'aria.brush': 'Tamanho do pincel', 'brush.1': '1 ponto', 'btn.undo': 'Desfazer', 'btn.clearEdits': 'Limpar edições',
    'note.editsCleared': 'As edições feitas à mão foram apagadas porque o recorte ou o tamanho mudou.',
    'hint.chart': 'Linhas grossas a cada 10 pontos. As setas vermelhas marcam o centro, onde é melhor começar.',
    'ed.title': 'Editar imagem', 'ed.note': 'Arraste o recorte para movê-lo e os cantos para mudar o tamanho.',
    'ed.ratio': 'Proporção', 'ratio.free': 'Livre', 'ed.shape': 'Forma', 'shape.rect': 'Retângulo', 'shape.circle': 'Círculo / oval',
    'ed.rot': 'Girar 90°', 'ed.full': 'Imagem inteira', 'ed.cancel': 'Cancelar', 'ed.apply': 'Aplicar', 'crop.info': 'Recorte: {w} × {h} px',
    'price.title': 'Preço da meada', 'price.label': 'Preço por meada (€)', 'price.save': 'Salvar', 'price.cancel': 'Cancelar',
    'foot.love': 'Enviado com muito carinho 💐 Tenha um dia abençoado!',
    'foot.credits': 'Cores DMC: {link}, CC BY 4.0. As cores na tela são aproximadas; confira com a cartela de cores real.',
    'sum.stitches': 'pontos', 'sum.size': 'tamanho bordado', 'sum.colors': 'cores DMC', 'sum.toStitch': 'pontos a bordar',
    'sum.skeins': 'meadas', 'sum.cost': 'custo estimado', 'sum.perSkein': '{p} por meada', 'aria.editPrice': 'Editar o preço da meada',
    'th.keep': 'Manter', 'th.name': 'Nome', 'th.stitches': 'Pontos', 'th.length': 'Linha (m)', 'th.skeins': 'Meadas', 'th.cost': 'Custo',
    'aria.keep': 'Manter DMC {c}', 'aria.restore': 'Restaurar DMC {c}', 'leg.replaced': '→ substituída por', 'leg.removed': 'removida',
    'leg.threads': 'Linhas', 'leg.threadCost': 'Custo das linhas',
    'csv.symbol': 'Símbolo', 'csv.cost': 'Custo (€)', 'file.csv': 'legenda-ponto-cruz.csv', 'file.png': 'grafico-ponto-cruz.png',
    'print.title': 'Gráfico de ponto cruz', 'print.page': 'Gráfico {i} de {n} · colunas {c1}–{c2}, linhas {r1}–{r2}',
    'brega.mark': '♡ Vovó Bordados ♡'
  },

  'en-GB': {
    'proj.save': "Save project", 'proj.open': "Open saved project", 'proj.resumeQ': "Continue your project from {when}?", 'proj.resumeHint': "We found a project saved in this browser.", 'proj.resume': "Continue", 'proj.discard': "Start again", 'proj.bad': "This file isn’t a valid cross stitch project.", 'proj.saved': "Project saved: {name}", 'proj.loaded': "Project opened.", 'proj.autoHint': "Your work is saved automatically in this browser.", 'file.project': "cross-stitch-project",
    'adv.qty': "Number of colours", 'adv.qty.upto': "Up to the maximum", 'adv.qty.exact': "Exactly the maximum", 'adv.qty.d': "Two colours in the picture can turn into the same DMC thread. With \"exactly\", the app looks for others until it reaches the number you chose.", 'adv.min': "Remove colours with few stitches", 'adv.min.d2': "Saves buying a whole skein for a handful of stitches. Those stitches move to the most similar colour.", 'adv.merge': "Merge similar colours", 'adv.merge.d': "Merges colours the eye can barely tell apart (for example, two very close greens) and keeps the one used most. It has nothing to do with the order of DMC numbers.", 'adv.no': "No", 'adv.little': "A little", 'adv.medium': "Medium", 'adv.lot': "A lot",
    'adv.open': "Advanced colour settings", 'adv.notEnough': "With these settings this picture only allows {n} different DMC colours.", 'adv.reset': "Restore defaults", 'leg.fewer': "fewer than {n} stitches",
    'foot.by': 'Made by', 'foot.about': 'Data, automation and projects made with love.', 'foot.coffee': 'Buy me a coffee', 'foot.coffeeNote': 'This site is free. If it helped you, a coffee helps keep it running.',
    'meta.title': 'Cross stitch: picture to pattern',
    'meta.desc': 'Turns a picture into a cross stitch pattern with DMC colours, key, stitch count and skeins. Everything runs in your browser.',
    'lang.label': 'Language',
    'hdr.bd': 'Good morning!', 'hdr.pc': '✨ Cross Stitch ✨',
    'hdr.bless': 'May God bless every little stitch you make 🙏🌹',
    'hdr.intro': 'Upload a picture and get a pattern with DMC colours, symbols, a key and skeins. Your picture never leaves your device.',
    'faixa': '🌹 Good morning, dear stitcher! 🌹 May your day be as lovely as your embroidery 💖 Peace, love and lots of colourful threads ✨ A nice cup of tea and off we go ☕ God bless your week 🙏 🌷',
    'tabs.label': 'Sections', 'tab.img': 'Picture and colours', 'tab.chart': 'Pattern',
    'btn.edit': 'Edit picture', 'drop.choose': 'Choose a picture', 'drop.or': 'or drag it here', 'drop.again': 'Change picture',
    'sec.fabric': 'Fabric, size and thread', 'lbl.fabric': 'Fabric', 'opt.linen28': 'Linen 28 (over 2 threads)', 'opt.linen32': 'Linen 32 (over 2 threads)',
    'lbl.sizeMode': 'Set size by', 'opt.cm': 'Width in cm', 'opt.st': 'Width in stitches',
    'lbl.width.cm': 'Width (cm)', 'lbl.width.st': 'Width (stitches)',
    'lbl.strands': 'Strands per stitch', 'opt.s1': '1 strand', 'opt.s2': '2 strands', 'opt.s3': '3 strands',
    'hint.size': 'The height follows the shape of the crop. Strands per stitch are used to work out the skeins (2 is usual on 14-count Aida).',
    'sec.bg': 'Background', 'lbl.bg': 'Unstitched background:', 'bg.off': 'off', 'bg.tol': 'tolerance {n}',
    'hint.bg': 'Removes the colour around the edges of the picture (and transparent areas). For touch-ups, use the brush on the Pattern tab.',
    'sec.finish': 'Finishing',
    'dither.t': 'Dithering', 'dither.d': 'Mixes stitches of nearby colours to imitate gradients. Good for photos; on simple drawings it makes the pattern busier.',
    'clean.t': 'Tidy stray stitches', 'clean.d': 'Replaces lone stitches with the surrounding colour, so you don’t have to change thread for a single stitch.',
    'h.preview': 'Preview', 'h.legend': 'Key', 'lbl.maxColors': 'Maximum colours',
    'aria.lessColor': 'One colour fewer', 'aria.moreColor': 'One colour more',
    'btn.reset.one': 'Restore all colours (1 removed)', 'btn.reset.many': 'Restore all colours ({n} removed)',
    'btn.csv': 'Download key (CSV)',
    'h.chart': 'Pattern', 'aria.chartMode': 'Pattern view', 'mode.both': 'Colours + symbols', 'mode.sym': 'Symbols only', 'mode.col': 'Colours only',
    'aria.zoomOut': 'Zoom out', 'aria.zoomIn': 'Zoom in', 'btn.png': 'Download pattern (PNG)', 'btn.print': 'Print / PDF',
    'lbl.brush': 'Brush', 'aria.tool': 'Tool', 'tool.none': 'Off', 'tool.erase': 'Don’t stitch', 'tool.restore': 'Stitch',
    'aria.brush': 'Brush size', 'brush.1': '1 stitch', 'btn.undo': 'Undo', 'btn.clearEdits': 'Clear edits',
    'note.editsCleared': 'Your hand edits were cleared because the crop or the size changed.',
    'hint.chart': 'Thick lines every 10 stitches. The red arrows mark the centre, the best place to start.',
    'ed.title': 'Edit picture', 'ed.note': 'Drag the crop to move it and the corners to resize it.',
    'ed.ratio': 'Aspect ratio', 'ratio.free': 'Free', 'ed.shape': 'Shape', 'shape.rect': 'Rectangle', 'shape.circle': 'Circle / oval',
    'ed.rot': 'Rotate 90°', 'ed.full': 'Whole picture', 'ed.cancel': 'Cancel', 'ed.apply': 'Apply', 'crop.info': 'Crop: {w} × {h} px',
    'price.title': 'Skein price', 'price.label': 'Price per skein (€)', 'price.save': 'Save', 'price.cancel': 'Cancel',
    'foot.love': 'Sent with lots of love 💐 Have a blessed day!',
    'foot.credits': 'DMC colours: {link}, CC BY 4.0. On-screen colours are approximate; check against a real colour card.',
    'sum.stitches': 'stitches', 'sum.size': 'finished size', 'sum.colors': 'DMC colours', 'sum.toStitch': 'stitches to sew',
    'sum.skeins': 'skeins', 'sum.cost': 'estimated cost', 'sum.perSkein': '{p} per skein', 'aria.editPrice': 'Edit the skein price',
    'th.keep': 'Keep', 'th.name': 'Name', 'th.stitches': 'Stitches', 'th.length': 'Thread (m)', 'th.skeins': 'Skeins', 'th.cost': 'Cost',
    'aria.keep': 'Keep DMC {c}', 'aria.restore': 'Restore DMC {c}', 'leg.replaced': '→ replaced by', 'leg.removed': 'removed',
    'leg.threads': 'Threads', 'leg.threadCost': 'Thread cost',
    'csv.symbol': 'Symbol', 'csv.cost': 'Cost (€)', 'file.csv': 'cross-stitch-key.csv', 'file.png': 'cross-stitch-pattern.png',
    'print.title': 'Cross stitch pattern', 'print.page': 'Pattern {i} of {n} · columns {c1}–{c2}, rows {r1}–{r2}',
    'brega.mark': '♡ Granny’s Stitches ♡'
  },

  'es-ES': {
    'proj.save': "Guardar proyecto", 'proj.open': "Abrir proyecto guardado", 'proj.resumeQ': "¿Continuar el proyecto del {when}?", 'proj.resumeHint': "Hemos encontrado un proyecto guardado en este navegador.", 'proj.resume': "Continuar", 'proj.discard': "Empezar de nuevo", 'proj.bad': "Este archivo no es un proyecto de punto de cruz válido.", 'proj.saved': "Proyecto guardado: {name}", 'proj.loaded': "Proyecto abierto.", 'proj.autoHint': "Tu trabajo se guarda automáticamente en este navegador.", 'file.project': "proyecto-punto-de-cruz",
    'adv.qty': "Cantidad de colores", 'adv.qty.upto': "Hasta el máximo", 'adv.qty.exact': "Exactamente el máximo", 'adv.qty.d': "Dos colores de la imagen pueden convertirse en el mismo hilo DMC. Con \"exactamente\", la app busca otros hasta llegar al número elegido.", 'adv.min': "Quitar colores con pocas puntadas", 'adv.min.d2': "Evita comprar una madeja entera para pocas puntadas. Esas puntadas pasan al color más parecido.", 'adv.merge': "Unir colores parecidos", 'adv.merge.d': "Une colores que a simple vista casi no se distinguen (por ejemplo, dos verdes muy cercanos) y se queda con el más usado. No tiene que ver con el orden de los números DMC.", 'adv.no': "No", 'adv.little': "Poco", 'adv.medium': "Medio", 'adv.lot': "Mucho",
    'adv.open': "Ajustes avanzados de color", 'adv.notEnough': "Con estos ajustes, esta imagen solo permite {n} colores DMC distintos.", 'adv.reset': "Restaurar valores", 'leg.fewer': "menos de {n} puntadas",
    'foot.by': 'Creado por', 'foot.about': 'Datos, automatización y proyectos hechos con cariño.', 'foot.coffee': 'Invítame a un café', 'foot.coffeeNote': 'Esta web es gratuita. Si te ha ayudado, un cafecito ayuda a mantenerla.',
    'meta.title': 'Punto de cruz: de imagen a patrón',
    'meta.desc': 'Convierte una imagen en un patrón de punto de cruz con colores DMC, leyenda, recuento de puntadas y madejas. Todo funciona en el navegador.',
    'lang.label': 'Idioma',
    'hdr.bd': '¡Buenos días!', 'hdr.pc': '✨ Punto de Cruz ✨',
    'hdr.bless': 'Que Dios bendiga cada puntadita de tu bordado 🙏🌹',
    'hdr.intro': 'Sube una imagen y recibe el patrón con colores DMC, símbolos, leyenda y madejas. La imagen no sale de tu dispositivo.',
    'faixa': '🌹 ¡Buenos días, bordadora! 🌹 Que tu día sea tan bonito como tu bordado 💖 Paz, amor y muchos hilos de colores ✨ Un cafecito y manos a la obra ☕ Dios bendiga tu semana 🙏 🌷',
    'tabs.label': 'Secciones', 'tab.img': 'Imagen y colores', 'tab.chart': 'Patrón',
    'btn.edit': 'Editar imagen', 'drop.choose': 'Elegir imagen', 'drop.or': 'o arrástrala aquí', 'drop.again': 'Cambiar imagen',
    'sec.fabric': 'Tela, tamaño e hilo', 'lbl.fabric': 'Tela', 'opt.linen28': 'Lino 28 (sobre 2 hilos)', 'opt.linen32': 'Lino 32 (sobre 2 hilos)',
    'lbl.sizeMode': 'Definir tamaño por', 'opt.cm': 'Ancho en cm', 'opt.st': 'Ancho en puntadas',
    'lbl.width.cm': 'Ancho (cm)', 'lbl.width.st': 'Ancho (puntadas)',
    'lbl.strands': 'Hebras por puntada', 'opt.s1': '1 hebra', 'opt.s2': '2 hebras', 'opt.s3': '3 hebras',
    'hint.size': 'La altura sigue la proporción del recorte. Las hebras por puntada sirven para calcular las madejas (en Aida 14 lo normal son 2).',
    'sec.bg': 'Fondo', 'lbl.bg': 'Fondo sin bordar:', 'bg.off': 'desactivado', 'bg.tol': 'tolerancia {n}',
    'hint.bg': 'Quita el color de los bordes de la imagen (y las zonas transparentes). Para retoques, usa el pincel en Patrón.',
    'sec.finish': 'Acabado',
    'dither.t': 'Tramado', 'dither.d': 'Mezcla puntadas de colores cercanos para imitar degradados. Bueno para fotos; en dibujos sencillos hace el patrón más confuso.',
    'clean.t': 'Limpiar puntadas sueltas', 'clean.d': 'Cambia las puntadas aisladas por el color de alrededor, para no cambiar de hilo por una sola puntada.',
    'h.preview': 'Cómo queda', 'h.legend': 'Leyenda', 'lbl.maxColors': 'Máximo de colores',
    'aria.lessColor': 'Un color menos', 'aria.moreColor': 'Un color más',
    'btn.reset.one': 'Restaurar todos los colores (1 quitado)', 'btn.reset.many': 'Restaurar todos los colores ({n} quitados)',
    'btn.csv': 'Descargar leyenda (CSV)',
    'h.chart': 'Patrón', 'aria.chartMode': 'Vista del patrón', 'mode.both': 'Colores + símbolos', 'mode.sym': 'Solo símbolos', 'mode.col': 'Solo colores',
    'aria.zoomOut': 'Alejar', 'aria.zoomIn': 'Acercar', 'btn.png': 'Descargar patrón (PNG)', 'btn.print': 'Imprimir / PDF',
    'lbl.brush': 'Pincel', 'aria.tool': 'Herramienta', 'tool.none': 'Desactivado', 'tool.erase': 'No bordar', 'tool.restore': 'Bordar',
    'aria.brush': 'Tamaño del pincel', 'brush.1': '1 puntada', 'btn.undo': 'Deshacer', 'btn.clearEdits': 'Borrar ediciones',
    'note.editsCleared': 'Las ediciones a mano se borraron porque cambió el recorte o el tamaño.',
    'hint.chart': 'Líneas gruesas cada 10 puntadas. Las flechas rojas marcan el centro, el mejor sitio para empezar.',
    'ed.title': 'Editar imagen', 'ed.note': 'Arrastra el recorte para moverlo y las esquinas para cambiar el tamaño.',
    'ed.ratio': 'Proporción', 'ratio.free': 'Libre', 'ed.shape': 'Forma', 'shape.rect': 'Rectángulo', 'shape.circle': 'Círculo / óvalo',
    'ed.rot': 'Girar 90°', 'ed.full': 'Imagen completa', 'ed.cancel': 'Cancelar', 'ed.apply': 'Aplicar', 'crop.info': 'Recorte: {w} × {h} px',
    'price.title': 'Precio de la madeja', 'price.label': 'Precio por madeja (€)', 'price.save': 'Guardar', 'price.cancel': 'Cancelar',
    'foot.love': 'Enviado con mucho cariño 💐 ¡Que tengas un día bendecido!',
    'foot.credits': 'Colores DMC: {link}, CC BY 4.0. Los colores en pantalla son aproximados; compáralos con la carta de colores real.',
    'sum.stitches': 'puntadas', 'sum.size': 'tamaño bordado', 'sum.colors': 'colores DMC', 'sum.toStitch': 'puntadas a bordar',
    'sum.skeins': 'madejas', 'sum.cost': 'coste estimado', 'sum.perSkein': '{p} por madeja', 'aria.editPrice': 'Editar el precio de la madeja',
    'th.keep': 'Mantener', 'th.name': 'Nombre', 'th.stitches': 'Puntadas', 'th.length': 'Hilo (m)', 'th.skeins': 'Madejas', 'th.cost': 'Coste',
    'aria.keep': 'Mantener DMC {c}', 'aria.restore': 'Restaurar DMC {c}', 'leg.replaced': '→ sustituido por', 'leg.removed': 'quitado',
    'leg.threads': 'Hilos', 'leg.threadCost': 'Coste de los hilos',
    'csv.symbol': 'Símbolo', 'csv.cost': 'Coste (€)', 'file.csv': 'leyenda-punto-de-cruz.csv', 'file.png': 'patron-punto-de-cruz.png',
    'print.title': 'Patrón de punto de cruz', 'print.page': 'Patrón {i} de {n} · columnas {c1}–{c2}, filas {r1}–{r2}',
    'brega.mark': '♡ Bordados de la Abuela ♡'
  },

  'it-IT': {
    'proj.save': "Salva progetto", 'proj.open': "Apri progetto salvato", 'proj.resumeQ': "Continuare il progetto del {when}?", 'proj.resumeHint': "Abbiamo trovato un progetto salvato in questo browser.", 'proj.resume': "Continua", 'proj.discard': "Ricomincia", 'proj.bad': "Questo file non è un progetto a punto croce valido.", 'proj.saved': "Progetto salvato: {name}", 'proj.loaded': "Progetto aperto.", 'proj.autoHint': "Il tuo lavoro viene salvato automaticamente in questo browser.", 'file.project': "progetto-punto-croce",
    'adv.qty': "Quantità di colori", 'adv.qty.upto': "Fino al massimo", 'adv.qty.exact': "Esattamente il massimo", 'adv.qty.d': "Due colori dell’immagine possono diventare lo stesso filo DMC. Con \"esattamente\", l’app ne cerca altri fino a raggiungere il numero scelto.", 'adv.min': "Togli i colori con pochi punti", 'adv.min.d2': "Evita di comprare una matassa intera per pochi punti. Quei punti passano al colore più simile.", 'adv.merge': "Unisci i colori simili", 'adv.merge.d': "Unisce i colori che a occhio quasi non si distinguono (per esempio, due verdi molto vicini) e tiene quello più usato. Non c’entra con l’ordine dei numeri DMC.", 'adv.no': "No", 'adv.little': "Poco", 'adv.medium': "Medio", 'adv.lot': "Molto",
    'adv.open': "Impostazioni avanzate dei colori", 'adv.notEnough': "Con queste impostazioni, questa immagine consente solo {n} colori DMC diversi.", 'adv.reset': "Ripristina predefiniti", 'leg.fewer': "meno di {n} punti",
    'foot.by': 'Creato da', 'foot.about': 'Dati, automazione e progetti fatti con amore.', 'foot.coffee': 'Offrimi un caffè', 'foot.coffeeNote': 'Il sito è gratuito. Se ti è stato utile, un caffè aiuta a tenerlo in vita.',
    'meta.title': 'Punto croce: da immagine a schema',
    'meta.desc': 'Trasforma un’immagine in uno schema a punto croce con colori DMC, legenda, conteggio dei punti e matasse. Funziona tutto nel browser.',
    'lang.label': 'Lingua',
    'hdr.bd': 'Buongiorno!', 'hdr.pc': '✨ Punto Croce ✨',
    'hdr.bless': 'Che Dio benedica ogni puntino del tuo ricamo 🙏🌹',
    'hdr.intro': 'Carica un’immagine e ricevi lo schema con colori DMC, simboli, legenda e matasse. L’immagine non lascia il tuo dispositivo.',
    'faixa': '🌹 Buongiorno, ricamatrice! 🌹 Che la tua giornata sia bella come il tuo ricamo 💖 Pace, amore e tanti fili colorati ✨ Un buon caffè e al lavoro ☕ Dio benedica la tua settimana 🙏 🌷',
    'tabs.label': 'Sezioni', 'tab.img': 'Immagine e colori', 'tab.chart': 'Schema',
    'btn.edit': 'Modifica immagine', 'drop.choose': 'Scegli un’immagine', 'drop.or': 'o trascinala qui', 'drop.again': 'Cambia immagine',
    'sec.fabric': 'Tessuto, misura e filo', 'lbl.fabric': 'Tessuto', 'opt.linen28': 'Lino 28 (su 2 fili)', 'opt.linen32': 'Lino 32 (su 2 fili)',
    'lbl.sizeMode': 'Imposta la misura per', 'opt.cm': 'Larghezza in cm', 'opt.st': 'Larghezza in punti',
    'lbl.width.cm': 'Larghezza (cm)', 'lbl.width.st': 'Larghezza (punti)',
    'lbl.strands': 'Capi per punto', 'opt.s1': '1 capo', 'opt.s2': '2 capi', 'opt.s3': '3 capi',
    'hint.size': 'L’altezza segue la proporzione del ritaglio. I capi per punto servono a calcolare le matasse (su Aida 14 di solito sono 2).',
    'sec.bg': 'Sfondo', 'lbl.bg': 'Sfondo non ricamato:', 'bg.off': 'disattivato', 'bg.tol': 'tolleranza {n}',
    'hint.bg': 'Toglie il colore dei bordi dell’immagine (e le zone trasparenti). Per i ritocchi, usa il pennello in Schema.',
    'sec.finish': 'Rifinitura',
    'dither.t': 'Retinatura', 'dither.d': 'Mescola punti di colori vicini per imitare le sfumature. Adatta alle foto; nei disegni semplici rende lo schema più confuso.',
    'clean.t': 'Pulisci i punti isolati', 'clean.d': 'Sostituisce i punti isolati con il colore intorno, così non devi cambiare filo per un solo punto.',
    'h.preview': 'Anteprima', 'h.legend': 'Legenda', 'lbl.maxColors': 'Numero massimo di colori',
    'aria.lessColor': 'Un colore in meno', 'aria.moreColor': 'Un colore in più',
    'btn.reset.one': 'Ripristina tutti i colori (1 tolto)', 'btn.reset.many': 'Ripristina tutti i colori ({n} tolti)',
    'btn.csv': 'Scarica la legenda (CSV)',
    'h.chart': 'Schema', 'aria.chartMode': 'Vista dello schema', 'mode.both': 'Colori + simboli', 'mode.sym': 'Solo simboli', 'mode.col': 'Solo colori',
    'aria.zoomOut': 'Riduci', 'aria.zoomIn': 'Ingrandisci', 'btn.png': 'Scarica lo schema (PNG)', 'btn.print': 'Stampa / PDF',
    'lbl.brush': 'Pennello', 'aria.tool': 'Strumento', 'tool.none': 'Disattivato', 'tool.erase': 'Non ricamare', 'tool.restore': 'Ricama',
    'aria.brush': 'Dimensione del pennello', 'brush.1': '1 punto', 'btn.undo': 'Annulla', 'btn.clearEdits': 'Cancella modifiche',
    'note.editsCleared': 'Le modifiche a mano sono state cancellate perché il ritaglio o la misura sono cambiati.',
    'hint.chart': 'Linee spesse ogni 10 punti. Le frecce rosse segnano il centro, il punto migliore per iniziare.',
    'ed.title': 'Modifica immagine', 'ed.note': 'Trascina il ritaglio per spostarlo e gli angoli per cambiarne la misura.',
    'ed.ratio': 'Proporzione', 'ratio.free': 'Libera', 'ed.shape': 'Forma', 'shape.rect': 'Rettangolo', 'shape.circle': 'Cerchio / ovale',
    'ed.rot': 'Ruota di 90°', 'ed.full': 'Immagine intera', 'ed.cancel': 'Annulla', 'ed.apply': 'Applica', 'crop.info': 'Ritaglio: {w} × {h} px',
    'price.title': 'Prezzo della matassa', 'price.label': 'Prezzo per matassa (€)', 'price.save': 'Salva', 'price.cancel': 'Annulla',
    'foot.love': 'Inviato con tanto affetto 💐 Buona giornata e che Dio ti benedica!',
    'foot.credits': 'Colori DMC: {link}, CC BY 4.0. I colori sullo schermo sono approssimativi; confrontali con la cartella colori reale.',
    'sum.stitches': 'punti', 'sum.size': 'misura ricamata', 'sum.colors': 'colori DMC', 'sum.toStitch': 'punti da ricamare',
    'sum.skeins': 'matasse', 'sum.cost': 'costo stimato', 'sum.perSkein': '{p} a matassa', 'aria.editPrice': 'Modifica il prezzo della matassa',
    'th.keep': 'Tieni', 'th.name': 'Nome', 'th.stitches': 'Punti', 'th.length': 'Filo (m)', 'th.skeins': 'Matasse', 'th.cost': 'Costo',
    'aria.keep': 'Tieni DMC {c}', 'aria.restore': 'Ripristina DMC {c}', 'leg.replaced': '→ sostituito da', 'leg.removed': 'tolto',
    'leg.threads': 'Fili', 'leg.threadCost': 'Costo dei fili',
    'csv.symbol': 'Simbolo', 'csv.cost': 'Costo (€)', 'file.csv': 'legenda-punto-croce.csv', 'file.png': 'schema-punto-croce.png',
    'print.title': 'Schema a punto croce', 'print.page': 'Schema {i} di {n} · colonne {c1}–{c2}, righe {r1}–{r2}',
    'brega.mark': '♡ Ricami della Nonna ♡'
  },

  'fr-FR': {
    'proj.save': "Enregistrer le projet", 'proj.open': "Ouvrir un projet enregistré", 'proj.resumeQ': "Reprendre le projet du {when} ?", 'proj.resumeHint': "Nous avons trouvé un projet enregistré dans ce navigateur.", 'proj.resume': "Reprendre", 'proj.discard': "Recommencer", 'proj.bad': "Ce fichier n’est pas un projet de point de croix valide.", 'proj.saved': "Projet enregistré : {name}", 'proj.loaded': "Projet ouvert.", 'proj.autoHint': "Votre travail est enregistré automatiquement dans ce navigateur.", 'file.project': "projet-point-de-croix",
    'adv.qty': "Nombre de couleurs", 'adv.qty.upto': "Jusqu’au maximum", 'adv.qty.exact': "Exactement le maximum", 'adv.qty.d': "Deux couleurs de l’image peuvent devenir le même fil DMC. Avec « exactement », l’app en cherche d’autres jusqu’à atteindre le nombre choisi.", 'adv.min': "Retirer les couleurs à peu de points", 'adv.min.d2': "Évite d’acheter une échevette entière pour quelques points. Ces points passent à la couleur la plus proche.", 'adv.merge': "Regrouper les couleurs proches", 'adv.merge.d': "Regroupe les couleurs que l’œil distingue à peine (par exemple, deux verts très proches) et garde la plus utilisée. Cela n’a rien à voir avec l’ordre des numéros DMC.", 'adv.no': "Non", 'adv.little': "Un peu", 'adv.medium': "Moyen", 'adv.lot': "Beaucoup",
    'adv.open': "Réglages avancés des couleurs", 'adv.notEnough': "Avec ces réglages, cette image ne permet que {n} couleurs DMC différentes.", 'adv.reset': "Rétablir les réglages", 'leg.fewer': "moins de {n} points",
    'foot.by': 'Créé par', 'foot.about': 'Données, automatisation et projets faits avec amour.', 'foot.coffee': 'Offrez-moi un café', 'foot.coffeeNote': 'Ce site est gratuit. S’il vous a aidé, un petit café aide à le faire vivre.',
    'meta.title': 'Point de croix : de l’image à la grille',
    'meta.desc': 'Transforme une image en grille de point de croix avec couleurs DMC, légende, nombre de points et échevettes. Tout fonctionne dans le navigateur.',
    'lang.label': 'Langue',
    'hdr.bd': 'Bonjour !', 'hdr.pc': '✨ Point de Croix ✨',
    'hdr.bless': 'Que Dieu bénisse chaque petit point de votre broderie 🙏🌹',
    'hdr.intro': 'Envoyez une image et recevez la grille avec couleurs DMC, symboles, légende et échevettes. L’image ne quitte pas votre appareil.',
    'faixa': '🌹 Bonjour, chère brodeuse ! 🌹 Que votre journée soit aussi belle que votre broderie 💖 Paix, amour et plein de fils colorés ✨ Un bon petit café et au travail ☕ Que Dieu bénisse votre semaine 🙏 🌷',
    'tabs.label': 'Sections', 'tab.img': 'Image et couleurs', 'tab.chart': 'Grille',
    'btn.edit': 'Modifier l’image', 'drop.choose': 'Choisir une image', 'drop.or': 'ou la glisser ici', 'drop.again': 'Changer d’image',
    'sec.fabric': 'Toile, taille et fil', 'lbl.fabric': 'Toile', 'opt.linen28': 'Lin 28 (sur 2 fils)', 'opt.linen32': 'Lin 32 (sur 2 fils)',
    'lbl.sizeMode': 'Définir la taille par', 'opt.cm': 'Largeur en cm', 'opt.st': 'Largeur en points',
    'lbl.width.cm': 'Largeur (cm)', 'lbl.width.st': 'Largeur (points)',
    'lbl.strands': 'Brins par point', 'opt.s1': '1 brin', 'opt.s2': '2 brins', 'opt.s3': '3 brins',
    'hint.size': 'La hauteur suit la proportion du recadrage. Les brins par point servent à calculer les échevettes (sur Aïda 14, on en met généralement 2).',
    'sec.bg': 'Fond', 'lbl.bg': 'Fond non brodé :', 'bg.off': 'désactivé', 'bg.tol': 'tolérance {n}',
    'hint.bg': 'Retire la couleur des bords de l’image (et les zones transparentes). Pour les retouches, utilisez le pinceau dans Grille.',
    'sec.finish': 'Finitions',
    'dither.t': 'Tramage', 'dither.d': 'Mélange des points de couleurs voisines pour imiter les dégradés. Idéal pour les photos ; sur les dessins simples, la grille devient plus confuse.',
    'clean.t': 'Nettoyer les points isolés', 'clean.d': 'Remplace les points isolés par la couleur voisine, pour ne pas changer de fil pour un seul point.',
    'h.preview': 'Aperçu', 'h.legend': 'Légende', 'lbl.maxColors': 'Nombre maximum de couleurs',
    'aria.lessColor': 'Une couleur de moins', 'aria.moreColor': 'Une couleur de plus',
    'btn.reset.one': 'Rétablir toutes les couleurs (1 retirée)', 'btn.reset.many': 'Rétablir toutes les couleurs ({n} retirées)',
    'btn.csv': 'Télécharger la légende (CSV)',
    'h.chart': 'Grille', 'aria.chartMode': 'Affichage de la grille', 'mode.both': 'Couleurs + symboles', 'mode.sym': 'Symboles seuls', 'mode.col': 'Couleurs seules',
    'aria.zoomOut': 'Dézoomer', 'aria.zoomIn': 'Zoomer', 'btn.png': 'Télécharger la grille (PNG)', 'btn.print': 'Imprimer / PDF',
    'lbl.brush': 'Pinceau', 'aria.tool': 'Outil', 'tool.none': 'Désactivé', 'tool.erase': 'Ne pas broder', 'tool.restore': 'Broder',
    'aria.brush': 'Taille du pinceau', 'brush.1': '1 point', 'btn.undo': 'Annuler', 'btn.clearEdits': 'Effacer les retouches',
    'note.editsCleared': 'Les retouches à la main ont été effacées car le recadrage ou la taille a changé.',
    'hint.chart': 'Lignes épaisses tous les 10 points. Les flèches rouges marquent le centre, le meilleur endroit pour commencer.',
    'ed.title': 'Modifier l’image', 'ed.note': 'Faites glisser le cadre pour le déplacer et les coins pour changer sa taille.',
    'ed.ratio': 'Proportion', 'ratio.free': 'Libre', 'ed.shape': 'Forme', 'shape.rect': 'Rectangle', 'shape.circle': 'Cercle / ovale',
    'ed.rot': 'Pivoter de 90°', 'ed.full': 'Image entière', 'ed.cancel': 'Annuler', 'ed.apply': 'Appliquer', 'crop.info': 'Recadrage : {w} × {h} px',
    'price.title': 'Prix de l’échevette', 'price.label': 'Prix par échevette (€)', 'price.save': 'Enregistrer', 'price.cancel': 'Annuler',
    'foot.love': 'Envoyé avec beaucoup d’amour 💐 Belle journée bénie !',
    'foot.credits': 'Couleurs DMC : {link}, CC BY 4.0. Les couleurs à l’écran sont approximatives ; comparez avec un vrai nuancier.',
    'sum.stitches': 'points', 'sum.size': 'taille brodée', 'sum.colors': 'couleurs DMC', 'sum.toStitch': 'points à broder',
    'sum.skeins': 'échevettes', 'sum.cost': 'coût estimé', 'sum.perSkein': '{p} l’échevette', 'aria.editPrice': 'Modifier le prix de l’échevette',
    'th.keep': 'Garder', 'th.name': 'Nom', 'th.stitches': 'Points', 'th.length': 'Fil (m)', 'th.skeins': 'Échevettes', 'th.cost': 'Coût',
    'aria.keep': 'Garder DMC {c}', 'aria.restore': 'Rétablir DMC {c}', 'leg.replaced': '→ remplacée par', 'leg.removed': 'retirée',
    'leg.threads': 'Fils', 'leg.threadCost': 'Coût des fils',
    'csv.symbol': 'Symbole', 'csv.cost': 'Coût (€)', 'file.csv': 'legende-point-de-croix.csv', 'file.png': 'grille-point-de-croix.png',
    'print.title': 'Grille de point de croix', 'print.page': 'Grille {i} sur {n} · colonnes {c1}–{c2}, rangs {r1}–{r2}',
    'brega.mark': '♡ Les Broderies de Mamie ♡'
  }
};

// língua: escolha guardada, senão a do navegador, senão inglês
let LANG = (() => {
  try { const s = localStorage.getItem('pontocruz-lang'); if (I18N[s]) return s; } catch (e) {}
  for (const l of navigator.languages || [navigator.language || '']) {
    const p = String(l).toLowerCase().split('-')[0];
    const hit = LANGS.find(([code]) => code.toLowerCase().startsWith(p + '-'));
    if (hit) return hit[0];
  }
  return 'en-GB';
})();

function t(key, vars = {}) {
  const s = I18N[LANG][key] ?? I18N['en-GB'][key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

// aplica as traduções a tudo o que tem data-i18n (texto), data-i18n-aria (aria-label) e data-i18n-title
function applyI18n() {
  document.documentElement.lang = LANG;
  document.title = t('meta.title');
  document.querySelector('meta[name=description]')?.setAttribute('content', t('meta.desc'));
  document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach(e => e.setAttribute('aria-label', t(e.dataset.i18nAria)));
  document.querySelectorAll('[data-i18n-title]').forEach(e => e.setAttribute('title', t(e.dataset.i18nTitle)));
  const credits = document.getElementById('credits');
  if (credits) {
    const link = '<a href="https://github.com/makebead/craft-color-codes">craft-color-codes</a> by <a href="https://makebead.com/">MakeBead</a>';
    credits.innerHTML = t('foot.credits', { link: '%%LINK%%' }).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]).replace('%%LINK%%', link);
  }
  const sel = document.getElementById('lang');
  if (sel) { sel.value = LANG; sel.setAttribute('aria-label', t('lang.label')); }
  document.dispatchEvent(new CustomEvent('langchange'));
}

function setLang(code) {
  if (!I18N[code]) return;
  LANG = code;
  try { localStorage.setItem('pontocruz-lang', code); } catch (e) {}
  applyI18n();
}

// seletor de língua (no canto superior direito)
{
  const sel = document.getElementById('lang');
  if (sel) {
    sel.innerHTML = LANGS.map(([code, flag, name]) => `<option value="${code}">${flag} ${name}</option>`).join('');
    sel.addEventListener('change', () => setLang(sel.value));
  }
  applyI18n();
}
