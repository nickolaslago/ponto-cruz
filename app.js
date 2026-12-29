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
let edits = { key: '', arr: null, undo: [] }, tool = 'none', editsNote = false;
const forced = new Set(), auto = new Set();   // cores mantidas à mão apesar do mínimo; cores tiradas pelo mínimo
let palNote = '', imgData = '', pendingEdits = null;
let img = null, pat = null, base = null, removed = new Set(), mode = 'both', zoom = 16;
const S = { fabric: '14', sizeMode: 'cm', sizeVal: '10', colors: '12', strands: '2', bgTol: '0', dither: false, clean: true, advExact: false, advMin: '0', advDelta: '0' };
try { Object.assign(S, JSON.parse(localStorage.getItem('pontocruz') || '{}')); } catch (e) {}
const inputs = ['fabric', 'sizeMode', 'sizeVal', 'colors', 'strands', 'bgTol', 'dither', 'clean'];
inputs.forEach(k => { const e = $(k); if (e.type === 'checkbox') e.checked = !!S[k]; else e.value = S[k]; });
const fabricCount = () => parseInt($('fabric').value, 10);

function syncLabels() {
  const nc = +$('colors').value;
  document.querySelector('[data-step="-1"]').disabled = nc <= 2;
  document.querySelector('[data-step="1"]').disabled = nc >= 40;
  const tl = +$('bgTol').value;
  $('bgOut').textContent = tl ? t('bg.tol', { n: tl }) : t('bg.off');
  $('sizeLabel').textContent = t($('sizeMode').value === 'cm' ? 'lbl.width.cm' : 'lbl.width.st');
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
// botões − / + do número de cores (2 a 40)
const clampColors = v => Math.min(40, Math.max(2, Math.round(+v || 12)));
document.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
  const e = $('colors'); e.value = clampColors(+e.value + +b.dataset.step);
  e.dispatchEvent(new Event('input', { bubbles: true }));
}));
$('colors').addEventListener('change', () => { $('colors').value = clampColors($('colors').value); $('colors').dispatchEvent(new Event('input', { bubbles: true })); });
// preço da meada: editado numa janela aberta pelo botão ao lado do custo
if (S.price !== undefined) $('price').value = S.price;
let priceBefore = '';
$('summary').addEventListener('click', e => {
  if (!e.target.closest('#editPrice')) return;
  priceBefore = $('price').value; $('priceDlg').showModal(); $('price').select();
});
$('priceDlg').addEventListener('close', () => {
  if ($('priceDlg').returnValue === 'ok') {
    $('price').value = price().toFixed(2); S.price = $('price').value;
    try { localStorage.setItem('pontocruz', JSON.stringify(S)); } catch (e) {}
    if (pat) render();
  } else $('price').value = priceBefore;
});

/* ---------- carregar imagem e recorte ---------- */
// src: imagem (já rodada) num canvas; crop: retângulo normalizado 0–1
let imgId = 0;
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
  $('cropInfo').textContent = t('crop.info', { w: pxw, h: pxh });
}
function load(file) {
  if (!file) return;
  if (/\.pontocruz$/i.test(file.name) || file.type === 'application/json') { openProjectFile(file); return; }
  if (!file.type.startsWith('image/')) return;
  const url = URL.createObjectURL(file), im = new Image();
  im.onload = () => {
    img = im; removed.clear(); forced.clear(); rot = 0; crop = { x: 0, y: 0, w: 1, h: 1 }; imgId++;
    imgData = encodeImage(im); $('resume').hidden = true;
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
$('rotBtn').addEventListener('click', () => { if (!img) return; rot = (rot + 1) % 4; crop = { x: 0, y: 0, w: 1, h: 1 }; makeSrc(); fitRatio(); });
$('fullBtn').addEventListener('click', () => { if (!img) return; crop = { x: 0, y: 0, w: 1, h: 1 }; fitRatio(); });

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
  snap = { crop: { ...crop }, ratio, shape, rot };
  $('editor').showModal(); drawCrop();
});
function cancelEdit() {
  if (snap) {
    const rotChanged = snap.rot !== rot;
    ({ ratio, shape, rot } = snap); crop = { ...snap.crop };
    if (rotChanged) makeSrc();
    snap = null; drawCrop();
  }
}
$('edCancel').addEventListener('click', () => { cancelEdit(); $('editor').close(); });
$('editor').addEventListener('cancel', cancelEdit);
$('edApply').addEventListener('click', () => { snap = null; $('editor').close(); drawThumb(); run(); });

// arrastar e redimensionar o recorte
{
  const stage = $('stage'), MIN = 0.04;
  let drag = null;
  stage.addEventListener('pointerdown', e => {
    if (!src) return;
    const r = stage.getBoundingClientRect();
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
        // w e h são frações da largura/altura da imagem: em píxeis, (w·IW)/(h·IH) = rr
        const k = src.height / src.width;
        const hn = w / (k * rr);                     // altura que corresponde à largura
        if (hn > h) h = hn; else w = h * k * rr;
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

  // fundo: transparente, ou parecido com os cantos e ligado à borda
  const bg = new Uint8Array(n), tol = +$('bgTol').value;
  for (let c = 0; c < n; c++) if (A[c] < 0.5) bg[c] = 1;
  if (tol) {
    // pontos de referência: cantos do recorte, ou extremos do círculo
    const inward = (x, y, dx, dy) => { while (x >= 0 && y >= 0 && x < W && y < H) { const c = y * W + x; if (!bg[c]) return c; x += dx; y += dy; } return -1; };
    const hw = W >> 1, hh = H >> 1;
    const anchors = (shape === 'circle'
      ? [inward(hw, 0, 0, 1), inward(hw, H - 1, 0, -1), inward(0, hh, 1, 0), inward(W - 1, hh, -1, 0)]
      : [0, W - 1, n - W, n - 1].filter(c => !bg[c])).filter(c => c >= 0).map(c => L[c]);
    if (anchors.length) {
      const ref = [0, 1, 2].map(i => anchors.reduce((s, p) => s + p[i], 0) / anchors.length);
      const stack = [];
      // sementes: pontos na borda do recorte ou encostados à área sem bordar
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const c = y * W + x; if (bg[c]) continue;
        if (!x || !y || x === W - 1 || y === H - 1 || bg[c - 1] || bg[c + 1] || bg[c - W] || bg[c + W]) stack.push(c);
      }
      while (stack.length) {
        const c = stack.pop();
        if (bg[c] || de2000(L[c], ref) > tol) continue;
        bg[c] = 2;
        const x = c % W, y = (c - x) / W;
        if (x > 0) stack.push(c - 1); if (x < W - 1) stack.push(c + 1);
        if (y > 0) stack.push(c - W); if (y < H - 1) stack.push(c + W);
      }
    }
  }

  // paleta: k-means em Lab sobre uma amostra dos pontos, depois a linha DMC mais próxima de cada centro
  const idx = []; for (let c = 0; c < n; c++) if (!bg[c]) idx.push(c);
  const step = Math.max(1, Math.floor(idx.length / 20000));
  const pts = []; for (let i = 0; i < idx.length; i += step) pts.push(L[idx[i]]);
  const K = clampColors($('colors').value);
  const exact = !!S.advExact, minDelta = +S.advDelta || 0;
  const paletteFor = k => {
    k = Math.min(k, pts.length); if (!k) return [];
    const rnd = rng(7), cen = [pts[Math.floor(rnd() * pts.length)].slice()];
    const dist = new Float32Array(pts.length).fill(1e9);
    while (cen.length < k) {
      let sum = 0;
      for (let i = 0; i < pts.length; i++) { const d = d76(pts[i], cen[cen.length - 1]); if (d < dist[i]) dist[i] = d; sum += dist[i]; }
      if (!sum) break;
      let r = rnd() * sum, i = 0;
      while ((r -= dist[i]) > 0 && i < pts.length - 1) i++;
      cen.push(pts[i].slice());
    }
    for (let it = 0; it < 14; it++) {
      const acc = cen.map(() => [0, 0, 0, 0]);
      for (const p of pts) {
        let bi = 0, bd = 1e9;
        for (let j = 0; j < cen.length; j++) { const d = d76(p, cen[j]); if (d < bd) { bd = d; bi = j; } }
        const a = acc[bi]; a[0] += p[0]; a[1] += p[1]; a[2] += p[2]; a[3]++;
      }
      cen.forEach((c, j) => { const a = acc[j]; if (a[3]) { c[0] = a[0] / a[3]; c[1] = a[1] / a[3]; c[2] = a[2] / a[3]; } });
    }
    const seen = new Set(), out = [];
    for (const c of cen) { const d = nearestDMC(c); if (!seen.has(d.code)) { seen.add(d.code); out.push(d); } }
    return out;
  };
  // quantos pontos da amostra ficam com cada cor
  const usage = list => { const u = new Array(list.length).fill(0); for (const p of pts) { let bi = 0, bd = 1e9; list.forEach((q, j) => { const d = d76(p, q.lab); if (d < bd) { bd = d; bi = j; } }); u[bi]++; } return u; };
  // diferença mínima: entre duas cores DMC parecidas, fica a mais usada
  const prune = list => {
    if (!minDelta || list.length < 2) return list;
    const u = usage(list), keep = [];
    list.map((p, j) => j).sort((a, b) => u[b] - u[a]).forEach(j => { if (keep.every(q => de2000(q.lab, list[j].lab) >= minDelta)) keep.push(list[j]); });
    return keep;
  };
  let pal = prune(paletteFor(K));
  if (exact && pal.length < K) {
    // duas cores da imagem podem cair na mesma linha DMC: pede mais centros até ter K cores diferentes
    let k = K;
    for (let tries = 0; pal.length < K && tries < 8 && k < Math.min(pts.length, K * 5); tries++) {
      k += Math.max(2, K - pal.length);
      const cand = prune(paletteFor(k));
      if (cand.length > pal.length) pal = cand;
    }
  }
  if (exact && pal.length > K) { const u = usage(pal); pal = pal.map((p, j) => j).sort((a, b) => u[b] - u[a]).slice(0, K).sort((a, b) => a - b).map(j => pal[j]); }
  palNote = exact && pal.length < K && idx.length ? t('adv.notEnough', { n: pal.length }) : '';

  base = { W, H, n, L, R, Gc, B, bg, pal, count };
  const key = [imgId, W, H, rot, shape, crop.x, crop.y, crop.w, crop.h].join('|');
  if (edits.key !== key) {
    const had = edits.arr && edits.arr.some(v => v);
    edits = { key, arr: new Uint8Array(n), undo: [] };
    editsNote = had; $('editNote').textContent = had ? t('note.editsCleared') : '';
  }
  // ao abrir um projeto, repõe as edições feitas com o pincel
  if (pendingEdits) { if (pendingEdits.length === n) { edits.arr.set(pendingEdits); editsNote = false; $('editNote').textContent = ''; } pendingEdits = null; }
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
  // mínimo de pontos por cor: cores abaixo do mínimo saem e os pontos vão para a mais próxima;
  // repete porque, ao sair uma cor, as outras ganham pontos
  const minSt = Math.max(0, Math.round(+S.advMin || 0));
  auto.clear();
  let kept, out, kc, g0;
  for (let pass = 0; pass < 10; pass++) {
    kept = pal.filter((p, j) => cnt[j] && !removed.has(p.code) && !auto.has(p.code));
    out = kept.length === pal.filter((p, j) => cnt[j]).length ? null : assign(kept);
    const idxOf = new Map(kept.map((p, j) => [p.code, j]));
    const cell = c => out ? out[c] : (full[c] < 0 ? -1 : idxOf.get(pal[full[c]].code));
    kc = new Array(kept.length).fill(0); g0 = new Int16Array(n);
    for (let c = 0; c < n; c++) { g0[c] = cell(c); if (g0[c] >= 0) kc[g0[c]]++; }
    if (!minSt) break;
    const low = kept.map((p, j) => j).filter(j => kc[j] < minSt && !forced.has(kept[j].code));
    if (!low.length || low.length >= kept.length) break;
    low.forEach(j => auto.add(kept[j].code));
  }
  kc = new Array(kept.length).fill(0);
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
  const removedList = pal.map((p, j) => j).filter(j => cnt[j] && (removed.has(pal[j].code) || auto.has(pal[j].code))).map(j => {
    const t = new Map();
    for (let c = 0; c < n; c++) if (full[c] === j && g0[c] >= 0) t.set(g0[c], (t.get(g0[c]) || 0) + 1);
    const best = [...t].sort((a, b) => b[1] - a[1])[0];
    return { ...mk(pal[j], cnt[j]), to: best ? kept[best[0]] : null, auto: auto.has(pal[j].code) && !removed.has(pal[j].code) };
  });
  pat = { W, H, grid, colors, removedList, count, strands: +$('strands').value };
  render();
}

/* ---------- separadores ---------- */
function showTab(id) {
  document.querySelectorAll('[role=tab]').forEach(t => {
    const on = t.dataset.tab === id;
    t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    $(t.dataset.tab).hidden = !on;
  });
}
document.querySelectorAll('[role=tab]').forEach(t => {
  t.addEventListener('click', () => { if (!t.disabled) showTab(t.dataset.tab); });
  t.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const tabs = [...document.querySelectorAll('[role=tab]:not(:disabled)')], i = tabs.indexOf(t);
    const nx = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; nx.focus(); showTab(nx.dataset.tab);
  });
});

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
const eur = v => v.toLocaleString(LANG, { style: 'currency', currency: 'EUR' });
const fmt = n => n.toLocaleString(LANG);

function render() {
  const { W, H, colors, count } = pat;
  const total = colors.reduce((s, c) => s + c.count, 0);
  const cm = v => (v * 2.54 / count).toLocaleString(LANG, { maximumFractionDigits: 1 });
  const nSk = colors.reduce((s, c) => s + skeins(c.count), 0);
  const m1 = v => v.toLocaleString(LANG, { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  $('summary').innerHTML = [
    [`${W}<i>×</i>${H}`, t('sum.stitches')], [`${cm(W)}<i>×</i>${cm(H)}<small>cm</small>`, t('sum.size')],
    [colors.length, t('sum.colors')], [fmt(total), t('sum.toStitch')],
    [nSk, t('sum.skeins')]
  ].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('') +
    `<div class="cost"><b>${eur(nSk * price())} <button id="editPrice" type="button" aria-label="${esc(t('aria.editPrice'))}" title="${esc(t('aria.editPrice'))}">✎</button></b><span>${esc(t('sum.cost'))}<br>${esc(t('sum.perSkein', { p: eur(price()) }))}</span></div>`;
  const one = colors.length <= 1;
  const sw = c => `<span class="sw" style="background:${c.hex};color:${c.dark ? '#fff' : '#111'}">${esc(c.sym)}</span>`;
  $('legend').innerHTML = `<thead><tr><th>${t('th.keep')}</th><th></th><th>DMC</th><th>${t('th.name')}</th><th>${t('th.stitches')}</th><th>${t('th.length')}</th><th>${t('th.skeins')}</th><th>${t('th.cost')}</th></tr></thead><tbody>` + colors.map(c =>
    `<tr><td><input type="checkbox" class="keep" data-code="${esc(c.code)}" checked ${one ? 'disabled' : ''} aria-label="${esc(t('aria.keep', { c: c.code }))}"></td><td>${sw(c)}</td><td><b>${esc(c.code)}</b></td><td>${esc(c.name)}</td><td class="n">${fmt(c.count)}</td><td class="n">${m1(meters(c.count))}</td><td class="n"><b>${skeins(c.count)}</b></td><td class="n">${eur(skeins(c.count) * price())}</td></tr>`).join('') +
    pat.removedList.map(c =>
    `<tr class="off"><td><input type="checkbox" class="keep" data-code="${esc(c.code)}" aria-label="${esc(t('aria.restore', { c: c.code }))}"></td><td>${sw(c)}</td><td><b>${esc(c.code)}</b></td><td>${esc(c.name)}<br><small>${c.auto ? esc(t('leg.fewer', { n: fmt(+S.advMin || 0) })) + ' · ' : ''}${c.to ? `${esc(t('leg.replaced'))} <b>${esc(c.to.code)}</b> ${esc(c.to.name)}` : esc(t('leg.removed'))}</small></td><td class="n">${fmt(c.count)}</td><td class="n">–</td><td class="n">–</td><td class="n">–</td></tr>`).join('') +
    `</tbody><tfoot><tr><td></td><td></td><td colspan="2"><b>${esc(t('leg.threads'))}</b></td><td class="n">${fmt(total)}</td><td class="n">${m1(colors.reduce((s, c) => s + meters(c.count), 0))}</td><td class="n"><b>${nSk}</b></td><td class="n">${eur(nSk * price())}</td></tr>` +
    `<tr class="total"><td></td><td></td><td colspan="5"><b>${esc(t('leg.threadCost'))}</b></td><td class="n"><b>${eur(nSk * price())}</b></td></tr></tfoot>`;
  $('resetBtn').hidden = !pat.removedList.length;
  $('resetBtn').textContent = pat.removedList.length > 1 ? t('btn.reset.many', { n: pat.removedList.length }) : t('btn.reset.one');
  drawPreview(); drawChart();
  $('advNote').textContent = palNote;
  $('result').hidden = false; $('summary').hidden = false; $('tabChart').disabled = false;
  autosave();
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
  if (pat) { drawChart(); autosave(); }
}));
$('zoomIn').addEventListener('click', () => { zoom = Math.min(36, zoom + 4); if (pat) { drawChart(); autosave(); } });
$('zoomOut').addEventListener('click', () => { zoom = Math.max(6, zoom - 4); if (pat) { drawChart(); autosave(); } });

function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
$('pngBtn').addEventListener('click', () => {
  const cv = document.createElement('canvas'), { W, H } = pat;
  paintChart(cv, Math.max(8, Math.min(24, Math.floor(Math.sqrt(15e6 / (W * H))))), 0, 0, W, H);
  cv.toBlob(b => download(b, t('file.png')));
});
$('legend').addEventListener('change', e => {
  const b = e.target.closest('.keep'); if (!b || !base) return;
  toggleColor(b.dataset.code, b.checked);
  build();
});
$('resetBtn').addEventListener('click', () => { removed.clear(); forced.clear(); if (base) build(); });
function toggleColor(code, keep) {
  if (keep) { removed.delete(code); if (auto.has(code)) forced.add(code); }
  else { removed.add(code); forced.delete(code); }
  build();
}

/* ---------- ajustes avançados de cores (painel dentro da legenda) ---------- */
const ADV = { exact: () => (S.advExact ? 1 : 0), min: () => +S.advMin || 0, delta: () => +S.advDelta || 0 };
// valores guardados de versões anteriores passam para a opção mais próxima
const nearestOpt = (v, opts) => opts.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
S.advMin = String(nearestOpt(+S.advMin || 0, [0, 50, 100, 200])); S.advDelta = String(nearestOpt(+S.advDelta || 0, [0, 5, 9, 14]));
function syncAdv() {
  document.querySelectorAll('[data-adv]').forEach(g => {
    const cur = ADV[g.dataset.adv]();
    g.querySelectorAll('button').forEach(b => { const on = +b.dataset.v === cur; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  });
  const active = ADV.exact() || ADV.min() || ADV.delta();
  $('advBtn').classList.toggle('active', !!active);
  $('advNote').textContent = palNote;
}
document.querySelectorAll('[data-adv]').forEach(g => g.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const k = g.dataset.adv, v = +b.dataset.v;
  if (k === 'exact') S.advExact = !!v; else if (k === 'min') S.advMin = String(v); else S.advDelta = String(v);
  try { localStorage.setItem('pontocruz', JSON.stringify(S)); } catch (err) {}
  syncAdv();
  // tirar cores com poucos pontos só refaz a legenda; as outras escolhem a paleta de novo
  if (k === 'min') { if (base) build(); } else run();
}));
$('advBtn').addEventListener('click', () => {
  const p = $('advPanel'); p.hidden = !p.hidden;
  $('advBtn').setAttribute('aria-expanded', !p.hidden);
});
$('advReset').addEventListener('click', () => {
  Object.assign(S, { advExact: false, advMin: '0', advDelta: '0' });
  try { localStorage.setItem('pontocruz', JSON.stringify(S)); } catch (err) {}
  removed.clear(); forced.clear(); syncAdv(); run();
});
syncAdv();
$('csvBtn').addEventListener('click', () => {
  const p = price(), num = v => v.toLocaleString(LANG, { maximumFractionDigits: 2 });
  const rows = [[t('csv.symbol'), 'DMC', t('th.name'), 'Hex', t('th.stitches'), t('th.length'), t('th.skeins'), t('csv.cost')]]
    .concat(pat.colors.map(c => [c.sym, c.code, c.name, c.hex, c.count, num(meters(c.count)), skeins(c.count), num(skeins(c.count) * p)]));
  const nSk = pat.colors.reduce((s, c) => s + skeins(c.count), 0);
  rows.push(['', '', t('leg.threads'), '', '', '', nSk, num(nSk * p)]);
  download(new Blob(['\ufeff' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(LANG === 'en-GB' ? ',' : ';')).join('\n')], { type: 'text/csv' }), t('file.csv'));
});

// impressão: 1.ª página com resumo e legenda, depois o gráfico em blocos de 50 × 60
$('printBtn').addEventListener('click', () => {
  const { W, H } = pat, MW = 60, MH = 80, pages = [];
  const nx = Math.ceil(W / MW), ny = Math.ceil(H / MH), BW = Math.ceil(W / nx), BH = Math.ceil(H / ny);
  pages.push(`<div class="pg"><h3>${esc(t('print.title'))}</h3>${$('summary').outerHTML.replace('id="summary"', '')}<img src="${$('preview').toDataURL()}" style="max-width:60%;margin:8px 0"><table>${$('legend').innerHTML}</table></div>`);
  for (let by = 0; by < ny; by++) for (let bx = 0; bx < nx; bx++) {
    const x0 = bx * BW, y0 = by * BH, w = Math.min(BW, W - x0), h = Math.min(BH, H - y0), cv = document.createElement('canvas');
    paintChart(cv, 24, x0, y0, w, h);
    pages.push(`<div class="pg"><h3>${esc(t('print.page', { i: pages.length, n: nx * ny, c1: x0 + 1, c2: x0 + w, r1: y0 + 1, r2: y0 + h }))}</h3><img src="${cv.toDataURL()}" style="width:${(cv.width / (MW * 24 + 2 * 43.2) * 100).toFixed(1)}%"></div>`);
  }
  $('print').innerHTML = pages.join('');
  setTimeout(() => window.print(), 300);
});

// mudar de língua: refaz os textos gerados pelo app
document.addEventListener('langchange', () => {
  syncLabels();
  if (src) drawCrop();
  $('editNote').textContent = editsNote ? t('note.editsCleared') : '';
  syncAdv();
  if (pat) render();
});

/* ---------- guardar e retomar projetos ---------- */
const PROJ_KEYS = ['fabric', 'sizeMode', 'sizeVal', 'colors', 'strands', 'bgTol', 'dither', 'clean'];
// imagem do projeto: reduzida a 2400 px; PNG se tiver transparência, senão JPEG
function encodeImage(im) {
  const k = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight));
  const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, c.width, c.height);
  const d = g.getImageData(0, 0, c.width, c.height).data; let alpha = false;
  for (let i = 3; i < d.length; i += 16) if (d[i] < 250) { alpha = true; break; }
  return alpha ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.92);
}
const b64 = a => { let s = ''; for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); };
const unb64 = s => Uint8Array.from(atob(s), ch => ch.charCodeAt(0));
function projectState() {
  if (!img || !imgData) return null;
  return {
    app: 'ponto-cruz', version: 1, savedAt: new Date().toISOString(), image: imgData,
    rot, crop: { ...crop }, ratio, shape,
    settings: Object.fromEntries(PROJ_KEYS.map(k => [k, $(k).type === 'checkbox' ? $(k).checked : $(k).value])),
    adv: { exact: !!S.advExact, min: S.advMin, delta: S.advDelta }, price: $('price').value,
    removed: [...removed], forced: [...forced],
    edits: edits.arr && edits.arr.some(v => v) ? { n: edits.arr.length, data: b64(edits.arr) } : null,
    view: { mode, zoom }
  };
}
function restoreProject(p) {
  if (!p || p.app !== 'ponto-cruz' || typeof p.image !== 'string' || !p.image.startsWith('data:image/')) { toast(t('proj.bad')); return; }
  const im = new Image();
  im.onload = () => {
    for (const k of PROJ_KEYS) if (p.settings && k in p.settings) {
      const e = $(k); if (e.type === 'checkbox') e.checked = !!p.settings[k]; else e.value = p.settings[k]; S[k] = e.type === 'checkbox' ? e.checked : e.value;
    }
    if (p.adv) Object.assign(S, { advExact: !!p.adv.exact, advMin: String(+p.adv.min || 0), advDelta: String(+p.adv.delta || 0) });
    if (p.price !== undefined) { $('price').value = p.price; S.price = String(p.price); }
    try { localStorage.setItem('pontocruz', JSON.stringify(S)); } catch (e) {}
    syncLabels(); syncAdv();
    img = im; imgData = p.image; imgId++;
    removed.clear(); (p.removed || []).forEach(c => removed.add(String(c)));
    forced.clear(); (p.forced || []).forEach(c => forced.add(String(c)));
    rot = [0, 1, 2, 3].includes(p.rot) ? p.rot : 0;
    const cr = p.crop || {};
    crop = [cr.x, cr.y, cr.w, cr.h].every(v => typeof v === 'number' && v >= 0 && v <= 1) ? { x: cr.x, y: cr.y, w: cr.w, h: cr.h } : { x: 0, y: 0, w: 1, h: 1 };
    ratio = p.ratio in RATIOS ? p.ratio : 'free'; shape = p.shape === 'circle' ? 'circle' : 'rect';
    if (p.view) {
      if (['both', 'sym', 'col'].includes(p.view.mode)) { mode = p.view.mode; document.querySelectorAll('[data-mode]').forEach(o => o.classList.toggle('on', o.dataset.mode === mode)); }
      if (+p.view.zoom >= 6 && +p.view.zoom <= 36) zoom = +p.view.zoom;
    }
    pendingEdits = p.edits && typeof p.edits.data === 'string' ? unb64(p.edits.data) : null;
    $('drop').classList.add('has'); $('imgReady').hidden = false; $('resume').hidden = true;
    makeSrc(); drawCrop(); drawThumb(); run();
    toast(t('proj.loaded'));
  };
  im.onerror = () => toast(t('proj.bad'));
  im.src = p.image;
}
function openProjectFile(file) {
  file.text().then(txt => { let p = null; try { p = JSON.parse(txt); } catch (e) {} restoreProject(p); }).catch(() => toast(t('proj.bad')));
}
$('projFile').addEventListener('change', e => { const f = e.target.files[0]; if (f) openProjectFile(f); e.target.value = ''; });
$('saveProj').addEventListener('click', () => {
  const p = projectState(); if (!p) return;
  const d = new Date(), pad = v => String(v).padStart(2, '0');
  const name = `${t('file.project')}-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.pontocruz`;
  download(new Blob([JSON.stringify(p)], { type: 'application/json' }), name);
  toast(t('proj.saved', { name }));
});

// aviso curto no fundo do ecrã
let toastTimer;
function toast(msg) {
  const e = $('toast'); e.textContent = msg; e.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => e.classList.remove('on'), 3500);
}

// salvamento automático do último projeto no navegador (IndexedDB: aguenta imagens grandes)
let dbp = null;
const idb = () => dbp || (dbp = new Promise((res, rej) => {
  const r = indexedDB.open('pontocruz', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
}));
const idbDo = (mode, fn) => idb().then(db => new Promise((res, rej) => {
  const tx = db.transaction('kv', mode), out = fn(tx.objectStore('kv'));
  tx.oncomplete = () => res(out && out.result); tx.onerror = () => rej(tx.error);
})).catch(() => null);
let autoTimer;
function autosave() {
  clearTimeout(autoTimer);
  autoTimer = setTimeout(() => { const p = projectState(); if (p) idbDo('readwrite', st => st.put(p, 'last')); }, 800);
}
let saved = null;
const resumeText = () => { if (saved) $('resumeText').textContent = t('proj.resumeQ', { when: new Date(saved.savedAt).toLocaleString(LANG, { dateStyle: 'medium', timeStyle: 'short' }) }); };
idbDo('readonly', st => st.get('last')).then(p => {
  if (!p || img || p.app !== 'ponto-cruz') return;
  saved = p; $('resumeImg').src = p.image; resumeText(); $('resume').hidden = false;
});
$('resumeBtn').addEventListener('click', () => { if (saved) restoreProject(saved); });
$('discardBtn').addEventListener('click', () => { $('resume').hidden = true; saved = null; idbDo('readwrite', st => st.delete('last')); });
document.addEventListener('langchange', resumeText);
}
