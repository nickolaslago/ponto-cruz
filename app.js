{
const $ = id => document.getElementById(id);
const SYMS = ['●','○','■','□','▲','△','▼','▽','◆','◇','★','☆','+','×','/','\\','=','#','%','&','@','$','?','!','<','>','♥','♣','♠','♦','A','B','C','D','E','F','G','H','K','M','N','P','R','S','T','U','V','X','Z','2','3','4','5','7','8','9'];
const FABRIC_COLOR = '#f3eee2';

/* ---------- cor ---------- */
const lin = c => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
function lab(r, g, b) {
  r = lin(r); g = lin(g); b = lin(b);
  const x = (r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047;
  const y = r * 0.2126 + g * 0.7152 + b * 0.0722;
  const z = (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883;
  const f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  const fx = f(x), fy = f(y), fz = f(z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
const d76 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2;
function de2000(p, q) {
  const [L1, a1, b1] = p, [L2, a2, b2] = q, rad = Math.PI / 180;
  const C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2), Cm = (C1 + C2) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)));
  const a1p = a1 * (1 + G), a2p = a2 * (1 + G);
  const C1p = Math.hypot(a1p, b1), C2p = Math.hypot(a2p, b2);
  const h = (b, a) => { if (!a && !b) return 0; const v = Math.atan2(b, a) / rad; return v < 0 ? v + 360 : v; };
  const h1 = h(b1, a1p), h2 = h(b2, a2p);
  const dL = L2 - L1, dC = C2p - C1p;
  let dh = 0;
  if (C1p * C2p) { dh = h2 - h1; if (dh > 180) dh -= 360; else if (dh < -180) dh += 360; }
  const dH = 2 * Math.sqrt(C1p * C2p) * Math.sin(dh * rad / 2);
  const Lm = (L1 + L2) / 2, Cmp = (C1p + C2p) / 2;
  let hm = h1 + h2;
  if (C1p * C2p) { hm = Math.abs(h1 - h2) <= 180 ? hm / 2 : (hm < 360 ? (hm + 360) / 2 : (hm - 360) / 2); }
  const T = 1 - 0.17 * Math.cos((hm - 30) * rad) + 0.24 * Math.cos(2 * hm * rad) + 0.32 * Math.cos((3 * hm + 6) * rad) - 0.2 * Math.cos((4 * hm - 63) * rad);
  const dT = 30 * Math.exp(-(((hm - 275) / 25) ** 2));
  const Rc = 2 * Math.sqrt(Cmp ** 7 / (Cmp ** 7 + 25 ** 7));
  const Sl = 1 + 0.015 * (Lm - 50) ** 2 / Math.sqrt(20 + (Lm - 50) ** 2);
  const Sc = 1 + 0.045 * Cmp, Sh = 1 + 0.015 * Cmp * T;
  const Rt = -Math.sin(2 * dT * rad) * Rc;
  return Math.sqrt((dL / Sl) ** 2 + (dC / Sc) ** 2 + (dH / Sh) ** 2 + Rt * (dC / Sc) * (dH / Sh));
}
const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const PAL = DMC.map(([code, name, hex]) => { const rgb = hexRgb('#' + hex); return { code, name, hex: '#' + hex, rgb, lab: lab(...rgb) }; });
const nearestDMC = l => { let best = null, bd = 1e9; for (const c of PAL) { const d = de2000(l, c.lab); if (d < bd) { bd = d; best = c; } } return best; };
const luma = rgb => rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114;

/* ---------- estado ---------- */
let edits = { key: '', arr: null, undo: [] }, tool = 'none';
let img = null, pat = null, base = null, removed = new Set(), mode = 'both', zoom = 16;
const S = { fabric: '14', sizeMode: 'cm', sizeVal: '10', colors: '12', strands: '2', bgTol: '12', bgMode: 'off', bgGlobal: false, bgSmooth: true, dither: false, clean: true };
try { Object.assign(S, JSON.parse(localStorage.getItem('pontocruz') || '{}')); } catch (e) {}
if (+S.bgTol < 2) S.bgTol = '12';
const inputs = ['fabric', 'sizeMode', 'sizeVal', 'colors', 'strands', 'bgMode', 'bgTol', 'bgGlobal', 'bgSmooth', 'dither', 'clean'];
inputs.forEach(k => { const e = $(k); if (e.type === 'checkbox') e.checked = !!S[k]; else e.value = S[k]; });
const fabricCount = () => parseInt($('fabric').value, 10);

function syncLabels() {
  $('colorsOut').textContent = $('colors').value;
  $('bgOut').textContent = $('bgTol').value;
  const m = $('bgMode').value;
  document.querySelector('.bgopt').classList.toggle('off', m === 'off');
  $('bgHint').textContent = m === 'picked'
    ? (samples.length ? `${samples.length} cor${samples.length > 1 ? 'es' : ''} escolhida${samples.length > 1 ? 's' : ''}. Mude-as em Editar imagem.` : 'Ainda sem cores: abra Editar imagem e use o conta-gotas.')
    : m === 'auto' ? 'Usa as cores da borda do recorte.' : 'Áreas transparentes ficam sempre sem bordar.';
  $('sizeLabel').textContent = $('sizeMode').value === 'cm' ? 'Largura (cm)' : 'Largura (pontos)';
}
$('sizeMode').addEventListener('change', () => {
  const c = fabricCount(), v = +$('sizeVal').value;
  $('sizeVal').value = $('sizeMode').value === 'cm' ? Math.round(v * 2.54 / c * 10) / 10 : Math.round(v * c / 2.54);
});
let timer;
inputs.forEach(k => $(k).addEventListener('input', () => {
  syncLabels();
  inputs.forEach(j => { const e = $(j); S[j] = e.type === 'checkbox' ? e.checked : e.value; });
  try { localStorage.setItem('pontocruz', JSON.stringify(S)); } catch (e) {}
  clearTimeout(timer); timer = setTimeout(run, 250);
}));
syncLabels();
['price', 'extra'].forEach(k => {
  if (S[k] !== undefined) $(k).value = S[k];
  $(k).addEventListener('input', () => { S[k] = $(k).value; try { localStorage.setItem('pontocruz', JSON.stringify(S)); } catch (e) {} if (pat) render(); });
});

/* ---------- carregar imagem e recorte ---------- */
// src: imagem (já rodada) num canvas; crop: retângulo normalizado 0–1
let samples = [], imgId = 0, picking = false;
let src = null, rot = 0, crop = { x: 0, y: 0, w: 1, h: 1 }, ratio = 'free', shape = 'rect';
const RATIOS = { free: null, '1:1': 1, '4:3': 4 / 3, '3:4': 3 / 4, '3:2': 3 / 2, '2:3': 2 / 3, '16:9': 16 / 9, '9:16': 9 / 16 };

function makeSrc() {
  const max = 2400, s0 = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.round(img.naturalWidth * s0), h = Math.round(img.naturalHeight * s0), turn = rot % 2;
  const c = document.createElement('canvas'); c.width = turn ? h : w; c.height = turn ? w : h;
  const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
  g.translate(c.width / 2, c.height / 2); g.rotate(rot * Math.PI / 2); g.drawImage(img, -w / 2, -h / 2, w, h);
  src = c;
  const st = $('srcView'); st.width = c.width; st.height = c.height; st.getContext('2d').drawImage(c, 0, 0);
}
// maior recorte com a proporção escolhida, centrado no recorte atual
function fitRatio() {
  const r = RATIOS[ratio]; if (!r) return drawCrop();
  const IW = src.width, IH = src.height;
  const cx = (crop.x + crop.w / 2) * IW, cy = (crop.y + crop.h / 2) * IH;
  let w = Math.sqrt(crop.w * IW * crop.h * IH * r), h = w / r;
  const f = Math.min(1, IW / w, IH / h); w *= f; h *= f;
  crop = { w: w / IW, h: h / IH, x: 0, y: 0 };
  crop.x = Math.min(Math.max(0, cx / IW - crop.w / 2), 1 - crop.w);
  crop.y = Math.min(Math.max(0, cy / IH - crop.h / 2), 1 - crop.h);
  drawCrop();
}
function drawCrop() {
  const b = $('cropBox').style;
  b.left = crop.x * 100 + '%'; b.top = crop.y * 100 + '%'; b.width = crop.w * 100 + '%'; b.height = crop.h * 100 + '%';
  $('cropBox').classList.toggle('round', shape === 'circle');
  document.querySelectorAll('[data-r]').forEach(e => e.classList.toggle('on', e.dataset.r === ratio));
  document.querySelectorAll('[data-s]').forEach(e => e.classList.toggle('on', e.dataset.s === shape));
  const pxw = Math.round(crop.w * src.width), pxh = Math.round(crop.h * src.height);
  $('cropInfo').textContent = `Recorte: ${pxw} × ${pxh} px`;
}
function load(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const url = URL.createObjectURL(file), im = new Image();
  im.onload = () => {
    img = im; removed.clear(); rot = 0; crop = { x: 0, y: 0, w: 1, h: 1 }; samples = []; imgId++; drawSamples(); syncLabels();
    $('drop').classList.add('has'); $('imgReady').hidden = false;
    makeSrc(); fitRatio(); drawThumb(); run();
  };
  im.src = url;
}
document.querySelectorAll('[data-r]').forEach(e => e.addEventListener('click', () => {
  ratio = e.dataset.r; if (!src) return; fitRatio();
}));
document.querySelectorAll('[data-s]').forEach(e => e.addEventListener('click', () => {
  shape = e.dataset.s; if (!src) return;
  if (shape === 'circle' && ratio === 'free') ratio = '1:1';
  fitRatio();
}));
$('rotBtn').addEventListener('click', () => { if (!img) return; rot = (rot + 1) % 4; samples = []; drawSamples(); crop = { x: 0, y: 0, w: 1, h: 1 }; makeSrc(); fitRatio(); });
$('fullBtn').addEventListener('click', () => { if (!img) return; crop = { x: 0, y: 0, w: 1, h: 1 }; fitRatio(); });

// conta-gotas: média de uma zona pequena da imagem
function pickAt(nx, ny) {
  if (nx < 0 || ny < 0 || nx > 1 || ny > 1) return;
  const g = src.getContext('2d', { willReadFrequently: true }), rad = Math.max(2, Math.round(Math.min(src.width, src.height) / 200));
  const x0 = Math.max(0, Math.round(nx * src.width) - rad), y0 = Math.max(0, Math.round(ny * src.height) - rad);
  const d = g.getImageData(x0, y0, Math.min(rad * 2 + 1, src.width - x0), Math.min(rad * 2 + 1, src.height - y0)).data;
  let r = 0, gg = 0, b = 0, a = 0;
  for (let i = 0; i < d.length; i += 4) { const al = d[i + 3]; r += d[i] * al; gg += d[i + 1] * al; b += d[i + 2] * al; a += al; }
  if (!a) return;
  const rgb = [r / a, gg / a, b / a].map(Math.round);
  samples.push({ x: nx, y: ny, lab: lab(...rgb), hex: '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('') });
  drawSamples();
}
function drawSamples() {
  $('samples').innerHTML = samples.map((p, i) => `<button data-del="${i}" aria-label="Tirar esta cor"><i style="background:${p.hex}"></i>×</button>`).join('');
  document.querySelectorAll('#stage .dot').forEach(d => d.remove());
  for (const p of samples) { const d = document.createElement('span'); d.className = 'dot'; d.style.left = p.x * 100 + '%'; d.style.top = p.y * 100 + '%'; d.style.background = p.hex; $('stage').append(d); }
}
$('samples').addEventListener('click', e => { const b = e.target.closest('[data-del]'); if (b) { samples.splice(+b.dataset.del, 1); drawSamples(); } });
$('pickClear').addEventListener('click', () => { samples = []; drawSamples(); });
function setPicking(on) { picking = on; $('pickBtn').classList.toggle('on', on); $('pickBtn').setAttribute('aria-pressed', on); $('stage').classList.toggle('picking', on); }
$('pickBtn').addEventListener('click', () => setPicking(!picking));

// miniatura do recorte no painel
function drawThumb() {
  const cv = $('thumb'), sw = crop.w * src.width, sh = crop.h * src.height, s0 = 280 / Math.max(sw, sh);
  cv.width = Math.round(sw * s0); cv.height = Math.round(sh * s0);
  const g = cv.getContext('2d');
  g.clearRect(0, 0, cv.width, cv.height);
  g.save();
  if (shape === 'circle') { g.beginPath(); g.ellipse(cv.width / 2, cv.height / 2, cv.width / 2, cv.height / 2, 0, 0, 7); g.clip(); }
  g.drawImage(src, crop.x * src.width, crop.y * src.height, sw, sh, 0, 0, cv.width, cv.height);
  g.restore();
}

// janela de edição: as alterações só valem ao clicar em Aplicar
let snap = null;
$('editBtn').addEventListener('click', () => {
  snap = { crop: { ...crop }, ratio, shape, rot, samples: samples.slice() };
  $('editor').showModal(); setPicking(false); drawCrop(); drawSamples();
});
function cancelEdit() {
  if (snap) {
    const rotChanged = snap.rot !== rot;
    ({ ratio, shape, rot } = snap); crop = { ...snap.crop }; samples = snap.samples;
    if (rotChanged) makeSrc();
    snap = null; drawCrop(); drawSamples();
  }
}
$('edCancel').addEventListener('click', () => { cancelEdit(); $('editor').close(); });
$('editor').addEventListener('cancel', cancelEdit);
$('edApply').addEventListener('click', () => {
  const added = snap && samples.length && JSON.stringify(samples) !== JSON.stringify(snap.samples);
  if (added) { $('bgMode').value = 'picked'; S.bgMode = 'picked'; try { localStorage.setItem('pontocruz', JSON.stringify(S)); } catch (e) {} }
  snap = null; setPicking(false); $('editor').close(); drawThumb(); syncLabels(); run();
});

// arrastar e redimensionar o recorte
{
  const stage = $('stage'), MIN = 0.04;
  let drag = null;
  stage.addEventListener('pointerdown', e => {
    if (!src) return;
    const r = stage.getBoundingClientRect();
    if (picking) { e.preventDefault(); pickAt((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); return; }
    const handle = e.target.dataset.h;
    if (!handle && !e.target.closest('#cropBox')) return;
    e.preventDefault(); stage.setPointerCapture(e.pointerId);
    drag = { handle, r, sx: e.clientX, sy: e.clientY, c0: { ...crop } };
  });
  stage.addEventListener('pointermove', e => {
    if (!drag) return;
    const { r, c0, handle } = drag, dx = (e.clientX - drag.sx) / r.width, dy = (e.clientY - drag.sy) / r.height;
    if (!handle) {
      crop.x = Math.min(Math.max(0, c0.x + dx), 1 - c0.w);
      crop.y = Math.min(Math.max(0, c0.y + dy), 1 - c0.h);
    } else {
      // canto oposto fica fixo
      const ax = handle.includes('w') ? c0.x + c0.w : c0.x, ay = handle.includes('n') ? c0.y + c0.h : c0.y;
      let px = Math.min(Math.max(0, (handle.includes('w') ? c0.x : c0.x + c0.w) + dx), 1);
      let py = Math.min(Math.max(0, (handle.includes('n') ? c0.y : c0.y + c0.h) + dy), 1);
      let w = Math.max(MIN, Math.abs(px - ax)), h = Math.max(MIN, Math.abs(py - ay));
      const rr = RATIOS[ratio];
      if (rr) {
        const k = src.height / src.width;          // passa a proporção para unidades normalizadas
        const hn = w * k / rr;                       // altura que corresponde à largura
        if (hn > h) h = hn; else w = h * rr / k;
        const maxW = handle.includes('w') ? ax : 1 - ax, maxH = handle.includes('n') ? ay : 1 - ay;
        const f = Math.min(1, maxW / w, maxH / h); w *= f; h *= f;
      } else {
        w = Math.min(w, handle.includes('w') ? ax : 1 - ax); h = Math.min(h, handle.includes('n') ? ay : 1 - ay);
      }
      crop = { x: handle.includes('w') ? ax - w : ax, y: handle.includes('n') ? ay - h : ay, w, h };
    }
    drawCrop();
  });
  const end = () => { drag = null; };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
}
$('file').addEventListener('change', e => load(e.target.files[0]));
const drop = $('drop');
['dragenter', 'dragover'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach(t => drop.addEventListener(t, () => drop.classList.remove('over')));
drop.addEventListener('drop', e => { e.preventDefault(); load(e.dataTransfer.files[0]); });
addEventListener('paste', e => { const f = [...(e.clipboardData?.files || [])][0]; if (f) load(f); });

/* ---------- processamento ---------- */
function rng(seed) { return () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296; }

// k-means simples em Lab; devolve centros com a sua fração dos pontos
function kmeans(pts, K, iters = 10) {
  if (!pts.length) return [];
  const rnd = rng(3), cen = [pts[Math.floor(rnd() * pts.length)].slice()];
  while (cen.length < Math.min(K, pts.length)) {
    let best = 0, bd = -1;
    for (let i = 0; i < pts.length; i++) { const d = Math.min(...cen.map(q => d76(pts[i], q))); if (d > bd) { bd = d; best = i; } }
    if (bd <= 1) break; cen.push(pts[best].slice());
  }
  let cnt = [];
  for (let it = 0; it < iters; it++) {
    const acc = cen.map(() => [0, 0, 0, 0]);
    for (const p of pts) { let bi = 0, bd = 1e9; cen.forEach((q, j) => { const d = d76(p, q); if (d < bd) { bd = d; bi = j; } }); const a = acc[bi]; a[0] += p[0]; a[1] += p[1]; a[2] += p[2]; a[3]++; }
    cen.forEach((q, j) => { const a = acc[j]; if (a[3]) { q[0] = a[0] / a[3]; q[1] = a[1] / a[3]; q[2] = a[2] / a[3]; } });
    cnt = acc.map(a => a[3]);
  }
  return cen.map((c, j) => ({ c, share: cnt[j] / pts.length }));
}

// limpa a máscara do fundo: alisa o contorno e tira ilhas pequenas
function smoothBg(bg, W, H) {
  const n = W * H;
  for (let pass = 0; pass < 2; pass++) {
    const copy = bg.slice();
    const chg = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = y * W + x; if (copy[c] === 1) continue;
      let k = 0, m = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue; const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        m++; if (copy[yy * W + xx]) k++;
      }
      if (!copy[c] && k >= m - 1 && m >= 3) chg.push([c, 2]);   // ponto quase rodeado de fundo
      else if (copy[c] === 2 && k <= 1) chg.push([c, 0]);       // buraco de fundo dentro da figura
    }
    for (const [c, v] of chg) bg[c] = v;
  }
  // ilhas: grupos de pontos a bordar muito pequenos
  const seen = new Uint8Array(n), minSize = Math.max(3, Math.round(n * 0.002));
  for (let s = 0; s < n; s++) {
    if (bg[s] || seen[s]) continue;
    const comp = [s], st = [s]; seen[s] = 1;
    while (st.length) {
      const c = st.pop(), x = c % W, y = (c - x) / W;
      for (const t of [x > 0 ? c - 1 : -1, x < W - 1 ? c + 1 : -1, y > 0 ? c - W : -1, y < H - 1 ? c + W : -1])
        if (t >= 0 && !bg[t] && !seen[t]) { seen[t] = 1; st.push(t); comp.push(t); }
    }
    if (comp.length < minSize) for (const c of comp) bg[c] = 2;
  }
}

function run() {
  if (!src) return;
  const sx = crop.x * src.width, sy = crop.y * src.height, sw = Math.max(1, crop.w * src.width), sh = Math.max(1, crop.h * src.height);
  const count = fabricCount();
  const v = Math.max(1, +$('sizeVal').value || 1);
  const W = Math.max(5, Math.min(400, Math.round($('sizeMode').value === 'cm' ? v * count / 2.54 : v)));
  const H = Math.max(5, Math.min(400, Math.round(W * sh / sw)));

  // reduzir a imagem com média de blocos
  const k = Math.max(1, Math.min(8, Math.floor(sw / W)));
  const cv = document.createElement('canvas'); cv.width = W * k; cv.height = H * k;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  cx.imageSmoothingQuality = 'high';
  cx.drawImage(src, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
  const px = cx.getImageData(0, 0, cv.width, cv.height).data;
  const n = W * H, R = new Float32Array(n), Gc = new Float32Array(n), B = new Float32Array(n), A = new Float32Array(n);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) {
      const o = ((y * k + j) * cv.width + x * k + i) * 4, al = px[o + 3];
      r += px[o] * al; g += px[o + 1] * al; b += px[o + 2] * al; a += al;
    }
    const c = y * W + x;
    if (a) { R[c] = r / a; Gc[c] = g / a; B[c] = b / a; }
    A[c] = a / (k * k * 255);
    // recorte circular/oval: fora da elipse fica sem bordar
    if (shape === 'circle' && ((x + .5) / W - .5) ** 2 / .25 + ((y + .5) / H - .5) ** 2 / .25 > 1) A[c] = 0;
  }
  const L = new Array(n);
  for (let c = 0; c < n; c++) L[c] = lab(R[c], Gc[c], B[c]);

  // fundo: transparente/fora do círculo (1) ou detetado (2)
  const bg = new Uint8Array(n), bmode = $('bgMode').value, tol = +$('bgTol').value;
  for (let c = 0; c < n; c++) if (A[c] < 0.5) bg[c] = 1;
  const edge = [];   // pontos na borda do recorte ou encostados à área transparente
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = y * W + x; if (bg[c]) continue;
    if (!x || !y || x === W - 1 || y === H - 1 || bg[c - 1] || bg[c + 1] || bg[c - W] || bg[c + W]) edge.push(c);
  }
  let refs = [], seeds = edge;
  if (bmode === 'picked' && samples.length) {
    refs = samples.map(p => p.lab);
    // cada amostra também é ponto de partida, para apanhar fundo rodeado pela figura
    seeds = edge.concat(samples.map(p => {
      const x = Math.floor((p.x - crop.x) / crop.w * W), y = Math.floor((p.y - crop.y) / crop.h * H);
      return x >= 0 && y >= 0 && x < W && y < H ? y * W + x : -1;
    }).filter(c => c >= 0 && !bg[c]));
  } else if (bmode === 'auto' && edge.length) {
    // cores dominantes da borda (até 3), para fundos com mais de uma cor
    refs = kmeans(edge.map(c => L[c]), 3).filter(g => g.share >= 0.12).map(g => g.c);
  }
  if (refs.length) {
    const dref = new Float32Array(n).fill(-1);
    const dR = c => dref[c] >= 0 ? dref[c] : (dref[c] = Math.min(...refs.map(r => de2000(L[c], r))));
    if ($('bgGlobal').checked) {
      for (let c = 0; c < n; c++) if (!bg[c] && dR(c) <= tol) bg[c] = 2;
    } else {
      // crescimento de região: aceita pontos perto da cor do fundo, ou que mudam
      // pouco em relação ao vizinho (gradientes e sombras suaves)
      const stack = [];
      for (const c of seeds) if (dR(c) <= tol * 1.5) stack.push(c, c);
      while (stack.length) {
        const from = stack.pop(), c = stack.pop();
        if (bg[c]) continue;
        const d = dR(c);
        if (!(d <= tol || (d <= tol * 2.5 && de2000(L[c], L[from]) <= tol * 0.35))) continue;
        bg[c] = 2;
        const x = c % W, y = (c - x) / W;
        if (x > 0) stack.push(c - 1, c); if (x < W - 1) stack.push(c + 1, c);
        if (y > 0) stack.push(c - W, c); if (y < H - 1) stack.push(c + W, c);
      }
    }
    if ($('bgSmooth').checked) smoothBg(bg, W, H);
  }

  // k-means em Lab
  const idx = []; for (let c = 0; c < n; c++) if (!bg[c]) idx.push(c);
  const pal = [];
  if (idx.length) {
    const K = Math.min(+$('colors').value, idx.length), rnd = rng(7);
    const cen = [L[idx[Math.floor(rnd() * idx.length)]].slice()];
    const dist = new Float32Array(idx.length).fill(1e9);
    while (cen.length < K) {
      let sum = 0;
      for (let i = 0; i < idx.length; i++) { const d = d76(L[idx[i]], cen[cen.length - 1]); if (d < dist[i]) dist[i] = d; sum += dist[i]; }
      if (!sum) break;
      let t = rnd() * sum, i = 0;
      while ((t -= dist[i]) > 0 && i < idx.length - 1) i++;
      cen.push(L[idx[i]].slice());
    }
    const asg = new Int32Array(idx.length);
    for (let it = 0; it < 14; it++) {
      const acc = cen.map(() => [0, 0, 0, 0]);
      for (let i = 0; i < idx.length; i++) {
        const p = L[idx[i]]; let bi = 0, bd = 1e9;
        for (let j = 0; j < cen.length; j++) { const d = d76(p, cen[j]); if (d < bd) { bd = d; bi = j; } }
        asg[i] = bi; const a = acc[bi]; a[0] += p[0]; a[1] += p[1]; a[2] += p[2]; a[3]++;
      }
      cen.forEach((c, j) => { const a = acc[j]; if (a[3]) { c[0] = a[0] / a[3]; c[1] = a[1] / a[3]; c[2] = a[2] / a[3]; } });
    }
    const seen = new Set();
    for (const c of cen) { const d = nearestDMC(c); if (!seen.has(d.code)) { seen.add(d.code); pal.push(d); } }
  }

  base = { W, H, n, L, R, Gc, B, bg, pal, count };
  const key = [imgId, W, H, rot, shape, crop.x, crop.y, crop.w, crop.h].join('|');
  if (edits.key !== key) {
    const had = edits.arr && edits.arr.some(v => v);
    edits = { key, arr: new Uint8Array(n), undo: [] };
    $('editNote').textContent = had ? 'As edições à mão foram limpas porque o recorte ou o tamanho mudou.' : '';
  }
  const full = assign(pal), cnt = new Array(pal.length).fill(0);
  for (let c = 0; c < n; c++) if (full[c] >= 0) cnt[full[c]]++;
  base.full = full; base.cnt = cnt; base.sym = {};
  pal.map((p, j) => j).sort((a, b) => cnt[b] - cnt[a]).forEach((j, i) => base.sym[pal[j].code] = SYMS[i % SYMS.length]);
  build();
}

// atribui cada ponto à cor mais próxima de uma lista de cores DMC
function assign(list) {
  const { W, H, n, L, R, Gc, B, bg } = base;
  // atribuir cada ponto a uma cor DMC escolhida
  const lab2 = list.map(p => p.lab), out = new Int16Array(n).fill(-1);
  const near = l => { let bi = 0, bd = 1e9; for (let j = 0; j < lab2.length; j++) { const d = de2000(l, lab2[j]); if (d < bd) { bd = d; bi = j; } } return bi; };
  if ($('dither').checked && list.length) {
    const E = L.map(p => p.slice());
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = y * W + x; if (bg[c]) continue;
      const j = near(E[c]); out[c] = j;
      const e = [0, 1, 2].map(i => E[c][i] - lab2[j][i]);
      const spread = (dx, dy, w) => { const xx = x + dx, yy = y + dy; if (xx < 0 || xx >= W || yy >= H) return; const t = yy * W + xx; if (bg[t]) return; for (let i = 0; i < 3; i++) E[t][i] += e[i] * w * 0.75; };
      spread(1, 0, 7 / 16); spread(-1, 1, 3 / 16); spread(0, 1, 5 / 16); spread(1, 1, 1 / 16);
    }
  } else if (list.length) {
    const cache = new Map();
    for (let c = 0; c < n; c++) {
      if (bg[c]) continue;
      const key = ((R[c] >> 2) << 12) | ((Gc[c] >> 2) << 6) | (B[c] >> 2);
      let j = cache.get(key); if (j === undefined) { j = near(L[c]); cache.set(key, j); }
      out[c] = j;
    }
  }

  // limpar pontos soltos (sem vizinho da mesma cor)
  if ($('clean').checked) {
    const src = out.slice();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = y * W + x, v0 = src[c]; if (v0 < 0) continue;
      const tally = new Map(); let same = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue; const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        const v = src[yy * W + xx]; if (v === v0) same++; else tally.set(v, (tally.get(v) || 0) + 1);
      }
      if (!same && tally.size) out[c] = [...tally].sort((a, b) => b[1] - a[1])[0][0];
    }
  }

  return out;
}

// monta o padrão com as cores que o utilizador manteve
function build() {
  const { W, H, n, pal, full, cnt, count } = base;
  const kept = pal.filter((p, j) => cnt[j] && !removed.has(p.code));
  const out = kept.length === pal.filter((p, j) => cnt[j]).length ? null : assign(kept);
  const idxOf = new Map(kept.map((p, j) => [p.code, j]));
  const cell = c => out ? out[c] : (full[c] < 0 ? -1 : idxOf.get(pal[full[c]].code));
  const kc = new Array(kept.length).fill(0), g0 = new Int16Array(n);
  for (let c = 0; c < n; c++) g0[c] = cell(c);
  // edições à mão: 1 = não bordar, 2 = bordar (com a cor mais próxima das que ficam)
  if (edits.arr) for (let c = 0; c < n; c++) {
    const m = edits.arr[c];
    if (m === 1) g0[c] = -1;
    else if (m === 2 && g0[c] < 0 && base.bg[c] !== 1 && kept.length) {
      let bi = 0, bd = 1e9; kept.forEach((p, j) => { const d = de2000(base.L[c], p.lab); if (d < bd) { bd = d; bi = j; } }); g0[c] = bi;
    }
  }
  for (let c = 0; c < n; c++) if (g0[c] >= 0) kc[g0[c]]++;
  const order = kept.map((p, j) => j).filter(j => kc[j]).sort((a, b) => kc[b] - kc[a]);
  const remap = new Int16Array(kept.length).fill(-1); order.forEach((j, i) => remap[j] = i);
  const grid = new Int16Array(n); for (let c = 0; c < n; c++) grid[c] = g0[c] < 0 ? -1 : remap[g0[c]];
  const mk = (p, k) => ({ ...p, count: k, sym: base.sym[p.code], dark: luma(p.rgb) < 120 });
  const colors = order.map(j => mk(kept[j], kc[j]));
  // para cada cor removida, a cor que mais recebeu os seus pontos
  const removedList = pal.map((p, j) => j).filter(j => cnt[j] && removed.has(pal[j].code)).map(j => {
    const t = new Map();
    for (let c = 0; c < n; c++) if (full[c] === j && g0[c] >= 0) t.set(g0[c], (t.get(g0[c]) || 0) + 1);
    const best = [...t].sort((a, b) => b[1] - a[1])[0];
    return { ...mk(pal[j], cnt[j]), to: best ? kept[best[0]] : null };
  });
  pat = { W, H, grid, colors, removedList, count, strands: +$('strands').value };
  render();
}

/* ---------- saída ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// metros de meada (6 fios) para um número de pontos
function meters(stitches) {
  const side = 2.54 / pat.count;                         // lado do ponto em cm
  const perStitch = side * (2 * Math.SQRT2 + 2) * 1.25;  // 2 diagonais + passagem por trás + desperdício
  return stitches * perStitch * pat.strands / 6 / 100;
}
const skeins = stitches => Math.max(1, Math.ceil(meters(stitches) / 8)); // meada DMC: 8 m
const price = () => Math.max(0, parseFloat(String($('price').value).replace(',', '.')) || 0);
const extra = () => Math.max(0, parseFloat(String($('extra').value).replace(',', '.')) || 0);
const eur = v => v.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
const fmt = n => n.toLocaleString('pt-PT');

function render() {
  const { W, H, colors, count } = pat;
  const total = colors.reduce((s, c) => s + c.count, 0);
  const cm = v => (v * 2.54 / count).toLocaleString('pt-PT', { maximumFractionDigits: 1 });
  const nSk = colors.reduce((s, c) => s + skeins(c.count), 0);
  const m1 = v => v.toLocaleString('pt-PT', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  $('summary').innerHTML = [
    [`${W} × ${H}`, 'pontos'], [`${cm(W)} × ${cm(H)} cm`, 'tamanho bordado'],
    [colors.length, 'cores DMC'], [fmt(total), 'pontos a bordar'],
    [nSk, 'meadas a comprar'], [eur(nSk * price() + extra()), 'custo estimado']
  ].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('');
  const one = colors.length <= 1;
  const sw = c => `<span class="sw" style="background:${c.hex};color:${c.dark ? '#fff' : '#111'}">${esc(c.sym)}</span>`;
  $('legend').innerHTML = '<thead><tr><th>Manter</th><th></th><th>DMC</th><th>Nome</th><th>Pontos</th><th>Meada (m)</th><th>Comprar</th><th>Custo</th></tr></thead><tbody>' + colors.map(c =>
    `<tr><td><input type="checkbox" class="keep" data-code="${esc(c.code)}" checked ${one ? 'disabled' : ''} aria-label="Manter DMC ${esc(c.code)}"></td><td>${sw(c)}</td><td><b>${esc(c.code)}</b></td><td>${esc(c.name)}</td><td class="n">${fmt(c.count)}</td><td class="n">${m1(meters(c.count))}</td><td class="n"><b>${skeins(c.count)}</b></td><td class="n">${eur(skeins(c.count) * price())}</td></tr>`).join('') +
    pat.removedList.map(c =>
    `<tr class="off"><td><input type="checkbox" class="keep" data-code="${esc(c.code)}" aria-label="Repor DMC ${esc(c.code)}"></td><td>${sw(c)}</td><td><b>${esc(c.code)}</b></td><td>${esc(c.name)}<br><small>${c.to ? `→ substituída por <b>${esc(c.to.code)}</b> ${esc(c.to.name)}` : 'removida'}</small></td><td class="n">${fmt(c.count)}</td><td class="n">–</td><td class="n">–</td><td class="n">–</td></tr>`).join('') +
    `</tbody><tfoot><tr><td></td><td></td><td colspan="2"><b>Linhas</b></td><td class="n">${fmt(total)}</td><td class="n">${m1(colors.reduce((s, c) => s + meters(c.count), 0))}</td><td class="n"><b>${nSk}</b></td><td class="n">${eur(nSk * price())}</td></tr>` +
    (extra() ? `<tr><td></td><td></td><td colspan="5">Outros custos</td><td class="n">${eur(extra())}</td></tr>` : '') +
    `<tr class="total"><td></td><td></td><td colspan="5"><b>Total do projeto</b></td><td class="n"><b>${eur(nSk * price() + extra())}</b></td></tr></tfoot>`;
  $('resetBtn').hidden = !pat.removedList.length;
  $('resetBtn').textContent = `Repor todas as cores (${pat.removedList.length} removida${pat.removedList.length > 1 ? 's' : ''})`;
  drawPreview(); drawChart();
  $('result').hidden = false;
}

function drawPreview() {
  const { W, H, grid, colors } = pat, cv = $('preview');
  const s = Math.max(2, Math.min(12, Math.floor(900 / Math.max(W, H))));
  cv.width = W * s; cv.height = H * s;
  const x = cv.getContext('2d');
  x.fillStyle = FABRIC_COLOR; x.fillRect(0, 0, cv.width, cv.height);
  x.lineCap = 'round'; x.lineWidth = Math.max(1, s * 0.34);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const v = grid[j * W + i]; if (v < 0) continue;
    const X = i * s, Y = j * s;
    if (s < 6) { x.fillStyle = colors[v].hex; x.fillRect(X, Y, s, s); continue; }
    x.strokeStyle = colors[v].hex; const p = s * 0.16;
    x.beginPath(); x.moveTo(X + p, Y + p); x.lineTo(X + s - p, Y + s - p); x.moveTo(X + s - p, Y + p); x.lineTo(X + p, Y + s - p); x.stroke();
  }
}

// desenha uma zona do gráfico (x0,y0,w,h) num canvas
function paintChart(cv, cs, x0, y0, w, h) {
  const { W, H, grid, colors } = pat, M = Math.max(24, cs * 1.8);
  cv.width = Math.round(w * cs + M * 2); cv.height = Math.round(h * cs + M * 2);
  const g = cv.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `600 ${Math.round(cs * 0.72)}px Figtree, "Segoe UI Symbol", "Apple Symbols", sans-serif`;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const v = grid[(y0 + j) * W + x0 + i]; if (v < 0) continue;
    const c = colors[v], X = M + i * cs, Y = M + j * cs;
    if (mode !== 'sym') { g.fillStyle = c.hex; g.fillRect(X, Y, cs, cs); }
    if (mode !== 'col' && cs >= 8) { g.fillStyle = mode === 'sym' ? '#111' : (c.dark ? '#fff' : '#111'); g.fillText(c.sym, X + cs / 2, Y + cs / 2 + 1); }
  }
  for (let i = 0; i <= w; i++) {
    const a = x0 + i, X = M + i * cs, major = a % 10 === 0;
    g.strokeStyle = major ? '#222' : '#b9b9b9'; g.lineWidth = major ? 1.6 : 0.6;
    g.beginPath(); g.moveTo(X, M); g.lineTo(X, M + h * cs); g.stroke();
  }
  for (let j = 0; j <= h; j++) {
    const a = y0 + j, Y = M + j * cs, major = a % 10 === 0;
    g.strokeStyle = major ? '#222' : '#b9b9b9'; g.lineWidth = major ? 1.6 : 0.6;
    g.beginPath(); g.moveTo(M, Y); g.lineTo(M + w * cs, Y); g.stroke();
  }
  g.fillStyle = '#444'; g.font = `${Math.max(10, Math.round(cs * 0.6))}px Figtree, sans-serif`;
  for (let i = 0; i <= w; i++) if ((x0 + i) % 10 === 0 && x0 + i) { g.fillText(x0 + i, M + i * cs, M / 2); g.fillText(x0 + i, M + i * cs, M * 1.5 + h * cs); }
  for (let j = 0; j <= h; j++) if ((y0 + j) % 10 === 0 && y0 + j) { g.fillText(y0 + j, M / 2, M + j * cs); g.fillText(y0 + j, M * 1.5 + w * cs, M + j * cs); }
  // setas do centro
  g.fillStyle = '#c4302b'; const t = M * 0.32;
  const cxp = W / 2 - x0, cyp = H / 2 - y0;
  if (cxp >= 0 && cxp <= w) { const X = M + cxp * cs; g.beginPath(); g.moveTo(X - t, M - t * 1.6); g.lineTo(X + t, M - t * 1.6); g.lineTo(X, M - 2); g.fill(); }
  if (cyp >= 0 && cyp <= h) { const Y = M + cyp * cs; g.beginPath(); g.moveTo(M - t * 1.6, Y - t); g.lineTo(M - t * 1.6, Y + t); g.lineTo(M - 2, Y); g.fill(); }
}

let chartGeom = { cs: 16, M: 28 };
function drawChart() {
  const { W, H } = pat;
  const cs = Math.max(6, Math.min(zoom, Math.floor(Math.sqrt(15e6 / (W * H)))));
  paintChart($('chart'), cs, 0, 0, W, H);
  chartGeom = { cs, M: Math.max(24, cs * 1.8) };
  $('undoBtn').disabled = !edits.undo.length;
  $('clearEdits').disabled = !(edits.arr && edits.arr.some(v => v));
}

// pincel no gráfico
document.querySelectorAll('[data-tool]').forEach(b => b.addEventListener('click', () => {
  tool = b.dataset.tool;
  document.querySelectorAll('[data-tool]').forEach(o => o.classList.toggle('on', o === b));
  document.querySelector('.chartwrap').classList.toggle('painting', tool !== 'none');
}));
{
  const cv = $('chart'); let painting = false, queued = false;
  const paintAt = e => {
    const r = cv.getBoundingClientRect(), k = cv.width / r.width, { cs, M } = chartGeom, { W, H } = base;
    const x = Math.floor(((e.clientX - r.left) * k - M) / cs), y = Math.floor(((e.clientY - r.top) * k - M) / cs);
    const sz = +$('brush').value, o = Math.floor((sz - 1) / 2), v = tool === 'erase' ? 1 : 2;
    for (let j = 0; j < sz; j++) for (let i = 0; i < sz; i++) {
      const xx = x - o + i, yy = y - o + j;
      if (xx >= 0 && yy >= 0 && xx < W && yy < H) edits.arr[yy * W + xx] = v;
    }
    if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; build(); }); }
  };
  cv.addEventListener('pointerdown', e => {
    if (tool === 'none' || !base || !edits.arr) return;
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    edits.undo.push(edits.arr.slice()); if (edits.undo.length > 50) edits.undo.shift();
    painting = true; paintAt(e);
  });
  cv.addEventListener('pointermove', e => { if (painting) paintAt(e); });
  const stop = () => { painting = false; };
  cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop);
}
$('undoBtn').addEventListener('click', () => { if (edits.undo.length) { edits.arr = edits.undo.pop(); build(); } });
$('clearEdits').addEventListener('click', () => { edits.undo.push(edits.arr.slice()); edits.arr.fill(0); build(); });

document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
  mode = b.dataset.mode;
  document.querySelectorAll('[data-mode]').forEach(o => o.classList.toggle('on', o === b));
  if (pat) drawChart();
}));
$('zoomIn').addEventListener('click', () => { zoom = Math.min(36, zoom + 4); if (pat) drawChart(); });
$('zoomOut').addEventListener('click', () => { zoom = Math.max(6, zoom - 4); if (pat) drawChart(); });

function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
$('pngBtn').addEventListener('click', () => {
  const cv = document.createElement('canvas'), { W, H } = pat;
  paintChart(cv, Math.max(8, Math.min(24, Math.floor(Math.sqrt(15e6 / (W * H))))), 0, 0, W, H);
  cv.toBlob(b => download(b, 'grafico-ponto-cruz.png'));
});
$('legend').addEventListener('change', e => {
  const b = e.target.closest('.keep'); if (!b || !base) return;
  if (b.checked) removed.delete(b.dataset.code); else removed.add(b.dataset.code);
  build();
});
$('resetBtn').addEventListener('click', () => { removed.clear(); if (base) build(); });
$('csvBtn').addEventListener('click', () => {
  const p = price(), num = v => v.toLocaleString('pt-PT', { maximumFractionDigits: 2 });
  const rows = [['Símbolo', 'DMC', 'Nome', 'Hex', 'Pontos', 'Meada (m)', 'Meadas a comprar', 'Custo (€)']]
    .concat(pat.colors.map(c => [c.sym, c.code, c.name, c.hex, c.count, num(meters(c.count)), skeins(c.count), num(skeins(c.count) * p)]));
  const nSk = pat.colors.reduce((s, c) => s + skeins(c.count), 0);
  rows.push(['', '', 'Linhas', '', '', '', nSk, num(nSk * p)]);
  if (extra()) rows.push(['', '', 'Outros custos', '', '', '', '', num(extra())]);
  rows.push(['', '', 'Total do projeto', '', '', '', '', num(nSk * p + extra())]);
  download(new Blob(['\ufeff' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n')], { type: 'text/csv' }), 'legenda-ponto-cruz.csv');
});

// impressão: 1.ª página com resumo e legenda, depois o gráfico em blocos de 50 × 60
$('printBtn').addEventListener('click', () => {
  const { W, H } = pat, MW = 60, MH = 80, pages = [];
  const nx = Math.ceil(W / MW), ny = Math.ceil(H / MH), BW = Math.ceil(W / nx), BH = Math.ceil(H / ny);
  pages.push(`<div class="pg"><h3>Gráfico de ponto cruz</h3>${$('summary').outerHTML.replace('id="summary"', '')}<img src="${$('preview').toDataURL()}" style="max-width:60%;margin:8px 0"><table>${$('legend').innerHTML}</table></div>`);
  for (let by = 0; by < ny; by++) for (let bx = 0; bx < nx; bx++) {
    const x0 = bx * BW, y0 = by * BH, w = Math.min(BW, W - x0), h = Math.min(BH, H - y0), cv = document.createElement('canvas');
    paintChart(cv, 24, x0, y0, w, h);
    pages.push(`<div class="pg"><h3>Gráfico ${pages.length} de ${nx * ny} · colunas ${x0 + 1}–${x0 + w}, linhas ${y0 + 1}–${y0 + h}</h3><img src="${cv.toDataURL()}" style="width:${(cv.width / (MW * 24 + 2 * 43.2) * 100).toFixed(1)}%"></div>`);
  }
  $('print').innerHTML = pages.join('');
  setTimeout(() => window.print(), 300);
});
}
