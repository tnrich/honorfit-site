// "View in your language" banner for English pages. Loaded right after </nav> by every
// English page (scripts/i18n-links.mjs adds the tag and regenerates the table below).
// Never auto-redirects: crawlers and English readers keep the page they asked for.
(() => {
  const L = {
    es: ['es/', 'es', '¿Prefieres español? Ver en español →'],
    pt: ['pt-br/', 'pt-BR', 'Prefere português? Ver em português →'],
    de: ['de/', 'de', 'Lieber auf Deutsch? Zur deutschen Seite →'],
    fr: ['fr/', 'fr', 'Tu préfères le français ? Voir en français →'],
    it: ['it/', 'it', 'Preferisci l’italiano? Vedi in italiano →'],
    nl: ['nl/', 'nl', 'Liever in het Nederlands? Bekijk de Nederlandse pagina →'],
    pl: ['pl/', 'pl', 'Wolisz po polsku? Zobacz po polsku →'],
    tr: ['tr/', 'tr', 'Türkçe mi tercih edersin? Türkçe sayfaya git →'],
    id: ['id/', 'id', 'Lebih suka Bahasa Indonesia? Lihat versi Indonesia →'],
    vi: ['vi/', 'vi', 'Xem bằng tiếng Việt →'],
    th: ['th/', 'th', 'ดูเป็นภาษาไทย →'],
    ja: ['ja/', 'ja', '日本語のページを見る →'],
    ko: ['ko/', 'ko', '한국어로 보기 →'],
    zh: ['zh-hans/', 'zh-Hans', '查看简体中文版 →'],
    'zh-hant': ['zh-hant/', 'zh-Hant', '查看繁體中文版 →'],
    ar: ['ar/', 'ar', 'تفضّل العربية؟ اعرض الصفحة بالعربية ←'],
  };
  const me = document.currentScript;
  const off = () => { try { localStorage.setItem('langSuggest', 'off'); } catch {} };
  try { if (localStorage.getItem('langSuggest') === 'off') return; } catch {}
  // Came here from a translated page (e.g. its language switcher): they chose English.
  try {
    const r = new URL(document.referrer);
    const dirs = Object.values(L).map((v) => v[0].slice(0, -1)).join('|');
    if (r.host === location.host && new RegExp(`^/(${dirs})/`).test(r.pathname)) return off();
  } catch {}
  let pick;
  for (const tag of navigator.languages || [navigator.language || '']) {
    const t = tag.toLowerCase(), p = t.split('-')[0];
    if (p === 'en') break;
    // Traditional (Taiwan, Hong Kong, Macau) vs Simplified Chinese.
    const k = p === 'zh' && /-(hant|tw|hk|mo)\b/.test(t) ? 'zh-hant' : p;
    if (L[k]) { pick = L[k]; break; }
  }
  if (!pick) return;
  // This page in that language when it exists, else that language's homepage.
  const alt = document.querySelector(`link[rel="alternate"][hreflang="${pick[1]}"]`);
  let href = `/${pick[0]}`;
  try { if (alt) href = new URL(alt.href).pathname; } catch {}
  const box = document.createElement('div');
  box.className = 'lang-suggest';
  box.innerHTML = '<div class="wrap"><a></a><button type="button" aria-label="Close">&times;</button></div>';
  const a = box.querySelector('a');
  a.href = href; a.hreflang = pick[1]; a.lang = pick[1]; a.dir = 'auto'; a.textContent = pick[2];
  box.querySelector('button').onclick = () => { box.remove(); off(); };
  me.after(box);
})();
