// KidTrack — language engine. Vanilla JS, no build step, no framework.
//
// How a page opts in: any element with a `data-i18n="a.b.c"` attribute gets
// its text replaced by locales/<lang>.json's a.b.c value. Add
// `data-i18n-attr="placeholder"` (or "aria-label", etc.) to translate an
// attribute instead of textContent. RTL/LTR is driven entirely by
// `dir` on <html>, set here — every page's CSS uses logical properties
// (see css/base.css) so layout mirrors automatically, nothing else to do
// per page.
//
// Other scripts (e.g. js/features.js) can read the current language via
// KT_I18N.lang and KT_I18N.dict, and listen for `window.addEventListener(
// 'kt:langchange', (e) => ...)` to re-render their own bilingual content.

// Bump when locales/*.json change, so browsers fetch the new text instead of a cached copy.
const KT_ASSET_VERSION = '2026-11-29g';
// English for every visitor who hasn't picked a language (browser language and
// location are ignored). Only a click on the language switch is remembered,
// under KT_LANG_KEY, and it then applies on every page.
const KT_DEFAULT_LANG = 'en';
const KT_LANG_KEY = 'kt_lang_choice';
const KT_I18N = { lang: KT_DEFAULT_LANG, dict: {}, ready: null };

function ktGetNested(obj, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
}

function ktApplyTranslations(dict) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = ktGetNested(dict, el.getAttribute('data-i18n'));
    if (value === undefined) return; // leave static fallback text in place
    const attr = el.getAttribute('data-i18n-attr');
    if (attr) el.setAttribute(attr, value);
    else el.textContent = value;
  });
  // Each page's own title (body data-page), falling back to the site title.
  const page = document.body && document.body.dataset.page;
  const titleValue = (page && ktGetNested(dict, `meta.pages.${page}`)) || ktGetNested(dict, 'meta.title');
  if (titleValue) document.title = titleValue;
}

function ktApplyDirection(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

function ktUpdateSwitchButtons(lang) {
  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

async function ktSetLanguage(lang, remember) {
  if (lang !== 'ar' && lang !== 'en') lang = KT_DEFAULT_LANG;
  const res = await fetch(`locales/${lang}.json?v=${KT_ASSET_VERSION}`);
  const dict = await res.json();
  KT_I18N.lang = lang;
  KT_I18N.dict = dict;
  ktApplyDirection(lang);
  ktApplyTranslations(dict);
  ktUpdateSwitchButtons(lang);
  if (remember) {
    try { localStorage.setItem(KT_LANG_KEY, lang); } catch { /* private browsing, etc. -- fine to skip persisting */ }
  }
  window.dispatchEvent(new CustomEvent('kt:langchange', { detail: { lang, dict } }));
}

function ktInitI18n() {
  let saved = KT_DEFAULT_LANG;
  try {
    saved = localStorage.getItem(KT_LANG_KEY) || KT_DEFAULT_LANG;
    // Older versions stored 'kt_lang' on every visit, chosen or not; drop it.
    localStorage.removeItem('kt_lang');
  } catch { /* default stands */ }
  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.addEventListener('click', () => ktSetLanguage(btn.dataset.lang, true));
  });
  KT_I18N.ready = ktSetLanguage(saved);
}

document.addEventListener('DOMContentLoaded', ktInitI18n);
