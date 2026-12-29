// Enfeites do estilo "bom dia da vovó": estrelinhas a piscar, corações a subir,
// borboletas a voar e rosas nos cantos. Só decoração: não mexe no gráfico.
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const layer = document.createElement('div');
  layer.id = 'brega'; layer.setAttribute('aria-hidden', 'true');
  const rnd = (a, b) => a + Math.random() * (b - a);
  const add = (cls, html, style) => { const e = document.createElement('span'); e.className = cls; e.innerHTML = html; Object.assign(e.style, style); layer.append(e); };

  // estrelinhas
  const n = innerWidth < 700 ? 28 : 60;
  for (let i = 0; i < n; i++) add('st', Math.random() < .5 ? '✦' : '✧', {
    left: rnd(0, 100) + '%', top: rnd(0, 100) + '%', fontSize: rnd(8, 22) + 'px',
    animationDelay: rnd(0, 2.4) + 's', animationDuration: rnd(1.6, 3.2) + 's'
  });

  if (!calm) {
    // corações a subir
    const hearts = ['💖', '💕', '💗', '💓', '🌸', '✨'];
    for (let i = 0; i < (innerWidth < 700 ? 8 : 16); i++) add('co', hearts[i % hearts.length], {
      left: rnd(0, 96) + '%', fontSize: rnd(14, 30) + 'px',
      animationDuration: rnd(12, 24) + 's', animationDelay: -rnd(0, 24) + 's'
    });
    // borboletas
    add('bf', '<span>🦋</span>', { left: '5%', top: '30%', animationDelay: '-3s' });
    add('bf', '<span>🦋</span>', { left: '60%', top: '60%', animationDuration: '22s', animationDelay: '-11s', fontSize: '26px' });
  }

  // rosas nos cantos
  add('rosa', '🌹', { left: '-14px', bottom: '-10px', transform: 'rotate(-15deg)' });
  add('rosa', '🌹', { right: '-14px', bottom: '-10px', animationDelay: '-2.5s' });
  add('rosa', '🌷', { left: '-10px', top: '90px', fontSize: 'clamp(40px,6vw,70px)', animationDelay: '-1s' });
  add('rosa', '🌺', { right: '-10px', top: '110px', fontSize: 'clamp(40px,6vw,70px)', animationDelay: '-3.5s' });

  document.body.prepend(layer);

  // marca d'água no canto, como nos GIFs
  const m = document.createElement('div');
  m.className = 'marca'; m.setAttribute('aria-hidden', 'true');
  const mark = () => { m.textContent = typeof t === 'function' ? t('brega.mark') : '♡ Vovó Bordados ♡'; };
  mark(); document.addEventListener('langchange', mark);
  document.body.append(m);
}
