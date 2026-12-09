/* Shared behaviour for every page: nav, pager, KaTeX, quizzes, table labels, plot helper.
   A page declares itself with <body data-page="ID" data-root="." or ".."> */
window.SP = (function(){
const LESSONS = [
 {id:'00', f:'lessons/00-math-toolkit.html', ch:'0', t:'Math toolkit: derivatives, primitives, integration techniques', s:'beyond'},
 {id:'01', f:'lessons/01-signals-and-classification.html', ch:'I', t:'Signals, noise, systems and their classification', s:'5–10'},
 {id:'02', f:'lessons/02-special-signals.html', ch:'I', t:'Special signals and the frequency view', s:'10–14'},
 {id:'03', f:'lessons/03-fourier-series.html', ch:'II', t:'Fourier series', s:'16–22'},
 {id:'04', f:'lessons/04-fourier-transform.html', ch:'II', t:'The Fourier transform', s:'23–29'},
 {id:'05', f:'lessons/05-convolution-and-lti-systems.html', ch:'II', t:'Convolution and LTI systems', s:'26, 54–55'},
 {id:'06', f:'lessons/06-laplace-transform.html', ch:'II', t:'The Laplace transform', s:'30–33'},
 {id:'07', f:'lessons/07-laplace-methods-and-exercises.html', ch:'II', t:'Laplace in practice: exercises and ODEs', s:'34–41'},
 {id:'08', f:'lessons/08-z-transform.html', ch:'II', t:'The Z transform', s:'42–52'},
 {id:'09', f:'lessons/09-filtering.html', ch:'II', t:'Filtering and the RC filter', s:'53–56'},
 {id:'10', f:'lessons/10-modulation.html', ch:'II', t:'Amplitude modulation', s:'57–61'},
 {id:'11', f:'lessons/11-sampling.html', ch:'III', t:'Sampling and Shannon’s theorem', s:'62–70'},
 {id:'12', f:'lessons/12-quantization-and-coding.html', ch:'III', t:'Quantization and binary coding', s:'71–74'},
 {id:'13', f:'lessons/13-digitization-workshop.html', ch:'III', t:'Digitization workshop: ADC and DAC end to end', s:'75–77'},
 {id:'14', f:'lessons/14-dft-and-fft.html', ch:'IV', t:'The DFT and the FFT', s:'beyond'},
 {id:'15', f:'lessons/15-digital-filters.html', ch:'IV', t:'Digital filters: FIR, IIR and difference equations', s:'beyond'}
];
const EXTRAS = [
 {id:'formulas', f:'formulas.html', t:'Formula sheet'},
 {id:'glossary', f:'glossary.html', t:'Glossary (French ↔ English)'},
 {id:'videos', f:'videos.html', t:'All video lessons'}
];
const CH = {'0':'Start here · Math toolkit', I:'Chapter I · Introduction', II:'Chapter II · Signal analysis', III:'Chapter III · Digitization', IV:'Chapter IV · Digital signal processing'};
const body = document.body, page = body.dataset.page || '', root = (body.dataset.root || '.') + '/';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const logo = '<svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true"><path d="M1 10c3-8 5-8 8 0s5 8 8 0 5-8 8 0" fill="none" stroke="#ff2e7e" stroke-width="2.6" stroke-linecap="round"/></svg>';

function nav(){
 const top = document.createElement('div');
 top.className = 'top';
 top.innerHTML = `<div class="in"><a class="brand" href="${root}index.html">${logo}Signal Processing, Explained</a>
  <a class="tl" href="${root}formulas.html">Formulas</a><a class="tl" href="${root}glossary.html">Glossary</a><a class="tl" href="${root}videos.html">Videos</a>
  <button type="button" aria-expanded="false" aria-controls="drawer">Lessons</button></div>`;
 const dr = document.createElement('nav');
 dr.className = 'drawer'; dr.id = 'drawer'; dr.setAttribute('aria-label', 'All lessons');
 let h = '';
 for (const c of Object.keys(CH)) {
  h += `<div><h4>${esc(CH[c])}</h4>` + LESSONS.filter(l => l.ch === c).map(l => `<a href="${root}${l.f}"${l.id === page ? ' aria-current="page"' : ''}><b>${l.id}</b>${esc(l.t)}</a>`).join('') + '</div>';
 }
 h += '<div><h4>Reference</h4>' + EXTRAS.map(e => `<a href="${root}${e.f}"${e.id === page ? ' aria-current="page"' : ''}>${esc(e.t)}</a>`).join('') + `<a href="${root}Signal-Processing-Explained.pdf">Download everything as PDF</a></div>`;
 dr.innerHTML = '<div class="in">' + h + '</div>';
 body.prepend(dr); body.prepend(top);
 const b = top.querySelector('button');
 b.addEventListener('click', () => { const o = dr.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
}

function pager(){
 const i = LESSONS.findIndex(l => l.id === page);
 const host = document.getElementById('pager');
 if (i < 0 || !host) return;
 const p = LESSONS[i-1], n = LESSONS[i+1];
 host.className = 'pager';
 host.innerHTML = (p ? `<a href="${root}${p.f}"><small>← Previous · ${p.id}</small><b>${esc(p.t)}</b></a>` : `<a href="${root}index.html"><small>← Back</small><b>Course home</b></a>`)
  + (n ? `<a class="nx" href="${root}${n.f}"><small>Next · ${n.id} →</small><b>${esc(n.t)}</b></a>` : `<a class="nx" href="${root}formulas.html"><small>Next →</small><b>Formula sheet</b></a>`);
}

function footer(){
 const f = document.createElement('footer');
 f.className = 'foot';
 f.innerHTML = '<div class="wrap">Created by <b>Moussa Mohamed Sid’Ahmed</b> (L2 · IPG · FST). An English study companion to the course <i>Mathématique et Traitement du signal</i> (FST, Physics Department, 2023–2024, Dr. Rabia Yahya). Explanations, extra exercises, demos and Chapter IV were written for this guide. Video lessons link to the official 3Blue1Brown and Parth G channels.</div>';
 body.append(f);
}

function toc(){
 const host = document.getElementById('toc');
 if (!host) return;
 const hs = [...document.querySelectorAll('main h2[id]')];
 host.className = 'toc';
 host.innerHTML = '<b>In this lesson</b><ol>' + hs.map(h => `<li><a href="#${h.id}">${esc(h.textContent)}</a></li>`).join('') + '</ol>';
}

function quizzes(){
 document.querySelectorAll('.quiz').forEach(qzw => {
  const items = [...qzw.querySelectorAll('.qz')];
  let done = 0, right = 0;
  const score = document.createElement('p'); score.className = 'qscore'; score.setAttribute('aria-live', 'polite');
  qzw.append(score);
  items.forEach(q => {
   const a = +q.dataset.a;
   const os = [...q.querySelectorAll('button.o')];
   os.forEach((o, k) => { o.type = 'button'; o.addEventListener('click', () => {
    if (q.classList.contains('done')) return;
    q.classList.add('done'); done++;
    if (k === a) { right++; o.classList.add('right'); } else { o.classList.add('wrong'); os[a].classList.add('right'); }
    os.forEach(x => x.setAttribute('aria-disabled', 'true'));
    if (done === items.length) score.textContent = `Score: ${right} / ${items.length}` + (right === items.length ? ' · perfect.' : ' · reread the explanations above for the ones you missed.');
   }); });
  });
 });
}

function stackLabels(){
 for (const t of document.querySelectorAll('table.stack')) {
  const hd = t.rows[0] ? [...t.rows[0].cells].map(c => c.textContent) : [];
  for (const r of [...t.rows].slice(1)) { let i = 0; for (const c of r.cells) { if (!c.dataset.l) c.dataset.l = hd[i] || ''; i += c.colSpan; } }
 }
}

function math(){
 if (window.renderMathInElement) renderMathInElement(body, {delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false}], throwOnError:false});
}

const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#06222e';

/* plot(svg, series, {box:[x0,x1,y0,y1], xt:[[x,label,hideOnSmall]], yt:[...], xlab, ylab, zero:true})
   series: {pts:[[x,y]...], c:color, w:width, dash:bool} | {stems:[[x,y]], c} | {bars:[[x,y]], c, bw} | {dots:[[x,y]], c} | {step:[[x,y]], c} */
function plot(svg, series, o){
 const W = svg.clientWidth || 600, H = svg.clientHeight || 260, L = 38, R = 12, T = 12, B = 26;
 const [x0, x1, y0, y1] = o.box, sm = W < 520;
 const X = x => L + (x - x0) / (x1 - x0) * (W - L - R), Y = y => H - B - (y - y0) / (y1 - y0) * (H - T - B);
 const ln = css('--line'), mu = css('--mute');
 let s = '';
 const yz = (y0 <= 0 && y1 >= 0) ? 0 : y0;
 s += `<line x1="${L}" y1="${Y(yz)}" x2="${W - R}" y2="${Y(yz)}" stroke="${ln}" stroke-width="1.2"/>`;
 s += `<line x1="${L}" y1="${T}" x2="${L}" y2="${H - B}" stroke="${ln}" stroke-width="1.2"/>`;
 (o.xt || []).forEach(t => { if (sm && t[2]) return; s += `<line x1="${X(t[0])}" y1="${Y(yz) - 3}" x2="${X(t[0])}" y2="${Y(yz) + 3}" stroke="${mu}"/><text x="${X(t[0])}" y="${H - 7}" font-size="12" text-anchor="middle" fill="${mu}">${esc(t[1])}</text>`; });
 (o.yt || []).forEach(t => { if (sm && t[2]) return; s += `<text x="${L - 6}" y="${Y(t[0]) + 4}" font-size="12" text-anchor="end" fill="${mu}">${esc(t[1])}</text><line x1="${L}" y1="${Y(t[0])}" x2="${W - R}" y2="${Y(t[0])}" stroke="${ln}" stroke-dasharray="2 4" stroke-width=".8"/>`; });
 if (o.xlab) s += `<text x="${W - R}" y="${Y(yz) - 6}" font-size="12" text-anchor="end" fill="${mu}">${esc(o.xlab)}</text>`;
 if (o.ylab) s += `<text x="${L + 6}" y="${T + 10}" font-size="12" fill="${mu}">${esc(o.ylab)}</text>`;
 const cl = (v) => Math.max(T - 4, Math.min(H - B + 4, v));
 for (const r of series) {
  const c = r.c || css('--ink');
  if (r.pts) s += `<path fill="none" stroke="${c}" stroke-width="${r.w || 2.2}" stroke-linejoin="round" ${r.dash ? 'stroke-dasharray="6 5"' : ''} d="${r.pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + cl(Y(p[1])).toFixed(1)).join('')}"/>`;
  if (r.step) { let d = ''; r.step.forEach((p, i) => { const nx = r.step[i + 1] ? r.step[i + 1][0] : p[0] + (r.dx || 0); d += (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1) + 'L' + X(nx).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }); s += `<path fill="none" stroke="${c}" stroke-width="${r.w || 2.4}" d="${d}"/>`; }
  if (r.stems) r.stems.forEach(([a, b]) => { s += `<line x1="${X(a)}" y1="${Y(yz)}" x2="${X(a)}" y2="${cl(Y(b))}" stroke="${c}" stroke-width="${r.w || 2}"/><circle cx="${X(a)}" cy="${cl(Y(b))}" r="${r.r || 3.8}" fill="${c}"/>`; });
  if (r.arrows) r.arrows.forEach(([a, b]) => { const y = cl(Y(b)); s += `<line x1="${X(a)}" y1="${Y(yz)}" x2="${X(a)}" y2="${y}" stroke="${c}" stroke-width="2.4"/><path d="M${X(a) - 5} ${y + (b >= 0 ? 8 : -8)}L${X(a)} ${y}L${X(a) + 5} ${y + (b >= 0 ? 8 : -8)}" fill="none" stroke="${c}" stroke-width="2.4"/>`; });
  if (r.dots) r.dots.forEach(([a, b]) => { s += `<circle cx="${X(a)}" cy="${cl(Y(b))}" r="${r.r || 4}" fill="${c}"/>`; });
  if (r.bars) r.bars.forEach(([a, b]) => { const bw = (r.bw || 0.8) * (W - L - R) / ((x1 - x0) || 1); s += `<rect x="${X(a) - bw / 2}" y="${Math.min(Y(b), Y(yz))}" width="${bw}" height="${Math.abs(Y(b) - Y(yz))}" fill="${c}" rx="2"/>`; });
  if (r.text) r.text.forEach(([a, b, t]) => { s += `<text x="${X(a)}" y="${Y(b)}" font-size="12.5" fill="${c}" text-anchor="middle">${esc(t)}</text>`; });
 }
 svg.innerHTML = s;
}

/* live(svgOrList, draw, inputs): redraw on resize and on input events */
const observers = [];
function live(els, draw, inputs){
 const list = Array.isArray(els) ? els : [els];
 const ro = new ResizeObserver(() => draw()); observers.push(ro);
 list.forEach(e => e && ro.observe(e));
 (inputs || []).forEach(i => i && i.addEventListener('input', draw));
 draw();
}
const range = (a, b, n) => Array.from({length: n + 1}, (_, i) => a + (b - a) * i / n);
const sinc = x => x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x);

nav(); pager(); toc(); footer(); stackLabels(); quizzes();
if (document.readyState === 'complete') math(); else window.addEventListener('load', math);
return {plot, live, css, range, sinc, esc, LESSONS, EXTRAS};
})();
