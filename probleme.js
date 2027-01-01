/* Banca de probleme ilustrate: 100 de probleme noi, fiecare cu variante explicate,
   indiciu, rezolvare pas cu pas, „explică-mi altfel”, sfat și sursă.
   Format: {id, cat, q (HTML), o:[[text, de ce e greșit], ...], ans, hint, ex:[pași], alt, tip, src, steps, v?(pas)→SVG} */
const PRO_EXTRA = (() => {
  const L = [];
  const F = n => { const r = Math.round(n * 100) / 100; return String(r).replace('.', ','); };
  // Prima variantă e cea corectă; restul sunt capcane cu explicație. Duplicatele sunt eliminate.
  function O(ok, traps) {
    const seen = new Set([String(ok)]), out = [[String(ok), '']];
    for (const [v, why] of traps) { const k = String(v); if (seen.has(k)) continue; seen.add(k); out.push([k, why]); if (out.length === 4) break; }
    if (out.length < 4) throw new Error('Prea puține variante pentru ' + ok);
    return out;
  }
  // „20 de lei”, „5 lei”: în română, numerele întregi de la 20 în sus cer „de”.
  const N = (n, u) => { const d = Number.isInteger(n) && (n % 100 >= 20 || (n % 100 === 0 && n > 0)); return `${F(n)} ${d ? 'de ' : ''}${u}`; };
  const add = it => L.push(Object.assign({ ans: 0 }, it));
  const T = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" ${c}>${t}</text>`;

  /* ---------- 1. Serii numerice (12) ---------- */
  function seriesVis(terms, ops, ans, s) {
    const n = terms.length, sp = 560 / n, x0 = 20 + sp / 2; let o = '';
    terms.forEach((v, i) => { o += `<circle cx="${x0 + i * sp}" cy="150" r="27" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/>` + T(x0 + i * sp, 158, v, 'middle', 'font-size="20" font-weight="700"'); });
    const lx = x0 + (n - 1) * sp, last = s >= 3;
    o += `<circle cx="${lx}" cy="150" r="27" fill="${last ? 'var(--hi)' : 'var(--bg)'}" stroke="var(--pen)" stroke-width="3" stroke-dasharray="${last ? 0 : 6}"/>` + T(lx, 158, last ? ans : '?', 'middle', 'font-size="20" font-weight="700"');
    if (s >= 1) ops.forEach((op, i) => { if (i < ops.length - 1 || last) { const x = x0 + i * sp; o += `<path d="M${x + 14},122 Q${x + sp / 2},60 ${x + sp - 14},122" fill="none" stroke="var(--pen)" stroke-width="3"/>` + T(x + sp / 2, 78, op, 'middle', 'class="hand"'); } });
    if (s >= 2) o += T(300, 222, ops.meta, 'middle', 'class="hand"');
    return o;
  }
  const sgn = d => (d >= 0 ? '+' : '−') + Math.abs(d);
  // a) diferențe care cresc constant
  [[2, 3, 2], [1, 2, 3], [5, 4, 1], [10, 1, 4], [3, 6, -1], [20, -1, -2]].forEach(([a, d0, k], j) => {
    const seq = [a]; const ds = []; for (let i = 0; i < 5; i++) { ds.push(d0 + k * i); seq.push(seq.at(-1) + ds.at(-1)); }
    const ans = seq.pop(), shown = seq, last = shown.at(-1), dl = ds[3], dn = ds[4];
    const ops = ds.map(sgn); ops.meta = `diferențele se schimbă mereu cu ${sgn(k)}`;
    add({ id: 'sd' + j, cat: 'Serii numerice', q: `Ce număr urmează? <mark>${shown.join(', ')}, ?</mark>`,
      o: O(ans, [[last + dl, `Ai repetat ultima diferență (${sgn(dl)}), ca și cum ar fi constantă. Dar diferențele se schimbă de la un pas la altul.`],
        [ans + k, 'Ai schimbat diferența de două ori. Diferența următoare se schimbă o singură dată față de cea de dinainte.'],
        [ans - k, 'Ai folosit diferența de dinainte, nu pe cea nouă.'], [last * 2, 'Ai dublat ultimul număr, dar șirul nu se dublează: verifică pe primii termeni.'], [ans + 1, 'Foarte aproape: o greșeală de calcul la ultimul pas.']]),
      hint: 'Scrie diferențele dintre numerele vecine. Ce observi la ele?',
      ex: [`Diferențele sunt: ${ds.slice(0, 4).map(sgn).join(', ')}.`, `Ele se schimbă constant, cu ${sgn(k)} la fiecare pas, deci următoarea diferență e ${sgn(dn)}.`, `${last} ${dn >= 0 ? '+' : '−'} ${Math.abs(dn)} = ${ans}.`],
      alt: 'Gândește-te la o scară ale cărei trepte cresc (sau scad) mereu cu aceeași cantitate. Nu treptele sunt egale, ci felul în care se schimbă.',
      tip: 'Dacă diferențele nu sunt egale, calculează diferențele diferențelor. Când acestea sunt constante, ai găsit regula.',
      src: 'Metoda diferențelor finite, folosită în testele de raționament numeric.', steps: 3, v: s => seriesVis([...shown, '?'], ops, ans, s) });
  });
  // b) înmulțire constantă
  [[3, 2], [2, 3], [1, 4]].forEach(([a, r], j) => {
    const seq = [a]; for (let i = 0; i < 5; i++) seq.push(seq.at(-1) * r);
    const ans = seq.pop(), last = seq.at(-1), prev = seq.at(-2);
    const ops = Array(5).fill('×' + r); ops.meta = `fiecare termen e de ${r} ori mai mare`;
    add({ id: 'sm' + j, cat: 'Serii numerice', q: `Ce număr urmează? <mark>${seq.join(', ')}, ?</mark>`,
      o: O(ans, [[last + (last - prev), `Ai adunat ultima diferență (${last - prev}). Dar șirul crește prin înmulțire, iar diferențele cresc și ele.`],
        [last * (r + 1), `Ai înmulțit cu ${r + 1}, nu cu ${r}.`], [ans * r, 'Ai făcut un pas în plus.'], [last + r, `Ai adunat ${r} în loc să înmulțești cu ${r}.`]]),
      hint: 'Împarte fiecare număr la cel de dinaintea lui.',
      ex: [`Rapoartele: ${seq[1]}÷${seq[0]} = ${r}, ${seq[2]}÷${seq[1]} = ${r}…`, `Regula: fiecare termen se înmulțește cu ${r}.`, `${last} × ${r} = ${ans}.`],
      alt: `E ca o populație care se înmulțește de ${r} ori în fiecare generație: creșterea devine tot mai mare, nu rămâne constantă.`,
      tip: 'Când diferențele cresc foarte repede, încearcă rapoartele: creșterea exponențială se vede prin împărțire, nu prin scădere.',
      src: 'Progresiile geometrice, tip clasic de item numeric.', steps: 3, v: s => seriesVis([...seq, '?'], ops, ans, s) });
  });
  // c) cicluri de două operații
  [[1, ['×2', x => x * 2], ['+1', x => x + 1]], [1, ['+3', x => x + 3], ['×2', x => x * 2]], [2, ['×3', x => x * 3], ['−1', x => x - 1]]].forEach(([a, A, B], j) => {
    const seq = [a], ops = []; for (let i = 0; i < 6; i++) { const f = i % 2 ? B : A; ops.push(f[0]); seq.push(f[1](seq.at(-1))); }
    const ans = seq.pop(), last = seq.at(-1), nxt = ops[5], wrongOp = ops[4];
    const wrong = (wrongOp === A[0] ? A : B)[1](last); ops.meta = `operațiile alternează: ${A[0]}, ${B[0]}, ${A[0]}, ${B[0]}…`;
    add({ id: 'sc' + j, cat: 'Serii numerice', q: `Ce număr urmează? <mark>${seq.join(', ')}, ?</mark>`,
      o: O(ans, [[wrong, `Ai repetat ultima operație (${wrongOp}). Operațiile alternează, deci acum urmează ${nxt}.`], [last + (last - seq.at(-2)), 'Ai repetat ultima diferență, dar șirul nu crește cu un pas constant.'], [ans + 1, 'Foarte aproape: verifică ultimul calcul.'], [ans * 2, 'Ai aplicat o operație în plus.']]),
      hint: 'Nu toți pașii sunt la fel. Scrie ce operație transformă fiecare număr în următorul.',
      ex: [`Pașii: ${ops.slice(0, 5).join(', ')}.`, `Se repetă ciclul ${A[0]}, ${B[0]}. După ${wrongOp} urmează ${nxt}.`, `Aplicăm ${nxt} lui ${last} și obținem ${ans}.`],
      alt: 'E ca un dans în doi timpi: pas înainte, întoarcere, pas înainte, întoarcere. Ca să știi mișcarea următoare, uită-te la care a fost ultima.',
      tip: 'Dacă diferențele par haotice, caută un ciclu de două operații care se repetă.',
      src: 'Șirurile cu operații alternante, frecvente în testele de aptitudini numerice.', steps: 3, v: s => seriesVis([...seq, '?'], ops, ans, s) });
  });

  /* ---------- 2. Procente (12) ---------- */
  const pctTxt = d => Math.abs(d) < 1e-9 ? 'la fel ca la început' : `cu ${F(Math.abs(d))}% mai ${d < 0 ? 'mic' : 'mare'}`;
  const chTxt = c => (c > 0 ? `crește cu ${c}%` : `scade cu ${-c}%`);
  function barsVis(vals, labels, s, note) {
    const mx = Math.max(...vals), k = 150 / mx; let o = `<line x1="40" y1="200" x2="560" y2="200" stroke="var(--ink)" stroke-width="2"/>`;
    vals.forEach((v, i) => { const cx = 110 + i * 180, shown = i === 0 || s >= i;
      if (!shown) o += `<rect x="${cx - 45}" y="70" width="90" height="130" fill="none" stroke="var(--line)" stroke-dasharray="6"/>` + T(cx, 140, '?', 'middle', 'font-size="28"');
      else { const h = v * k; o += `<rect x="${cx - 45}" y="${200 - h}" width="90" height="${h}" fill="${i === vals.length - 1 ? 'var(--pen)' : 'var(--ink)'}" rx="3"/>` + T(cx, 192 - h, F(v), 'middle', 'font-size="20" font-weight="700"'); }
      o += T(cx, 222, labels[i], 'middle', 'font-size="15"'); });
    if (s >= vals.length) o += `<line x1="50" y1="${200 - 100 * k}" x2="560" y2="${200 - 100 * k}" stroke="var(--pen)" stroke-dasharray="8 6" stroke-width="2"/>` + T(595, 30, note, 'end', 'class="hand"');
    return o;
  }
  [[10, -10], [50, -50], [25, -20], [30, -30], [-20, 25], [-50, 50], [-20, -10], [10, 10], [50, -40], [-40, 50]].forEach(([a, b], j) => {
    const v1 = 100 * (1 + a / 100), v2 = v1 * (1 + b / 100), d = v2 - 100;
    add({ id: 'pc' + j, cat: 'Procente', q: `Un preț <mark>${chTxt(a)}</mark>, apoi <mark>${chTxt(b)}</mark>. Cum e prețul final față de cel inițial?`,
      o: O(pctTxt(d), [[pctTxt(a + b), 'Ai adunat procentele, ca și cum s-ar aplica aceleiași sume. Dar al doilea procent se aplică prețului deja schimbat.'],
        [pctTxt(b), 'Ai luat în calcul doar a doua schimbare. Prima a schimbat suma de la care pornești.'], [pctTxt(-d), 'Ai găsit mărimea corectă a diferenței, dar cu direcția inversă.'],
        [pctTxt(d + (d < 0 ? -5 : 5)), 'Verifică din nou calculul al doilea: procentul se aplică noii valori.'], [pctTxt(a), 'Ai luat în calcul doar prima schimbare.'], [pctTxt(d - 5), 'Verifică din nou calculul al doilea: procentul se aplică noii valori.']]),
      hint: 'Pornește de la un preț concret, de exemplu 100 lei, și fă calculele pe rând.',
      ex: ['Pornim de la 100 lei.', `${a > 0 ? '+' : '−'}${Math.abs(a)}% din 100 înseamnă ${F(v1)} lei.`, `${b > 0 ? '+' : '−'}${Math.abs(b)}% din ${F(v1)} înseamnă ${F(Math.abs(v1 * b / 100))} lei, deci ${F(v2)} lei. Față de 100: ${pctTxt(d)}.`],
      alt: `Procentele succesive se înmulțesc: ${F(1 + a / 100)} × ${F(1 + b / 100)} = ${F(v2 / 100)}. Ordinea nu contează, dar adunarea lor dă un rezultat greșit.`,
      tip: 'Transformă fiecare procent în factor (+20% = ×1,2; −20% = ×0,8) și înmulțește factorii.',
      src: 'Regula procentelor compuse, aceeași folosită la dobânzi, inflație și reduceri.', steps: 3, v: s => barsVis([100, v1, v2], ['Start', (a > 0 ? '+' : '−') + Math.abs(a) + '%', (b > 0 ? '+' : '−') + Math.abs(b) + '%'], s, pctTxt(d)) });
  });
  [[25, 20], [100, 50]].forEach(([a, r], j) => {
    const v1 = 100 + a;
    add({ id: 'pr' + j, cat: 'Procente', q: `Un preț <mark>crește cu ${a}%</mark>. Cu cât la sută trebuie să scadă apoi, ca să revină la valoarea inițială?`,
      o: O(`${r}%`, [[`${a}%`, 'Intuiția spune „la fel de mult”. Dar scăderea se calculează din prețul mai mare, deci e nevoie de un procent mai mic.'], [`${a * 2}%`, 'E mult prea mult: prețul ar coborî sub valoarea inițială.'], [`${Math.round(a / 4)}%`, 'Prea puțin: prețul ar rămâne peste valoarea inițială.'], [`${r + 5}%`, 'Aproape, dar prețul ar ajunge sub valoarea inițială.']]),
      hint: 'Pornește de la 100 lei. Cât e prețul după creștere și câți lei trebuie să scazi?',
      ex: [`100 lei + ${a}% = ${v1} lei.`, `Ca să revii la 100, scazi ${N(a, 'lei')} din ${v1}.`, `${a} ÷ ${v1} = ${F(r / 100)}, adică ${r}%.`],
      alt: `Procentul se calculează mereu față de suma de acum. ${a} lei înseamnă mai puțin, în procente, dintr-o sumă mai mare.`,
      tip: 'Înainte de orice procent, întreabă-te: „procent din ce?”.',
      src: 'Baza procentului: aceeași diferență în lei e un procent diferit din sume diferite.', steps: 3, v: s => barsVis([100, v1, 100], ['Start', '+' + a + '%', '−' + r + '%'], s, 'înapoi la 100') });
  });

  /* ---------- 3. Ceas și unghiuri (10) ---------- */
  const norm = a => { a = ((a % 360) + 360) % 360; return a > 180 ? 360 - a : a; };
  function clockVis(H, M, s) {
    const cx = 300, cy = 115, R = 95, hd = (H % 12) * 30 + M / 2, md = M * 6; let o = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--bg)" stroke="var(--ink)" stroke-width="4"/>`;
    for (let h = 1; h <= 12; h++) { const a = h * 30 * Math.PI / 180; o += T(cx + Math.sin(a) * 76, cy - Math.cos(a) * 76 + 7, h, 'middle', 'font-size="18" font-weight="500"'); }
    const P = (deg, r) => [cx + Math.sin(deg * Math.PI / 180) * r, cy - Math.cos(deg * Math.PI / 180) * r];
    const hand = (deg, len, w, c) => { const [x, y] = P(deg, len); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
    if (s >= 3) { let a = hd, b = md; if (((b - a) % 360 + 360) % 360 > 180) [a, b] = [b, a]; const [x1, y1] = P(a, 40), [x2, y2] = P(b, 40); o += `<path d="M${cx},${cy} L${x1},${y1} A40,40 0 0 1 ${x2},${y2} Z" fill="var(--hi)"/>`; }
    o += hand(md, 82, 5, s >= 1 ? 'var(--pen)' : 'var(--ink)') + hand(hd, 55, 9, 'var(--ink)') + `<circle cx="${cx}" cy="${cy}" r="6" fill="var(--ink)"/>`;
    if (s >= 1) o += T(20, 200, `minutar: ${F(md)}°`, 'start', 'class="hand"'); if (s >= 2) o += T(420, 120, `orar: ${F(hd)}°`, 'start', 'class="hand"'); if (s >= 3) o += T(420, 190, `unghi: ${F(norm(md - hd))}°`, 'start', 'class="hand"');
    return o;
  }
  [[2, 20], [4, 30], [6, 30], [9, 45], [1, 10], [7, 20], [10, 10], [5, 15], [8, 40], [12, 30]].forEach(([H, M], j) => {
    const hd = (H % 12) * 30 + M / 2, md = M * 6, ang = norm(md - hd), t = `${H}:${String(M).padStart(2, '0')}`;
    add({ id: 'ck' + j, cat: 'Ceas și unghiuri', q: `Ce unghi (cel mic) fac acele ceasului la ora <mark>${t}</mark>?`,
      o: O(F(ang) + '°', [[F(norm(md - (H % 12) * 30)) + '°', 'Ai presupus că orarul stă fix pe cifra orei. Dar el se mișcă și între cifre: 0,5° pe minut.'],
        [F(hd) + '°', 'Aceasta e poziția orarului față de ora 12, nu unghiul dintre ace.'], [F(360 - ang) + '°', 'Acesta e unghiul mare, pe partea cealaltă a cadranului. Întrebarea cere unghiul mic.'],
        [F(ang + 15) + '°', 'Ai numărat o jumătate de diviziune în plus. Fiecare oră de pe cadran înseamnă 30°.'], [F(Math.abs(ang - 10)) + '°', 'Verifică poziția orarului: se mișcă 0,5° pe minut.']]),
      hint: 'Orarul nu stă pe loc. Unde ajunge el după ce au trecut minutele?',
      ex: [`Minutarul: ${M} min × 6° = ${F(md)}° față de 12.`, `Orarul: ${H % 12} × 30° + ${M} × 0,5° = ${F(hd)}° față de 12.`, `Unghiul dintre ace: ${F(ang)}°.`],
      alt: `Formula rapidă: |30 × ore − 5,5 × minute| = |${(H % 12) * 30} − ${F(5.5 * M)}| = ${F(Math.abs((H % 12) * 30 - 5.5 * M))}°. Dacă iese peste 180°, scazi din 360°.`,
      tip: 'Reține cele două viteze: minutarul face 6° pe minut, orarul 0,5° pe minut.',
      src: 'Geometria cadranului: 360° împărțite la 12 ore și la 60 de minute.', steps: 3, v: s => clockVis(H, M, s) });
  });

  /* ---------- 4. Rotiri (8) ---------- */
  const DIR = { 0: '↑ sus', 45: '↗ dreapta-sus', 90: '→ dreapta', 135: '↘ dreapta-jos', 180: '↓ jos', 225: '↙ stânga-jos', 270: '← stânga', 315: '↖ stânga-sus' };
  const dn = a => DIR[((a % 360) + 360) % 360];
  const arrow = (x, y, deg, c) => `<g transform="translate(${x},${y}) rotate(${deg})"><path d="M0,-34 L20,-8 L7,-8 L7,30 L-7,30 L-7,-8 L-20,-8 Z" fill="${c}"/></g>`;
  [[0, 45], [90, -90], [45, 90], [180, 135], [0, -45], [270, 180], [135, -90], [315, -135]].forEach(([a0, st], j) => {
    const seq = [a0, a0 + st, a0 + 2 * st], ans = a0 + 3 * st, sense = st > 0 ? 'în sensul acelor de ceasornic' : 'invers acelor de ceasornic';
    add({ id: 'ar' + j, cat: 'Rotiri', q: 'Săgeata se rotește după o regulă. Încotro va arăta următoarea?',
      o: O(dn(ans), [[dn(seq[2]), 'Asta e poziția de acum. Întrebarea cere pasul următor.'], [dn(seq[2] - st), 'Ai rotit în sens invers. Urmărește încotro s-a mișcat săgeata la fiecare pas.'],
        [dn(ans + st), 'Ai sărit un pas: ai rotit de două ori.'], [dn(ans + 90), 'Verifică unghiul: fiecare pas are aceeași rotire.'], [dn(ans + 180), 'E direcția opusă răspunsului corect.'], [dn(ans - 90), 'Verifică unghiul: fiecare pas are aceeași rotire.'], [dn(ans + 45), 'Verifică unghiul: fiecare pas are aceeași rotire.']]),
      hint: 'Compară fiecare săgeată cu cea de dinainte. Cu cât s-a rotit și în ce sens?',
      ex: [`Fiecare pas e o rotire de ${Math.abs(st)}° ${sense}.`, `După a treia săgeată urmează încă ${Math.abs(st)}°: ${dn(ans)}.`],
      alt: `Imaginează-ți acul unui ceas care sare de fiecare dată cu ${Math.abs(st) / 30} ${Math.abs(st) === 30 ? 'oră' : 'ore'} ${st > 0 ? 'înainte' : 'înapoi'}.`,
      tip: 'La tipare cu figuri, urmărește un singur atribut o dată: întâi rotirea, apoi culoarea, apoi numărul.',
      src: 'Tip de item folosit în matricile progresive de tip Raven.', steps: 2,
      v: s => { let o = ''; seq.forEach((d, i) => { const x = 80 + i * 150; o += `<rect x="${x - 50}" y="65" width="100" height="100" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/>` + arrow(x, 115, d, 'var(--ink)'); if (s >= 1 && i) o += T(x - 75, 50, (st > 0 ? '+' : '−') + Math.abs(st) + '°', 'middle', 'class="hand"'); });
        if (s >= 1) o += T(455, 50, (st > 0 ? '+' : '−') + Math.abs(st) + '°', 'middle', 'class="hand"');
        return o + `<rect x="480" y="65" width="100" height="100" rx="6" fill="${s >= 2 ? 'var(--hi)' : 'var(--bg)'}" stroke="var(--pen)" stroke-width="3" stroke-dasharray="${s >= 2 ? 0 : 6}"/>` + (s >= 2 ? arrow(530, 115, ans, 'var(--pen)') : T(530, 128, '?', 'middle', 'font-size="40" fill="var(--pen)"')); } });
  });

  /* ---------- 5. Ritm de lucru (10) ---------- */
  const W = [['mașini', 'piese', 'minute'], ['pisici', 'șoareci', 'minute'], ['muncitori', 'metri de gard', 'ore'], ['pompe', 'bazine', 'ore'], ['imprimante', 'pagini', 'minute']];
  [[0, 3, 3, 3, 9, 9], [0, 4, 8, 10, 8, 24], [1, 6, 6, 6, 12, 36], [4, 2, 4, 6, 6, 12], [4, 10, 10, 10, 5, 10], [0, 3, 6, 9, 6, 6], [1, 5, 5, 5, 50, 100], [2, 8, 8, 8, 4, 8], [3, 2, 2, 2, 4, 12], [2, 6, 12, 4, 3, 12]].forEach(([w, a, b, t, c, d], j) => {
    const [U, P, Tm] = W[w], rate = b / a / t, ans = d / (c * rate), per = t * a / b;
    add({ id: 'rl' + j, cat: 'Ritm de lucru', q: `<mark>${N(a, U)}</mark> fac <mark>${N(b, P)}</mark> în <mark>${N(t, Tm)}</mark>. În cât timp fac <mark>${N(c, U)}</mark> un total de <mark>${N(d, P)}</mark>?`,
      o: O(N(ans, Tm), [[N(t * d / b, Tm), `Ai crescut timpul doar după numărul de ${P}. Dar s-a schimbat și numărul de ${U}, care lucrează în paralel.`],
        [N(t * c / a, Tm), `Ai legat timpul de numărul de ${U}: mai mulți ${U} înseamnă mai puțin timp, nu mai mult.`], [N(t, Tm), 'Ai presupus că timpul rămâne același. Verifică dacă s-a schimbat raportul dintre cantitate și lucrători.'],
        [N(ans * 2, Tm), 'E dublul răspunsului: verifică ritmul unei singure unități.'], [N(ans / 2, Tm), 'E jumătate din răspuns: verifică ritmul unei singure unități.']]),
      hint: `Cât face un singur ${U === 'pisici' ? 'animal' : 'lucrător'} (o unitate) într-o unitate de timp?`,
      ex: [`Ritmul unei unități: ${b} ${P} ÷ ${a} ${U} ÷ ${t} ${Tm} = ${F(rate)} ${P} pe ${Tm.slice(0, -1) === 'minut' ? 'minut' : 'oră'} (adică o unitate face 1 bucată în ${F(per)} ${Tm}).`, `${c} ${U} lucrează împreună: ${F(c * rate)} ${P} pe unitatea de timp.`, `${d} ÷ ${F(c * rate)} = ${N(ans, Tm)}.`],
      alt: `Gândește-te la ${d} ${P} împărțite între ${c} ${U}: fiecare are de făcut ${F(d / c)}, iar unul face o bucată în ${F(per)} ${Tm}.`,
      tip: 'La problemele de lucru, calculează întâi ritmul unei singure unități, apoi înmulțește cu câte unități lucrează.',
      src: 'Problemele de tip „rata de lucru”, frecvente în testele de raționament.', steps: 2,
      v: s => { let o = ''; if (s < 2) { const k = Math.min(a, 8); for (let i = 0; i < k; i++) { const x = 300 + (i - (k - 1) / 2) * 66; o += `<rect x="${x - 26}" y="60" width="52" height="52" rx="6" fill="var(--ink)"/>` + (s >= 1 ? `<circle cx="${x}" cy="140" r="12" fill="var(--hi)" stroke="var(--ink)" stroke-width="2"/>` : ''); }
          o += T(300, 200, s >= 1 ? `1 unitate: 1 bucată în ${F(per)} ${Tm}` : `${a} ${U} · ${b} ${P} · ${t} ${Tm}`, 'middle', 'class="hand"'); }
        else { const k = Math.min(c, 60); for (let i = 0; i < k; i++) { const x = 40 + (i % 20) * 26, y = 30 + Math.floor(i / 20) * 30; o += `<rect x="${x}" y="${y}" width="18" height="18" rx="3" fill="var(--ink)"/><circle cx="${x + 9}" cy="${y + 9}" r="5" fill="var(--hi)"/>`; }
          o += T(300, 210, `${c} ${U} în paralel: ${d} ${P} în ${F(ans)} ${Tm}`, 'middle', 'class="hand"'); }
        return o; } });
  });

  /* ---------- 6. Probabilitate cu două zaruri (10) ---------- */
  const DZ = [];
  for (let x = 1; x <= 6; x++) for (let y = 1; y <= 6; y++) DZ.push([x, y]);
  const gcd = (a, b) => b ? gcd(b, a % b) : a, fr = (n, d) => { const g = gcd(n, d); return g > 1 ? ` = ${n / g}/${d / g}` : ''; };
  const zar = [['suma să fie 7', (x, y) => x + y === 7], ['suma să fie 8', (x, y) => x + y === 8], ['suma să fie 6', (x, y) => x + y === 6], ['suma să fie 10', (x, y) => x + y === 10], ['suma să fie 12', (x, y) => x + y === 12],
    ['suma să fie 4', (x, y) => x + y === 4], ['suma să fie 11', (x, y) => x + y === 11], ['să iasă cel puțin un 6', (x, y) => x === 6 || y === 6], ['să iasă o dublă (același număr pe ambele)', (x, y) => x === y], ['suma să fie pară', (x, y) => (x + y) % 2 === 0]];
  zar.forEach(([txt, f], j) => {
    const n = DZ.filter(([x, y]) => f(x, y)).length, un = DZ.filter(([x, y]) => x <= y && f(x, y)).length;
    const traps = [];
    if (txt.startsWith('suma să fie ') && !txt.includes('pară')) traps.push(['1/11', 'Sumele posibile sunt 11 (de la 2 la 12), dar nu sunt la fel de probabile: 7 se poate obține în 6 feluri, 12 într-unul singur.']);
    if (un !== n) traps.push([`${un}/36`, `Ai numărat perechile o singură dată (de exemplu 2+6 și 6+2 ca una). Zarurile sunt diferite, deci sunt două rezultate distincte.`]);
    if (j === 7) traps.push(['12/36', 'Ai adunat 6/36 + 6/36 și ai numărat de două ori cazul 6+6.'], ['2/6', 'Ai adunat 1/6 + 1/6, dar cazul „ambele 6” a fost numărat de două ori.']);
    traps.push([`${n + 1}/36`, 'Ai numărat o combinație în plus. Verifică-le în tabel.'], [`${Math.max(1, n - 1)}/36`, 'Ai uitat o combinație. Verifică-le în tabel.'], ...(n !== 6 ? [['1/6', 'Nu toate întrebările despre zaruri au răspunsul 1/6: numără cazurile favorabile.']] : []), ...(n !== 18 ? [['1/2', 'Verifică prin numărare: nu jumătate din cazuri sunt favorabile.']] : []), ['2/36', 'Prea puține: numără cazurile în tabel.'], ['9/36', 'Numără din nou cazurile în tabel.']);
    add({ id: 'dz' + j, cat: 'Probabilitate', q: `Arunci <mark>două zaruri</mark>. Care e probabilitatea ca <mark>${txt}</mark>?`,
      o: O(`${n}/36`, traps), hint: 'Sunt 6 × 6 = 36 de rezultate la fel de probabile. Câte dintre ele îndeplinesc condiția?',
      ex: ['Rezultatele posibile: 6 × 6 = 36, toate la fel de probabile (zarurile sunt distincte).', `Cazuri favorabile: ${n}.`, `Probabilitatea: ${n}/36${fr(n, 36)}.`],
      alt: 'Imaginează-ți un zar roșu și unul albastru. „Roșu 2, albastru 6” și „roșu 6, albastru 2” sunt două rezultate diferite.',
      tip: 'La probabilități, scrie tabelul tuturor cazurilor egal probabile și numără. Nu te baza pe „felul” rezultatelor.',
      src: 'Definiția clasică a probabilității (Laplace): cazuri favorabile împărțite la cazuri posibile.', steps: 2,
      v: s => { let o = ''; for (const [x, y] of DZ) { const ok = f(x, y), X = 150 + (x - 1) * 34, Y = 10 + (y - 1) * 34; o += `<rect x="${X}" y="${Y}" width="30" height="30" rx="4" fill="${s >= 1 && ok ? 'var(--hi)' : 'var(--bg)'}" stroke="var(--ink)" stroke-width="1.5"/>` + T(X + 15, Y + 20, x + y, 'middle', 'font-size="12"'); }
        o += T(140, 30, 'zarul 2 ↓', 'end', 'font-size="14"') + T(150, 225, 'zarul 1 →', 'start', 'font-size="14"');
        if (s >= 2) o += T(560, 120, `${n} din 36`, 'end', 'class="hand"'); return o; } });
  });

  /* ---------- 7. Vârste (8) ---------- */
  [[3, 2, 10], [4, 3, 6], [5, 3, 8], [4, 2, 12], [3, 2, 14], [5, 4, 5], [6, 4, 10], [7, 4, 6]].forEach(([p, q, n], j) => {
    const s0 = n * (q - 1) / (p - q), par = p * s0;
    add({ id: 'va' + j, cat: 'Vârste', q: `Acum, tatăl are <mark>de ${p} ori</mark> vârsta fiului. Peste <mark>${n} ani</mark>, va avea <mark>de ${q} ori</mark> vârsta lui. Câți ani are fiul acum?`,
      o: O(N(s0, 'ani'), [[N(par, 'ani'), 'Aceasta e vârsta tatălui, nu a fiului.'], [N(n, 'ani'), 'Ai luat numărul de ani din enunț. Verifică: raporturile nu s-ar potrivi.'], [N(s0 + n, 'ani'), 'Aceasta e vârsta fiului peste ' + n + ' ani, nu acum.'], [N(s0 + 2, 'ani'), 'Verifică prin înlocuire: raportul de peste ' + n + ' ani nu iese.'], [N(Math.max(1, s0 - 2), 'ani'), 'Verifică prin înlocuire: raportul nu iese.']]),
      hint: 'Notează vârsta fiului cu x. Scrie vârsta tatălui acum și peste câțiva ani.',
      ex: [`Fiul: x, tatăl: ${p}x. Peste ${n} ani: x + ${n} și ${p}x + ${n}.`, `${p}x + ${n} = ${q}(x + ${n}), deci ${p - q}x = ${n * (q - 1)}, adică x = ${s0}.`, `Verificare: acum ${s0} și ${par}; peste ${n} ani ${s0 + n} și ${par + n}, iar ${par + n} = ${q} × ${s0 + n}.`],
      alt: `Diferența de vârstă rămâne mereu aceeași (${N(par - s0, 'ani')}). Raportul scade pe măsură ce amândoi îmbătrânesc.`,
      tip: 'La problemele cu vârste, diferența dintre vârste e constantă: folosește-o ca punct de sprijin.',
      src: 'Problemele cu vârste, clasice în aritmetica școlară și în testele de raționament.', steps: 0 });
  });

  /* ---------- 8. Calendar (8) ---------- */
  const ZI = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'];
  [[0, 100], [4, 30], [1, 45], [3, 365], [5, 1000], [6, 50], [2, 200], [0, -10]].forEach(([d0, n], j) => {
    const r = ((n % 7) + 7) % 7, ans = (d0 + r) % 7, back = n < 0, Nz = Math.abs(n);
    add({ id: 'cl' + j, cat: 'Calendar', q: back ? `Azi e <mark>${ZI[d0]}</mark>. Ce zi a fost <mark>acum ${N(Nz, 'zile')}</mark>?` : `Azi e <mark>${ZI[d0]}</mark>. Ce zi va fi <mark>peste ${N(Nz, 'zile')}</mark>?`,
      o: O(ZI[ans], [[ZI[(ans + 1) % 7], 'Ai greșit numărătoarea cu o zi. Ziua de azi nu se numără.'], [ZI[(ans + 6) % 7], 'Ai greșit numărătoarea cu o zi: numără din nou zilele rămase.'], [ZI[(d0 - r + 14) % 7], 'Ai mers în direcția greșită pe calendar.'], [ZI[d0], `${Nz} nu se împarte exact la 7, deci nu ajungi în aceeași zi a săptămânii.`]]),
      hint: 'Săptămâna se repetă la fiecare 7 zile. Ce rest dă numărul de zile la împărțirea cu 7?',
      ex: [`${Nz} = 7 × ${Math.floor(Nz / 7)} + ${Nz % 7}. Săptămânile întregi te aduc în aceeași zi.`, `Rămân ${Nz % 7} zile de numărat ${back ? 'înapoi' : 'înainte'} de la ${ZI[d0]}: ${ZI[ans]}.`],
      alt: 'E ca un ceas cu 7 ore: oricâte ture complete face acul, contează doar unde se oprește la final.',
      tip: 'Pentru orice întrebare de tipul „ce zi va fi”, împarte la 7 și folosește doar restul.',
      src: 'Aritmetica modulară, baza tuturor calculelor de calendar.', steps: 2,
      v: s => { let o = ''; ZI.forEach((z, i) => { const a = i / 7 * 2 * Math.PI, x = 300 + Math.sin(a) * 90, y = 115 - Math.cos(a) * 90, hl = i === d0 || (s >= 2 && i === ans);
          o += `<circle cx="${x}" cy="${y}" r="24" fill="${s >= 2 && i === ans ? 'var(--hi)' : i === d0 ? 'var(--soft)' : 'var(--bg)'}" stroke="${hl ? 'var(--pen)' : 'var(--ink)'}" stroke-width="${hl ? 3 : 1.5}"/>` + T(x, y + 5, z.slice(0, 3), 'middle', 'font-size="13"'); });
        if (s >= 1) o += T(300, 120, `rest ${Nz % 7}`, 'middle', 'class="hand"'); return o; } });
  });

  /* ---------- 9. Logică (22), scrise de mână ---------- */
  const G = (id, q, o, hint, ex, alt, tip, src) => add({ id, cat: 'Logică', q, o, hint, ex, alt, tip, src, steps: 0 });
  G('lg0', '<mark>Niciun pește nu e mamifer.</mark> <mark>Toți delfinii sunt mamifere.</mark> Ce rezultă sigur?',
    [['Niciun delfin nu e pește', ''], ['Unii delfini sunt pești', 'Contrazice premisele: delfinii sunt mamifere, iar niciun mamifer nu e pește.'], ['Toți peștii sunt delfini', 'Premisele nu spun nimic despre toți peștii; oricum, concluzia e falsă.'], ['Nu se poate concluziona nimic', 'Aici chiar se poate: dacă delfinii sunt în cercul mamiferelor, iar mamiferele nu ating cercul peștilor, delfinii nu pot fi pești.']],
    'Desenează cercurile: unde stau delfinii față de mamifere? Dar mamiferele față de pești?', ['Cercul delfinilor e în interiorul cercului mamiferelor.', 'Cercul mamiferelor nu atinge cercul peștilor, deci nici delfinii nu-l ating.'],
    'Dacă toată cutia A stă în cutia B, iar cutia B e într-o cameră fără pești, nici cutia A nu are pești.', 'O concluzie e sigură doar dacă nu poți desena niciun contraexemplu.', 'Silogismul clasic (Aristotel), forma „Celarent”.');
  G('lg1', '<mark>Dacă plouă, drumul e ud.</mark> <mark>Drumul e ud.</mark> Ce putem spune sigur?',
    [['Nu putem ști sigur dacă plouă', ''], ['Plouă', 'Drumul poate fi ud și din alte motive: a trecut o mașină de stropit, s-a spart o țeavă. Regula merge doar într-un sens.'], ['Nu plouă', 'Nici asta nu rezultă: se poate să plouă.'], ['Drumul va fi uscat mâine', 'Nu avem nicio informație despre mâine.']],
    'Regula spune ce se întâmplă când plouă. Spune ceva despre ce se întâmplă când drumul e ud?', ['„Dacă A, atunci B” nu înseamnă „dacă B, atunci A”.', 'Drumul ud e compatibil și cu ploaia, și cu alte cauze, deci nu putem concluziona.'],
    '„Dacă e câine, are patru picioare.” Masa are patru picioare. E câine?', 'Verifică dacă nu cumva ai inversat regula: e una dintre cele mai frecvente erori de logică.', 'Eroarea „afirmarea consecventului”, descrisă în orice manual de logică.');
  G('lg2', '<mark>Dacă plouă, drumul e ud.</mark> <mark>Drumul nu e ud.</mark> Ce putem spune sigur?',
    [['Nu plouă', ''], ['Plouă', 'Dacă ar ploua, drumul ar fi ud, dar nu e.'], ['Nu putem ști', 'Aici putem: dacă ar ploua, drumul ar fi obligatoriu ud. Nu e, deci nu plouă.'], ['Drumul a fost șters', 'Nu avem această informație.']],
    'Ce s-ar întâmpla cu drumul dacă ar ploua?', ['Dacă ar ploua, drumul ar fi ud.', 'Drumul nu e ud, deci ipoteza „plouă” duce la o contradicție: nu plouă.'],
    'Dacă ai fi în București, ai fi în România. Nu ești în România, deci nu ești în București.', 'Negarea consecinței e cel mai puternic test al unei reguli: un singur contraexemplu o infirmă.', 'Regula „modus tollens”.');
  G('lg3', '<mark>Dacă plouă, drumul e ud.</mark> <mark>Nu plouă.</mark> Ce putem spune sigur?',
    [['Nu putem ști dacă drumul e ud', ''], ['Drumul e uscat', 'Drumul poate fi ud din alte motive. Regula nu spune ce se întâmplă când nu plouă.'], ['Drumul e ud', 'Nici asta nu rezultă.'], ['Va ploua curând', 'Nu avem această informație.']],
    'Regula spune ceva despre ce se întâmplă când NU plouă?', ['Regula descrie doar cazul în care plouă.', 'Când nu plouă, drumul poate fi și ud, și uscat.'],
    '„Dacă ești pilot, știi engleză.” Nu ești pilot. Rezultă că nu știi engleză? Nu.', 'Când o regulă are forma „dacă A, atunci B”, lipsa lui A nu spune nimic despre B.', 'Eroarea „negarea antecedentului”.');
  G('lg4', 'Într-un sertar sunt <mark>10 șosete negre și 10 albe</mark>, amestecate. Pe întuneric, câte trebuie să scoți ca să ai <mark>sigur o pereche</mark> de aceeași culoare?',
    [['3', ''], ['2', 'Primele două pot fi de culori diferite.'], ['11', 'Acesta ar fi numărul pentru a avea sigur două negre. Se cere doar o pereche, de orice culoare.'], ['20', 'Mult prea multe: după 3 șosete, două sunt sigur de aceeași culoare.']],
    'Care e cel mai rău caz după primele două șosete?', ['În cel mai rău caz, primele două au culori diferite.', 'A treia are sigur culoarea uneia dintre ele, deci 3 ajung.'],
    'Ai doar două „cutii” (negru și alb). Cu trei obiecte, o cutie primește sigur două.', 'La „sigur”, gândește-te mereu la cel mai rău caz posibil.', 'Principiul cutiei (Dirichlet).');
  G('lg5', 'Într-o cutie sunt bile <mark>roșii, verzi și albastre</mark>. Câte bile trebuie să scoți, fără să te uiți, ca să ai <mark>sigur două de aceeași culoare</mark>?',
    [['4', ''], ['3', 'Poți scoate câte una din fiecare culoare, deci încă nu ai o pereche.'], ['2', 'Primele două pot fi diferite.'], ['6', 'Prea multe: a patra bilă formează sigur o pereche.']],
    'Câte bile poți scoate, în cel mai rău caz, fără să repeți o culoare?', ['În cel mai rău caz, primele trei sunt de culori diferite.', 'A patra repetă obligatoriu o culoare.'],
    'Trei cutii, patru obiecte: o cutie primește sigur două.', 'Numărul necesar e „numărul de culori + 1”.', 'Principiul cutiei (Dirichlet).');
  G('lg6', 'Linda are 31 de ani, a studiat filozofia și e foarte implicată în cauze sociale. Ce e <mark>mai probabil</mark>?',
    [['Linda e casieră la bancă', ''], ['Linda e casieră la bancă și activistă', 'Pare mai potrivit cu descrierea, dar două condiții împreună nu pot fi mai probabile decât una singură dintre ele.'], ['Sunt la fel de probabile', 'Nu: orice activistă-casieră e și casieră, dar nu invers.'], ['Nu se poate compara', 'Se poate: varianta cu două condiții e inclusă în cea cu una.']],
    'Grupul „casiere și activiste” e mai mare sau mai mic decât grupul „casiere”?', ['Toate casierele-activiste sunt casiere.', 'Deci probabilitatea lui „A și B” nu poate depăși probabilitatea lui „A”.'],
    'E mai probabil ca mâine să plouă, sau să plouă și să bată vântul? Ploaia singură, mereu.', 'Când o poveste pare „mai potrivită”, verifică dacă nu ai adăugat condiții în plus.', 'Eroarea conjuncției (Tversky și Kahneman, 1983).');
  G('lg7', '<mark>Ana e mai înaltă decât Bogdan.</mark> <mark>Cristi e mai scund decât Bogdan.</mark> <mark>Dana e mai înaltă decât Ana.</mark> Cine e al doilea ca înălțime?',
    [['Ana', ''], ['Bogdan', 'Bogdan e al treilea: Dana și Ana sunt mai înalte.'], ['Dana', 'Dana e cea mai înaltă.'], ['Cristi', 'Cristi e cel mai scund.']],
    'Așază-i pe o linie, de la cel mai înalt la cel mai scund.', ['Dana > Ana > Bogdan > Cristi.', 'Al doilea e Ana.'],
    'Desenează patru bețe de lungimi diferite și ordonează-le pe rând.', 'La relații de ordine, desenează o axă și plasează fiecare persoană pe rând.', 'Raționamentul tranzitiv.');
  G('lg8', 'Într-o cursă, îl <mark>depășești pe cel aflat pe locul 2</mark>. Pe ce loc ești acum?',
    [['Pe locul 2', ''], ['Pe locul 1', 'Ai luat locul celui depășit, nu pe al liderului.'], ['Pe locul 3', 'Ai fost pe 3, dar acum ai trecut în față.'], ['Nu se poate ști', 'Se poate: iei exact locul celui pe care l-ai depășit.']],
    'Al cui loc îl iei când depășești pe cineva?', ['Când depășești pe cineva, îi iei locul.', 'Cel depășit era pe 2, deci acum ești pe 2.'],
    'Dacă îl depășești pe ultimul, pe ce loc ești? Întrebare capcană: nu-l poți depăși pe ultimul din spate.', 'Citește încet: multe capcane vin din răspunsul care „sună” bine.', 'Întrebare de tip „test de reflecție cognitivă”.');
  G('lg9', 'Un tată și un fiu au împreună <mark>36 de ani</mark>. Tatăl are <mark>cu 30 de ani mai mult</mark>. Câți ani are fiul?',
    [['3 ani', ''], ['6 ani', 'Atunci tatăl ar avea 36 de ani, iar împreună 42.'], ['30 de ani', 'Aceasta e diferența, nu vârsta fiului.'], ['33 de ani', 'Aceasta e vârsta tatălui.']],
    'Scrie: fiu + (fiu + 30) = 36.', ['Fiul: x, tatăl: x + 30.', '2x + 30 = 36, deci x = 3. Verificare: 3 + 33 = 36.'],
    'Scoate din total diferența (36 − 30 = 6) și împarte ce rămâne în două părți egale: 3.', 'Verifică răspunsul intuitiv punându-l înapoi în enunț.', 'Tip de problemă din „testul de reflecție cognitivă” (Frederick, 2005).');
  G('lg10', 'Câte luni din an au <mark>28 de zile</mark>?',
    [['Toate 12', ''], ['1', 'Februarie are doar 28 (sau 29), dar toate lunile au cel puțin 28 de zile.'], ['2', 'Nu există două luni cu exact 28 de zile.'], ['Depinde de an', 'Nu depinde: oricare lună are cel puțin 28 de zile.']],
    'Întrebarea spune „exact 28” sau doar „28”?', ['Fiecare lună are cel puțin 28 de zile.', 'Deci toate 12 au 28 de zile (unele au și mai multe).'],
    'Câte zile de luni au 24 de ore? Toate.', 'Citește ce se întreabă, nu ce te aștepți să se întrebe.', 'Ghicitoare clasică de atenție la formulare.');
  G('lg11', 'Un melc e pe fundul unei fântâni de <mark>10 m</mark>. Ziua urcă <mark>3 m</mark>, noaptea alunecă <mark>2 m</mark>. În a câta zi iese?',
    [['În ziua 8', ''], ['În ziua 10', 'Ai socotit 1 m net pe zi până sus. Dar în ultima zi melcul iese înainte să alunece.'], ['În ziua 7', 'La sfârșitul zilei 7, melcul e la 6 + 3 = 9 m: încă nu a ieșit.'], ['În ziua 5', 'Prea devreme: câștigă net doar 1 m pe zi.']],
    'Ce se întâmplă în ultima zi: mai alunecă melcul?', ['După 7 zile și 7 nopți e la 7 m.', 'În ziua 8 urcă 3 m și ajunge la 10 m: iese, fără să mai alunece.'],
    'Ultimul salt nu are „noapte” după el, deci nu-l poți socoti cu câștigul net.', 'La procesele repetate, verifică separat ultimul pas: adesea e diferit.', 'Problemă clasică de raționament pas cu pas.');
  G('lg12', 'Tai un buștean în <mark>5 bucăți</mark>. O tăietură durează <mark>2 minute</mark>. Cât durează în total?',
    [['8 minute', ''], ['10 minute', 'Pentru 5 bucăți ai nevoie de doar 4 tăieturi.'], ['12 minute', 'Prea mult: 4 tăieturi × 2 minute.'], ['5 minute', 'Fiecare tăietură durează 2 minute.']],
    'Câte tăieturi îți trebuie pentru 2 bucăți? Dar pentru 5?', ['Pentru n bucăți ai nevoie de n − 1 tăieturi: 4.', '4 × 2 minute = 8 minute.'],
    'O tăietură face 2 bucăți. Fiecare tăietură în plus adaugă încă o bucată.', 'Atenție la „eroarea stâlpului de gard”: numără intervalele, nu capetele.', 'Eroarea „fencepost” (de numărare cu unu în plus sau în minus).');
  G('lg13', 'Un gard drept are <mark>20 m</mark>. Pui câte un stâlp <mark>la fiecare 4 m</mark>, inclusiv la ambele capete. Câți stâlpi îți trebuie?',
    [['6', ''], ['5', 'Ai numărat intervalele (20 ÷ 4 = 5). Stâlpii sunt cu unul mai mulți decât intervalele.'], ['4', 'Prea puțini: ai uitat capetele.'], ['7', 'Ai adăugat un stâlp în plus.']],
    'Desenează gardul: câte intervale de 4 m sunt și câți stâlpi le delimitează?', ['20 ÷ 4 = 5 intervale.', 'Stâlpi: 5 + 1 = 6 (la 0, 4, 8, 12, 16 și 20 m).'],
    'Numără degetele unei mâini: 5 degete, dar doar 4 spații între ele.', 'Stâlpii sunt capete, intervalele sunt spații: capete = spații + 1.', 'Eroarea „fencepost”.');
  G('lg14', 'O boală afectează <mark>1 din 100</mark> de oameni. Un test o detectează corect în <mark>90%</mark> din cazuri, dar dă și <mark>10% rezultate fals pozitive</mark>. Ieși pozitiv. Cât de probabil e să ai boala?',
    [['În jur de 8%', ''], ['90%', 'E precizia testului, nu probabilitatea să fii bolnav. Ai ignorat cât de rară e boala.'], ['50%', 'Nu există niciun motiv pentru 50%: calculează pe 1000 de oameni.'], ['10%', 'Aproape, dar nu: verifică pe 1000 de oameni câți pozitivi sunt cu adevărat bolnavi.']],
    'Imaginează-ți 1000 de oameni. Câți sunt bolnavi, câți ies pozitivi din fiecare grup?', ['Din 1000 de oameni, 10 sunt bolnavi, iar 9 dintre ei ies pozitivi.', 'Din 990 de sănătoși, 99 ies fals pozitivi.', 'Pozitivi în total: 108. Bolnavi dintre ei: 9, adică aproximativ 8%.'],
    'Când boala e rară, majoritatea rezultatelor pozitive vin de la oamenii sănătoși, pur și simplu pentru că sunt mult mai mulți.', 'Transformă procentele în oameni (frecvențe naturale): 1000 de oameni fac calculul evident.', 'Neglijarea ratei de bază (Kahneman și Tversky); frecvențele naturale (Gigerenzer).');
  G('lg15', 'Un spital mare are <mark>45 de nașteri pe zi</mark>, unul mic <mark>15</mark>. În care vor fi, într-un an, mai multe zile cu <mark>peste 60% băieți</mark>?',
    [['În spitalul mic', ''], ['În spitalul mare', 'Dimpotrivă: cu mai multe nașteri, proporția e mai aproape de 50%.'], ['La fel de multe', 'Intuitiv pare așa, dar eșantioanele mici variază mult mai mult.'], ['Nu se poate estima', 'Se poate: dimensiunea eșantionului decide cât de mult variază proporția.']],
    'Unde e mai ușor să obții un rezultat extrem: la 3 aruncări de monedă sau la 100?', ['Proporțiile din eșantioane mici variază mult mai mult.', 'Deci spitalul mic are mai des zile cu proporții extreme, inclusiv peste 60% băieți.'],
    'Trei aruncări de monedă pot da ușor 3 din 3 capete. Dar 100 din 100? Practic niciodată.', 'Când vezi rezultate extreme, întreabă-te întâi cât de mare a fost eșantionul.', 'Insensibilitatea la mărimea eșantionului (Kahneman și Tversky, 1974).');
  G('lg16', 'Care e <mark>negația</mark> propoziției „<mark>Unii câini latră</mark>”?',
    [['Niciun câine nu latră', ''], ['Unii câini nu latră', 'Poate fi adevărată în același timp cu propoziția inițială, deci nu e negația ei.'], ['Toți câinii latră', 'E o afirmație mai puternică, nu o negație.'], ['Toți câinii nu latră din când în când', 'Formulare ambiguă, nu neagă propoziția.']],
    'Negația trebuie să fie adevărată exact atunci când propoziția inițială e falsă.', ['„Unii câini latră” e falsă doar dacă nu există niciun câine care latră.', 'Deci negația e „niciun câine nu latră”.'],
    'Negația lui „există cel puțin unul” e „nu există niciunul”.', 'Verifică o negație întrebându-te: pot fi ambele adevărate? Dacă da, nu e negație.', 'Logica cuantificatorilor.');
  G('lg17', 'Pe o insulă, cavalerii spun mereu adevărul, iar mincinoșii mint mereu. <mark>A spune: „B e mincinos.”</mark> <mark>B spune: „A și cu mine suntem de același fel.”</mark> Ce sunt?',
    [['A e cavaler, B e mincinos', ''], ['Amândoi sunt cavaleri', 'Atunci A ar minți spunând că B e mincinos, iar un cavaler nu minte.'], ['Amândoi sunt mincinoși', 'Atunci afirmația lui B („suntem la fel”) ar fi adevărată, iar un mincinos nu poate spune adevărul.'], ['A e mincinos, B e cavaler', 'Atunci B, cavaler, ar spune adevărul că sunt la fel, dar sunt diferiți: contradicție.']],
    'Presupune că A e cavaler. Ce rezultă despre B? Se potrivește cu ce spune B?', ['Dacă A e cavaler, B e mincinos. B spune „suntem la fel”, ceea ce e fals: se potrivește.', 'Dacă A e mincinos, B e cavaler, dar atunci B ar spune adevărul că sunt la fel: contradicție.'],
    'Încearcă fiecare combinație și elimină-le pe cele care duc la contradicție.', 'La problemele cu cavaleri și mincinoși, presupune un caz și urmărește consecințele până la capăt.', 'Problemele lui Raymond Smullyan.');
  G('lg18', 'Câte animale din fiecare specie a luat <mark>Moise</mark> în arcă?',
    [['Niciunul: în arcă a fost Noe, nu Moise', ''], ['Două', 'Răspunsul la întrebarea despre Noe. Aici întrebarea e despre Moise.'], ['Șapte', 'Nici acesta nu e răspunsul: Moise nu are legătură cu arca.'], ['Una', 'Moise nu a construit nicio arcă.']],
    'Citește încă o dată numele din întrebare.', ['Povestea arcei e despre Noe.', 'Întrebarea conține o presupoziție falsă, deci răspunsul corect e „niciunul”.'],
    'E ca și cum ai întreba „unde au fost îngropați supraviețuitorii?”. Supraviețuitorii nu se îngroapă.', 'Verifică presupozițiile întrebării înainte să răspunzi.', 'Iluzia lui Moise (Erickson și Mattson, 1981).');
  G('lg19', '<mark>Carte</mark> este pentru <mark>bibliotecă</mark> ce <mark>tablou</mark> este pentru…',
    [['muzeu', ''], ['pictor', 'Pictorul creează tabloul. Relația din stânga e „obiect → locul unde e păstrat și expus”.'], ['ramă', 'Rama e o parte a tabloului, nu locul unde e păstrat.'], ['culoare', 'Culoarea e materialul, nu locul.']],
    'Ce relație e între carte și bibliotecă?', ['Biblioteca e locul unde sunt păstrate și puse la dispoziție cărțile.', 'Locul echivalent pentru tablouri e muzeul.'],
    'Formulează relația într-o propoziție („X e păstrat în Y”) și aplic-o și în dreapta.', 'La analogii, spune relația cu voce tare, apoi caută varianta care o respectă exact.', 'Analogiile verbale, folosite în testele de inteligență încă de la Binet.');
  G('lg20', 'Ce literă urmează? <mark>A, C, F, J, O, ?</mark>',
    [['U', ''], ['T', 'Ai adăugat 5, nu 6. Salturile cresc cu 1 la fiecare pas.'], ['S', 'Ai adăugat 4, ca la un pas anterior.'], ['V', 'Ai adăugat 7: un pas prea mult.']],
    'Transformă literele în numere (A = 1, B = 2…) și calculează salturile.', ['Numerele: 1, 3, 6, 10, 15. Salturile: 2, 3, 4, 5.', 'Următorul salt e 6: 15 + 6 = 21, adică U.'],
    'E același tip de șir ca 1, 3, 6, 10, 15 (numerele triunghiulare), doar că scris cu litere.', 'La șiruri de litere, transformă-le în poziții din alfabet.', 'Șirurile de litere din testele de raționament.');
  G('lg21', 'Ești la un concurs cu <mark>3 uși</mark>: în spatele uneia e o mașină. Alegi o ușă. Prezentatorul, care știe unde e mașina, <mark>deschide o altă ușă, goală</mark>. <mark>Merită să schimbi?</mark>',
    [['Da: schimbând câștigi în 2 din 3 cazuri', ''], ['Nu contează: 50%-50%', 'Pare așa, dar prezentatorul nu alege la întâmplare: el îți dă informație.'], ['Nu: prima alegere e mai bună', 'Prima alegere câștigă doar în 1 din 3 cazuri.'], ['Da, dar doar în 1 din 3 cazuri', 'E pe dos: schimbarea câștigă în 2 din 3.']],
    'Care e șansa ca prima ta alegere să fie corectă? Se schimbă asta după ce prezentatorul deschide o ușă?', ['Prima alegere e corectă în 1 din 3 cazuri.', 'În celelalte 2 din 3 cazuri, prezentatorul e obligat să lase închisă exact ușa cu mașina. Schimbând, câștigi.'],
    'Imaginează-ți 100 de uși: alegi una, iar prezentatorul deschide 98 goale. Ai rămâne la prima?', 'Când cineva îți dă informație alegând cu știință, probabilitățile se schimbă.', 'Problema Monty Hall (vos Savant, 1990).');
  return L;
})();
